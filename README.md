# XTHETIC 2.0

An experimental creative discovery platform for sound, visual art and feeling. Version 2 follows the approved expanded-platform (Option C) homepage concept while carrying forward the original XTHETIC wordmark, emblem, pink-and-black palette and five mood experiences.

## Run locally

Requires Node.js 20.19+ or 22.12+ (the Vite 7 minimum).

```sh
npm ci
npm run dev
```

```sh
npm run build
npm run preview
```

## Architecture

- React, TypeScript and Vite with custom responsive CSS.
- React Router hash routes work with static hosting, including project subpaths.
- The audio player is mounted above the routed views so playback continues when visitors navigate.
- `src/data.ts` contains the initial mood, exhibition and artist-study entries. Add reviewed content here.
- Original animated artwork is loaded on demand in TV mode. Lightweight WebP posters load initially, and visitors can start, pause or step through visuals.
- `public/media` contains the selected original artwork, newly generated concept assets, optimized stills and temporary original ambient sketches.

## Initial v2 scope

Explore homepage, five mood detail pages, surprise selection, mood-specific XTHETIC TV, exhibition listing/detail views, artist discovery/detail studies, email-draft contact, mobile navigation and persistent audio with mute/volume.

The legacy contact form was a local confirmation only. The v2 form opens a filled email draft using the original contact address. There is no submission backend in this release.

## Media and credits

The original Git repository includes imagery and GIFs, but its referenced MP3 playlists are absent. `scripts/generate-ambient.py` creates five temporary original looping WAV sketches so the preview has real playback. Replace these with approved tracks when available. The homepage hero and six card artworks were generated for Option C; the remaining selected visuals come from the original version. Exhibition descriptions and artist studies are provisional editorial content. Verify creator credits and media rights before production publication.

## Testing

The build type-checks and bundles the app. Initial Chromium desktop (1440px) and mobile (390px) smoke tests verified complete homepage image loading, no horizontal overflow, route navigation, all five mood cards, surprise selection, persistent audio, visual stepping and playback controls, contact UI and mobile menu. No application errors or failed HTTP responses were observed in that run.

## Version history and deployment

- `main` remains the original 2022 version.
- `archive/v1` and tag `v1.0-archive` preserve original commit `3beb5eff9ffcfa751abf6019f843a5a9f465dee1`.
- `v2` is the active rebuild branch.
- The `dist/` output is suitable for static hosting. Deploy the v2 branch to a distinct preview URL before considering a production release, so the original portfolio comparison remains available.

The next milestone is to review responsive art direction and content, validate the full media library, then prepare a separate v2 deployment.
