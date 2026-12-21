# AGENTS.md: map of this repo for any AI (Claude, Gemini, others)

Owner: Isaac Yazdani (Corner Booth Studio). He is not a programmer: explain in plain English and
wait for his OK before changing anything here.

## What this repo is
The **live** Main Street Showcase website (mainstshowcase.com, on Squarespace) loads these files
two ways:
- **3D files and loading stills (from page r97):** through jsDelivr, pinned to one commit, with the
  version in the file name: `https://cdn.jsdelivr.net/gh/IsaacYazdani/mss-assets@<commit>/<name>-r97.<ext>`.
  These never change once added. A new bake gets NEW names (`-r98`, ...) and a new page paste.
- **Everything else** (posters, flyers, `ws-pinboard.js`, `artcall-live.js`, logo, cork):
  straight from `https://raw.githubusercontent.com/IsaacYazdani/mss-assets/main/<filename>`,
  so replacing one of those on `main` reaches the live site within minutes.
This repo is **public**.

## The one rule
**Never move, rename or delete any file here, and never put files in subfolders.** The live page
asks for each file by its exact name. Replace a file only on purpose, with Isaac's OK, with the
same name, after the new version was tested. Adding new files is safe.

## What each file is for
| File | Used live? | What it is |
|---|---|---|
| `mss_facade-r97.glb` | yes (r97) | Storefront 3D model |
| `mss_interior-r97.glb` | yes (r97) | Store interior 3D (computer) |
| `mss_interior_mobile-r97.glb` | yes (r97) | Store interior 3D (phone, slower computers) |
| `mss_facade_photo_light-r97.webp` | yes (r97) | Baked facade lighting |
| `mss_facade_photo_light-1k-r97.webp` | yes (r97) | Baked facade lighting (slower computers) |
| `mss-paint-desktop-r97.webp`, `mss-paint-phone-r97.webp` | yes (r97) | Still picture shown while the 3D loads |
| `mss_facade.glb`, `mss_interior.glb`, `mss_interior_mobile.glb`, `mss_facade_photo_light.webp`, `mss_facade_photo_light-1k.webp`, `mss-paint-desktop.webp` | rollback | Same names the r96 page used. Keep for rollback. |
| `mss-logo.webp` | yes | Footer logo (Lili's real logo) |
| `mss_ff_poster.webp`, `mss_ws_poster.webp` | yes | First Friday and workshops posters |
| `ws-pinboard.js` | yes | Workshops pinboard code, fetched by the page |
| `ws_flyer_*.jpg` (6 files) | yes | Workshop flyers on the pinboard |
| `ws_flyer_chasing_light.jpg` | yes | Chasing Light suncatcher flyer (the Pony bead tapestry class, Feb 7); the pinboard gives it the pony fastener |
| `ws_flyer_love_letters.jpg` | yes | Love letters lino workshop flyer (Feb 11); the pinboard gives it the love letters card's fastener |
| `ws_flyer_*-pre1220.jpg` | not now | Old flyers replaced 12-20 (wrong dates). Keep for rollback. |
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
