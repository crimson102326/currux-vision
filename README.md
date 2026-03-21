# CRXVSN Website

Astro marketing site with an embedded Sanity Studio for homepage text and image editing.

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

## Sanity Setup

1. Copy `.env.example` to `.env`.
2. Fill in `PUBLIC_SANITY_PROJECT_ID` and `PUBLIC_SANITY_DATASET` from your Sanity project.
3. Set `SANITY_PREVIEW_TOKEN` and `SANITY_PREVIEW_SECRET` if you want draft preview support.
4. Set `SANITY_WRITE_TOKEN` if you want to seed the homepage document and upload local images automatically.
5. Run `bun dev`.
6. Open `/studio` and create or edit the singleton `Home Page` document.

Sanity env vars are required at startup. `bun dev` and `bun build` will fail fast if any required Sanity env is missing.

## Seed The Home Page

- Dry run: `bun run sanity:seed-home-page --dry-run`
- Apply: `bun run sanity:seed-home-page`

The seed script uploads the existing homepage images from `public/images/...` to Sanity and creates or replaces the published singleton `homePage` document with the current seed copy and image references.

## Preview

- Published homepage: `/`
- Draft preview homepage: `/preview/home?secret=YOUR_SANITY_PREVIEW_SECRET`

The main homepage stays prerendered. The preview route is server-rendered and reads draft content using the preview token.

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
- Filter: `_type == "homePage"`
- Trigger on: `create` and `update`
- Draft triggers: disabled
- Projection: `{_id, _type}`
- Secret: same value as `SANITY_WEBHOOK_SECRET`

For boot persistence after logout or reboot, root still needs to run `sudo loginctl enable-linger currux`.
