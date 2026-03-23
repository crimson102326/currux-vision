# CRXVSN Website

Astro marketing site with an embedded Sanity Studio for singleton page content editing.

## Commands

- `bun install`
- `bun dev`
- `bun build`
- `bun preview`
- `bun sanity`
- `bun run sanity:extract`
- `bun run sanity:typegen`
- `bun run sanity:codegen`
- `bun run sanity:seed-home-page`
- `bun run sanity:seed-platform-page`
- `bun run sanity:seed-contact-page`

## Sanity Setup

1. Copy `.env.example` to `.env`.
2. Fill in `PUBLIC_SANITY_PROJECT_ID` and `PUBLIC_SANITY_DATASET` from your Sanity project.
3. Set `SANITY_PREVIEW_TOKEN` if you want draft preview support in Sanity Presentation.
4. Set `SANITY_WRITE_TOKEN` if you want to seed the singleton documents and upload local images automatically.
5. Run `bun dev`.
6. Open `/studio` and create or edit the singleton page documents.

Sanity env vars are required at startup. `bun dev` and `bun build` will fail fast if any required Sanity env is missing.

## Seed Sanity Pages

- Dry run: `bun run sanity:seed-home-page --dry-run`
- Dry run: `bun run sanity:seed-platform-page --dry-run`
- Dry run: `bun run sanity:seed-contact-page --dry-run`
- Apply: `bun run sanity:seed-home-page`
- Apply: `bun run sanity:seed-platform-page`
- Apply: `bun run sanity:seed-contact-page`

The seed scripts upload the existing page images from `public/images/...` to Sanity and create or replace the published singleton page documents with the current seed copy and image references.

## Preview

- Published homepage: `/`
- Published platform page: `/page`
- Published contact page: `/contact`
- Draft preview is available from Sanity Presentation and opens the canonical page routes instead of separate `/preview/*` pages.
- Presentation enables preview through `/api/preview/enable` and clears it through `/api/preview/disable`.

The page routes are server-rendered so they can switch between published and draft content based on the preview cookie.

## Droplet Auto Rebuild

The DigitalOcean deployment uses three user-level systemd units:

- `currux-vision.service`: serves the Astro build with `bun run preview -- --host 0.0.0.0 --port 4329`
- `currux-vision-webhook.service`: listens on `127.0.0.1:${SANITY_WEBHOOK_PORT:-4330}` for signed Sanity webhooks
- `currux-vision-rebuild.service`: runs `bun run build` under a file lock and restarts the preview service

Repo commands:

- Install the user services: `bun run deploy:install-systemd-user -- --start --stop-legacy-preview`
- Manually rebuild content: `bun run deploy:rebuild-content`
- Run the webhook listener manually: `bun run sanity:webhook-listener`

Required droplet env vars in `.env`:

- `SANITY_WEBHOOK_SECRET`
- `SANITY_WEBHOOK_PORT=4330`

The nginx location template for the webhook is in `deploy/nginx/cloud.curruxvision.com.currux-vision-webhook.conf`.
It should be added to the `cloud.curruxvision.com` HTTPS server block and proxied to `127.0.0.1:4330`.

Recommended Sanity webhook settings:

- URL: `https://cloud.curruxvision.com/__hooks/currux-vision-rebuild`
- Method: `POST`
- Filter: `_type in ["homePage", "platformPage", "contactPage"]`
- Trigger on: `create` and `update`
- Draft triggers: disabled
- Projection: `{_id, _type}`
- Secret: same value as `SANITY_WEBHOOK_SECRET`

For boot persistence after logout or reboot, root still needs to run `sudo loginctl enable-linger currux`.
