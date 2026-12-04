#!/usr/bin/env bash
# Restore a backup made by deploy/backup.sh (files are in /opt/backups/maouaj).
#
#   deploy/restore.sh test /opt/backups/maouaj/db_2026-12-04_0300.sql.gz [uploads_2026-12-04_0300.tar.gz]
#   deploy/restore.sh live /opt/backups/maouaj/db_2026-12-04_0300.sql.gz [uploads_2026-12-04_0300.tar.gz]
#
# "test" restores into a temporary database, prints row counts, checks the uploads archive and drops the database;
# production is not touched. "live" REPLACES the production database (and uploads, if given): it takes a safety
# backup first, stops the API during the restore and starts it again afterwards.
set -euo pipefail
cd "${APP_DIR:-/opt/maouaj}"
dc() { docker compose -f docker-compose.prod.yml "$@"; }

mode=${1:-}; db=${2:-}; up=${3:-}
[ -n "$mode" ] && [ -f "$db" ] || { sed -n 2,10p "$0"; exit 1; }
gzip -t "$db"
[ -z "$up" ] || { [ -f "$up" ] && gzip -t "$up"; } || { echo "uploads archive not found or corrupt: $up" >&2; exit 1; }
psql() { dc exec -T postgres psql -v ON_ERROR_STOP=1 -U maouaj "$@"; }

case "$mode" in
  test)
    tmp="restore_test_$(date +%s)"
    psql -d postgres -qc "CREATE DATABASE $tmp"
    trap 'psql -d postgres -qc "DROP DATABASE IF EXISTS $tmp" && echo "temp database $tmp dropped"' EXIT
    gunzip -c "$db" | psql -q -d "$tmp" >/dev/null
    psql -d "$tmp" -tAc "SELECT 'users='||count(*) FROM \"User\" UNION ALL SELECT 'page sections='||count(*) FROM \"PageSection\" UNION ALL SELECT 'services='||count(*) FROM \"Service\" UNION ALL SELECT 'team='||count(*) FROM \"TeamMember\" UNION ALL SELECT 'posts='||count(*) FROM \"Post\" UNION ALL SELECT 'media='||count(*) FROM \"Media\" UNION ALL SELECT 'leads='||count(*) FROM \"Lead\""
    [ -z "$up" ] || echo "uploads archive: $(tar -tzf "$up" | grep -vc '/$') files"
    echo "restore test OK"
    ;;
  live)
    read -r -p "This REPLACES the production database. Type 'restore' to continue: " ok
    [ "$ok" = "restore" ] || exit 1
    "$(dirname "$0")/backup.sh" || true   # safety copy of the current state first
    dc stop server
    gunzip -c "$db" | psql -q -d maouaj >/dev/null
    if [ -n "$up" ]; then
      dc run --rm --no-deps -T --entrypoint sh server -c 'find /app/server/uploads -mindepth 1 -delete && tar -C /app/server/uploads -xzf -' < "$up"
    fi
    dc up -d server
    echo "live restore done"
    ;;
  *) sed -n 2,10p "$0"; exit 1 ;;
esac
