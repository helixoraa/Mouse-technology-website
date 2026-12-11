# Go-live: December 2026 redesign on maouaj.com

Runbook for the live server (`deploy@` the shared Ubuntu host, code in `/opt/maouaj`, compose project `maouaj`,
file `docker-compose.prod.yml`, services `client`, `server`, `postgres`). How the site is built and served is described
in [DEPLOY.md](../DEPLOY.md#production-the-shared-server-docker--caddy).

**Rules for this run**

- Touch only the `maouaj` project's `client` and `server` containers. `postgres` is never recreated.
- Do not restart, reload or edit Caddy (`maryam-foods-caddy-1`). Do not touch `maryam-foods` or `maouaj-platform`.
- Run every command as `deploy`, one line at a time, and read its output before the next one. No `sudo` is needed.
- Notes and outputs go to `~/golive/` so the rollback has everything it needs.

**Before you start**

- The branch `redesign/asbaat-2026-12` must already be merged into `main` on GitHub (pull request, reviewed). This runbook
  only pulls `main`.
- Pick a quiet time. The rebuild (step 5) takes several minutes, but the site stays up while the images are built.
  The containers are then swapped, which takes a few seconds for the pages and up to a minute for the API while it
  starts. Run step 6 straight after step 5: until it runs, the cards and blog posts still show the old photos.

## 1. Baseline

```bash
mkdir -p ~/golive
cd /opt/maouaj
curl -sS -o /dev/null -w '%{http_code} maouaj.com\n' https://maouaj.com/
curl -sS -o /dev/null -w '%{http_code} maryamfoods.com\n' https://maryamfoods.com/
docker ps --format 'table {{.Names}}\t{{.Image}}\t{{.Status}}\t{{.RunningFor}}' | tee ~/golive/docker-ps-before.txt
docker inspect -f '{{.State.StartedAt}}' maryam-foods-caddy-1 | tee ~/golive/caddy-started-before.txt
docker inspect -f '{{.State.StartedAt}}' maouaj-postgres-1 | tee ~/golive/postgres-started-before.txt
git -C /opt/maouaj rev-parse HEAD | tee ~/golive/previous-commit.txt
git -C /opt/maouaj status --short
df -h /var/lib/docker
docker image tag maouaj-server:latest maouaj-server:pre-redesign
docker image tag maouaj-client:latest maouaj-client:pre-redesign
```

Expected: both sites `200`; `git status --short` prints nothing (`.env` is git-ignored); at least ~5 GB free for the
build. The two `image tag` lines keep the current images so the rollback (step 8) needs no rebuild.

## 2. Database backup

```bash
/opt/maouaj/deploy/backup.sh
ls -t /opt/backups/maouaj/db_*.sql.gz | head -1 | tee ~/golive/backup-db.txt
ls -t /opt/backups/maouaj/uploads_*.tar.gz | head -1 | tee ~/golive/backup-uploads.txt
ls -l "$(cat ~/golive/backup-db.txt)" "$(cat ~/golive/backup-uploads.txt)"
cd /opt/backups/maouaj && sha256sum -c "$(ls -t sha256_*.txt | head -1)"; cd /opt/maouaj
/opt/maouaj/deploy/restore.sh test "$(cat ~/golive/backup-db.txt)" "$(cat ~/golive/backup-uploads.txt)"
```

Expected: `backup.sh` logs `backup <timestamp>: … db, … uploads`; both files exist with today's timestamp and are not
empty; `sha256sum` prints `OK` twice; `restore.sh test` prints the row counts and `restore test OK`. It restores into a
temporary database and drops it again, so production is not changed.

## 3. Get the new code

```bash
cd /opt/maouaj
git fetch origin
git checkout main
git pull --ff-only origin main
git log -1 --format='%H %ad %s' --date=iso
git log --oneline "$(cat ~/golive/previous-commit.txt)"..HEAD
test -f client/public/media/bus-street-1280.mp4 && test -f server/seed-media/project-cashless-bus-v2.webp && echo "redesign files present"
```

Expected: the last command prints `redesign files present`. If `git pull --ff-only` refuses, stop: someone changed
files on the server. Show `git status` and `git log -3` to a developer, and do not force anything.

## 4. `.env` changes

**None.** The redesign adds no environment variables, build arguments, database migrations or new page sections.
`SITE_URL`, `CLIENT_URL`, `SKIP_SEED` and the secrets stay as they are. To confirm the keys without printing values:

```bash
grep -oE '^[A-Z_]+=' /opt/maouaj/.env
```

Expected: `POSTGRES_PASSWORD= JWT_SECRET= ADMIN_EMAIL= ADMIN_PASSWORD= CLIENT_URL= SITE_URL= SKIP_SEED=` (the same as
`deploy/env.server.example`). `SKIP_SEED=true` is fine. The new photos are copied into the uploads volume by step 6, not
by the seed.

## 5. Rebuild and restart only `client` and `server`

```bash
cd /opt/maouaj
docker compose -p maouaj -f docker-compose.prod.yml up -d --build --no-deps client server
timeout 300 sh -c 'until [ "$(docker inspect -f "{{.State.Health.Status}}" maouaj-server-1)" = healthy ]; do sleep 5; done' && echo "server healthy"
docker compose -p maouaj -f docker-compose.prod.yml ps
docker compose -p maouaj -f docker-compose.prod.yml logs --tail=30 server
docker inspect -f '{{.State.StartedAt}}' maouaj-postgres-1
cat ~/golive/postgres-started-before.txt
```

- This is the requested `up -d --build client server` with `--no-deps` added: Compose then does not even look at
  `postgres` (the server's `depends_on`), so the database container cannot be recreated. Compose builds both images
  first and only then replaces the two containers.
- Expected: `server healthy`; `ps` shows the three `maouaj-*` containers up; the server log ends with
  `API listening on http://localhost:4000` (with `SKIP_SEED=true`, `SKIP_SEED=true: not seeding` comes before it);
  the two postgres start times are **identical**.
- If the server does not get healthy, read the full log
  (`docker compose -p maouaj -f docker-compose.prod.yml logs --tail=200 server`) and go to step 8 if it can't be
  fixed quickly.

## 6. Content fix in production

Run this inside the running server container. Run the dry run first and read it:

```bash
cd /opt/maouaj
docker compose -p maouaj -f docker-compose.prod.yml exec -T server npm run content:fix -- --step=redesign
```

The dry run writes nothing. It lists what `--apply` will change:

- `PageSection <page>/<key>: previous seed content -> redesign content` for every section that still holds exactly the
  old seed text. A section edited in the admin is **kept** and listed as `note: … was edited in the admin; kept`.
- `SiteSettings.nav` / `SiteSettings.footer.columns: previous seed labels -> design labels` (same rule).
- `Post seed-post-blog-company-news.category` (only if it is still "Company News").
- `Service …: image -> cleaned photo` / `Post …: image -> cleaned photo` for every card or blog photo that is still the
  old seed file (up to 5 services and 5 posts), with `would copy <file> -> /app/server/uploads/seed/<file>` for each
  new photo. A photo chosen in the admin is kept.

If the list looks right, apply it and run the dry run again:

```bash
docker compose -p maouaj -f docker-compose.prod.yml exec -T server npm run content:fix -- --step=redesign --apply
docker compose -p maouaj -f docker-compose.prod.yml exec -T server npm run content:fix -- --step=redesign
docker compose -p maouaj -f docker-compose.prod.yml exec -T server ls /app/server/uploads/seed | grep -c -- '-v2\.webp'
```

Expected: `… row(s) updated.`, then `Nothing to change.`, then `11` (the cleaned photos in the uploads volume). Any
`note:` lines are sections edited in the admin: send them to the content owner. Those pages show the design text for
any field the edited section lacks.

## 7. Checks

```bash
for p in / /our-products /our-projects /our-vision /about-us /our-team /blog /contact-us /privacy-policy /terms-of-use /admin; do curl -sS -o /dev/null -w "%{http_code} $p\n" "https://maouaj.com$p"; done
curl -sS -o /dev/null -w '%{http_code} -> %{redirect_url}\n' https://maouaj.com/our-focus
curl -sS -o /dev/null -w '%{http_code} https://www.maouaj.com -> %{redirect_url}\n' https://www.maouaj.com/
curl -sS https://maouaj.com/api/health; echo
for a in /api/site /api/pages/home /api/services /api/posts; do curl -sS -o /dev/null -w "%{http_code} $a\n" "https://maouaj.com$a"; done
curl -sS -o /dev/null -w '%{http_code} %{content_type} logo\n' https://maouaj.com/brand/maouaj-icon.svg
for f in sora-latin-400-normal sora-latin-600-normal; do curl -sS -o /dev/null -w "%{http_code} %{content_type} $f\n" "https://maouaj.com/fonts/$f.woff2"; done
curl -sS https://maouaj.com/ | grep -c 'fonts/sora-latin-600-normal.woff2'
for m in bus-street-1280.mp4 bus-street-720.webp bus-fare-tap-v2-720.mp4; do curl -sS -o /dev/null -w "%{http_code} %{content_type} $m\n" "https://maouaj.com/media/$m"; done
curl -sS -o /dev/null -w '%{http_code} old clip (must be 404)\n' https://maouaj.com/media/pay-card-on-bus-720.mp4
curl -sS -o /dev/null -w '%{http_code} cleaned photo\n' https://maouaj.com/uploads/seed/project-cashless-bus-v2.webp
curl -sS -o /dev/null -w '%{http_code} maryamfoods.com\n' https://maryamfoods.com/
docker inspect -f '{{.State.StartedAt}}' maryam-foods-caddy-1
cat ~/golive/caddy-started-before.txt
docker ps --format 'table {{.Names}}\t{{.Image}}\t{{.Status}}\t{{.RunningFor}}' > ~/golive/docker-ps-after.txt
diff ~/golive/docker-ps-before.txt ~/golive/docker-ps-after.txt
```

Expected:

- Every page and `/admin` returns `200` (the site is a single-page app, so any route returns `200` from nginx; the
  browser checks below confirm the content). `/our-focus` returns `301 -> https://maouaj.com/our-vision`, and `www`
  redirects to the apex.
- `{"ok":true}`; the four API calls return `200`.
- Logo `200 image/svg+xml`; both fonts `200 font/woff2`; the homepage HTML preloads the font (`1`).
- New clips `200 video/mp4` / `image/webp`; the old clip returns `404`; the cleaned photo returns `200`.
- maryamfoods.com `200`; the Caddy start time is **identical** to the one saved in step 1.
- `diff` shows only `maouaj-client-1` and `maouaj-server-1` (new "Up" times). `maouaj-postgres-1`, Caddy and every
  `maryam-foods-*` / `maouaj-platform-*` line are unchanged.

In a private browser window:

1. **Home**: the Maouaj logo and name in the header, the blurred street clip behind the headline (a still image if
   the OS has "reduce motion" on), the Sora headings. Bus-fare card: the yellow reader clip, unblurred (owner's decision). Apart from that clip, no readable
   third-party name or logo anywhere.
2. **Products** (both tabs), **Projects** (all three tabs), **Our Focus**, **About**, **Team**, **Blog**, **Contact**:
   they load and show the new photos: the green-tick validator, the card handover, and the phone mock-ups for
   Ride-hailing and E-commerce. Hard-refresh (Ctrl+F5) once if an old photo shows.
3. **Contact form**: send one message with the name `Go-live test` and your own email address. It must show the
   success message, and the message must appear in Admin → Leads inbox. Delete it there afterwards.
4. **Admin login**: `https://maouaj.com/admin` → sign in with your account (and the 2-step code if enabled) → the
   dashboard loads; open Page sections → Homepage and check the sections are listed; sign out.

## 8. Rollback

Use this if step 5, 6 or 7 fails and can't be fixed quickly. It goes back to the images and commit saved in step 1,
then restores the database backup from step 2. The content fix changed page text and photos that the old pages
expect in their old form.

```bash
cd /opt/maouaj
git checkout "$(cat ~/golive/previous-commit.txt)"
docker image tag maouaj-server:pre-redesign maouaj-server:latest
docker image tag maouaj-client:pre-redesign maouaj-client:latest
docker compose -p maouaj -f docker-compose.prod.yml up -d --no-build --no-deps client server
/opt/maouaj/deploy/restore.sh live "$(cat ~/golive/backup-db.txt)"
docker compose -p maouaj -f docker-compose.prod.yml ps
for p in / /our-products /our-projects /blog /contact-us; do curl -sS -o /dev/null -w "%{http_code} $p\n" "https://maouaj.com$p"; done
curl -sS https://maouaj.com/api/health; echo
curl -sS -o /dev/null -w '%{http_code} maryamfoods.com\n' https://maryamfoods.com/
docker inspect -f '{{.State.StartedAt}}' maryam-foods-caddy-1
```

- `git checkout <commit>` leaves the clone on a detached HEAD at the old commit, so the files on disk match the running
  images. Do not reset or push `main`. When the fix is ready: `git checkout main && git pull --ff-only origin main`,
  then repeat from step 5.
- `--no-build` makes Compose use the re-tagged old images. Nothing is rebuilt, and `postgres` is not touched.
- `restore.sh live` asks you to type `restore`. It first takes a safety backup of the current state, stops only the
  `server` container, restores the database and starts `server` again. Only the database is restored. The uploads
  volume only gained the new `-v2` photos, which the old pages don't use, so don't pass the uploads archive. Restoring
  it would also delete anything uploaded in the admin since step 2.
- Anything saved after the step 2 backup (contact-form leads, admin edits) is in the safety backup that `restore.sh live`
  takes first (`/opt/backups/maouaj`, newest files), not in the restored database. Note the time of the rollback.
- If only the code is wrong but the content is fine (e.g. a display bug, step 6 not run yet), the first five commands
  are enough. Skip the database restore.

## After a successful go-live

Keep the `pre-redesign` images for a few days, then remove them:
`docker image rm maouaj-server:pre-redesign maouaj-client:pre-redesign`. The daily backup keeps running unchanged.
