# AGENTS.md: map of this repo for any AI (Claude, Gemini, others)

Owner: Isaac Yazdani (Corner Booth Studio). He is not a programmer: explain in plain English and
wait for his OK before changing anything here.

## What this repo is
The **live** Main Street Showcase website (mainstshowcase.com, on Squarespace) loads these files
straight from `https://raw.githubusercontent.com/IsaacYazdani/mss-assets/main/<filename>`.
This repo is **public**, and a change to `main` reaches the live site at once (no deploy step).

## The one rule
**Never move, rename or delete any file here, and never put files in subfolders.** The live page
asks for each file by its exact name. Replace a file only on purpose, with Isaac's OK, with the
same name, after the new version was tested. Adding new files is safe.

## What each file is for
| File | Used live? | What it is |
|---|---|---|
| `mss_facade.glb` | yes | Storefront 3D model |
| `mss_interior.glb` | yes | Store interior 3D (computer) |
| `mss_interior_mobile.glb` | yes | Store interior 3D (phone) |
| `mss_facade_photo_light.webp` | yes | Baked facade lighting (computer) |
| `mss_facade_photo_light-1k.webp` | yes | Baked facade lighting (phone) |
| `mss-paint-desktop.webp` | yes | Painted backdrop shown while the 3D loads |
| `mss-logo.webp` | yes | Footer logo (Lili's real logo) |
| `mss_ff_poster.webp`, `mss_ws_poster.webp` | yes | First Friday and workshops posters |
| `ws-pinboard.js` | yes | Workshops pinboard code, fetched by the page |
| `ws_flyer_*.jpg` (6 files) | yes | Workshop flyers on the pinboard |
| `ws_flyer_felt_portrait.jpg` | not now | Flyer kept for a past or future class |
| `mss_facade_photo_light.png` | not now | Older lighting, used by the rollback page. Keep. |
| `IMG_1551.jpeg` | not now | Plain cork texture. Keep. |

## Where the rest lives
- The page code is pasted into Squarespace. Its source and Isaac's notes are on his PC:
  `Corner Booth\Clients\Main Street Showcase website redesign\` (read `CONTEXT.md` there first).
- Blender sources and bake scripts are there too, not in this repo.

## Standing rules
- Never recreate vendors' artwork. Use only abstract placeholders that show how the shop looks.
- Nothing secret goes here: anyone on the internet can read this repo.
