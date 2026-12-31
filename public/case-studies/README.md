# Case-study media folders

Each case study has its own folder and media subfolders:

```text
public/case-studies/<project-id>/images/
public/case-studies/<project-id>/videos/
```

## Adding gallery media

1. Put the image or video in the project's folder, using a descriptive file name.
2. Add a `media` object pointing to it in `src/data/projects.tsx` (see `src/content/README.md` for examples).

Gallery items without `media` are hidden. The existing `01.png` and `02.png` files are placeholders and are not shown on the site.

## Project IDs

- `digital-kiosk`
- `grill-house`
- `interlink-physiotherapy`
- `website-migration-redesign`
- `trade-show-inventory-app`
- `marketing-inventory-app`

Recommended formats: optimized JPG/PNG/WebP for photos and MP4/H.264 for video.
