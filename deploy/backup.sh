#!/usr/bin/env bash
# Daily backup of MAOUAJ: PostgreSQL dump (gzip) + uploads tarball -> /opt/backups/maouaj, 14 days kept.
#   cron (deploy user):  30 3 * * *  /opt/maouaj/deploy/backup.sh
set -euo pipefail
APP_DIR=${APP_DIR:-/opt/maouaj}
BACKUP_DIR=${BACKUP_DIR:-/opt/backups/maouaj}
KEEP_DAYS=${KEEP_DAYS:-14}
umask 077
mkdir -p "$BACKUP_DIR"
exec 9>"$BACKUP_DIR/.lock"
flock -n 9 || { echo "another backup is running"; exit 1; }
log() { echo "$(date '+%F %T') $*" | tee -a "$BACKUP_DIR/backup.log"; }
trap 'log "BACKUP FAILED (line $LINENO)"; rm -f "$BACKUP_DIR"/*.tmp' ERR
cd "$APP_DIR"
dc() { docker compose -f docker-compose.prod.yml "$@"; }
ts=$(date +%F_%H%M)
db="$BACKUP_DIR/db_$ts.sql.gz"; up="$BACKUP_DIR/uploads_$ts.tar.gz"
dc exec -T postgres pg_dump -U maouaj -d maouaj --no-owner --no-privileges --clean --if-exists | gzip -9 > "$db.tmp"
gzip -t "$db.tmp" && mv "$db.tmp" "$db"
dc exec -T server tar -C /app/server/uploads -czf - . > "$up.tmp"
gzip -t "$up.tmp" && mv "$up.tmp" "$up"
(cd "$BACKUP_DIR" && sha256sum "$(basename "$db")" "$(basename "$up")" > "sha256_$ts.txt")
find "$BACKUP_DIR" -maxdepth 1 -type f \( -name 'db_*.sql.gz' -o -name 'uploads_*.tar.gz' -o -name 'sha256_*.txt' \) -mtime +"$KEEP_DAYS" -delete
log "backup $ts: $(du -h "$db" | cut -f1) db, $(du -h "$up" | cut -f1) uploads"
