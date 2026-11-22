# Character Pipeline Scripts

Export Figma character designs to Phaser-ready SVG assets.

## Prerequisites

`figma_api_key` must be available. It's read from (in order):
1. Shell env — set via `~/.zshrc`: `export figma_api_key="your-key"`
2. Root `.env` file at `caphe edu/.env`

---

## figma-inspect.sh

List all frames in a Figma file. Run this first to verify frame naming.

```bash
./figma-inspect.sh https://www.figma.com/file/XXXX/Caphe-Characters
```

Output shows which frames match the expected `character/state` naming and which don't.

---

## figma-export.sh

Export character SVGs from a Figma file to `public/assets/characters/`.

```bash
# Export all characters
./figma-export.sh https://www.figma.com/file/XXXX/Caphe-Characters

# Export one character only
./figma-export.sh https://www.figma.com/file/XXXX/Caphe-Characters zoey
```

Exports land at: `public/assets/characters/<char>/source/<char>-<state>.svg`

---

## Required Figma frame naming

Each character pose must be a **Frame** (or Component) named exactly:

```
character/state
```

Examples:
```
ayden/idle
ayden/talking
ayden/explaining
zoey/idle
zoey/explaining
zari/idle
```

**Valid characters:** ayden, zoey, zari, taylor, sam  
**Valid states:** idle, talking, thinking, happy, concerned, surprised, explaining, celebrating

The `/` separator is what the script uses to identify character frames. Other frames in the file are ignored.

---

## Character status

| Character | Poses needed | Source SVGs | Figma frames |
|-----------|-------------|-------------|--------------|
| Ayden     | 8           | ✅ Complete  | — (SVGs already in repo) |
| Zoey      | 8           | ✅ Complete  | ⬜ Create in Figma (optional — replaces hand SVGs) |
| Zari      | 4           | ✅ Complete  | ⬜ Create in Figma (optional — replaces hand SVGs) |
| Taylor    | 4           | ⬜ Pending   | ⬜ Create in Figma |
| Sam       | 4           | ⬜ Pending   | ⬜ Create in Figma |

---

## After export

Once SVGs land in `source/`, they load directly in Phaser via PreloadScene.ts (no changes needed). To generate PNG exports from SVGs:

```bash
# Requires Inkscape
for svg in public/assets/characters/zoey/source/*.svg; do
  out="public/assets/characters/zoey/export/$(basename "$svg" .svg).png"
  inkscape "$svg" --export-width=400 --export-filename="$out"
done
```

PNG exports go to `export/` and require updating PreloadScene.ts paths from `source/*.svg` → `export/*.png`.
