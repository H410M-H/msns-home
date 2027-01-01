# P0 upgrades (Syncbay cutover)

- Canonical host is apex `https://msns.edu.pk` everywhere (canonical, sitemap,
  robots, OG, schema, llms.txt). www redirects to apex at DNS/host level.
- Logo served from `public/logo.svg` (UI) and `public/icon.jpg` (OG/metadata),
  not the `/api/images` proxy; duplicate logo preload removed.
- Admission applications persist to private R2 prefix `admissions/<year>/`
  before email; success if stored or emailed, 503 only if neither works.
  Parent gets an acknowledgement email with the registration ID.
  Admin: `GET /api/admission/applications` (metadata list) and `?id=MSN-ADM-…`,
  Bearer `ADMISSION_ADMIN_SECRET` (fallback `GALLERY_API_SECRET`).
- Rate limit is durable via Upstash Redis REST when
  `UPSTASH_REDIS_REST_URL`/`UPSTASH_REDIS_REST_TOKEN` are set, else in-memory.
- `/api/documents` validates slug segments (no traversal, pdf/jpg/png/webp
  only), single byte-range, nosniff, local-path containment. `/api/images`
  already restricts to public prefixes; `admissions/` is not public.
- Secrets via secure env only: R2 keys, SMTP, gallery/admission secrets,
  Upstash token. Rotate gallery secret on tenant cutover.
