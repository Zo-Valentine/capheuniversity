#!/usr/bin/env bash
# figma-export.sh — Export character SVGs from a Figma file to Phaser asset directories
#
# Usage:
#   ./figma-export.sh <figma-file-url-or-key>
#   ./figma-export.sh <figma-file-url-or-key> ayden
#
# Expects Figma frames named: character/state  (e.g. "ayden/idle", "zoey/explaining")
# Exports SVG to:  public/assets/characters/<char>/source/<char>-<state>.svg

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ASSETS_DIR="$SCRIPT_DIR/../public/assets/characters"

# --- Resolve API key ---
# Try env var set by ~/.zshrc first, then walk up to .env
FIGMA_API_KEY="${figma_api_key:-}"
if [[ -z "$FIGMA_API_KEY" ]]; then
  ENV_FILE="$(cd "$SCRIPT_DIR/../../../../../../" 2>/dev/null && pwd)/.env"
  if [[ -f "$ENV_FILE" ]]; then
    FIGMA_API_KEY=$(grep -E '^figma_api_key=' "$ENV_FILE" | cut -d= -f2- | tr -d '"'"'" | head -1)
  fi
fi
if [[ -z "$FIGMA_API_KEY" ]]; then
  echo "ERROR: figma_api_key not found. Set it in ~/.zshrc or .env" >&2
  exit 1
fi

# --- Parse file key ---
FILE_INPUT="${1:-}"
if [[ -z "$FILE_INPUT" ]]; then
  echo "Usage: $0 <figma-file-url-or-key> [character-name]" >&2
  exit 1
fi

if [[ "$FILE_INPUT" =~ figma\.com/(file|design)/([A-Za-z0-9]+) ]]; then
  FILE_KEY="${BASH_REMATCH[2]}"
else
  FILE_KEY="$FILE_INPUT"
fi

FILTER_CHAR="${2:-}"

echo "━━━ Caphè Character Export ━━━"
echo "File key: $FILE_KEY"
[[ -n "$FILTER_CHAR" ]] && echo "Filter:   $FILTER_CHAR"
echo ""

# --- Fetch file structure ---
echo "Fetching file structure..."
FILE_DATA=$(curl -sf \
  -H "X-Figma-Token: $FIGMA_API_KEY" \
  "https://api.figma.com/v1/files/$FILE_KEY?depth=3") || {
  echo "ERROR: Figma API request failed (check key and file access)" >&2
  exit 1
}

API_ERR=$(python3 -c "import sys,json; d=json.loads('''$FILE_DATA'''); print(d.get('err',''))" 2>/dev/null || echo "")
if [[ -n "$API_ERR" && "$API_ERR" != "None" ]]; then
  echo "ERROR from Figma: $API_ERR" >&2
  exit 1
fi

FILE_NAME=$(echo "$FILE_DATA" | python3 -c "import sys,json; print(json.load(sys.stdin)['name'])")
echo "File: $FILE_NAME"
echo ""

# --- Find character/state frames ---
echo "Scanning frames (expect names like 'ayden/idle', 'zoey/explaining')..."
NODE_PAIRS=$(echo "$FILE_DATA" | python3 - <<'PYEOF'
import sys, json

data = json.load(sys.stdin)
found = {}

def walk(node, depth=0):
    name = node.get('name', '')
    ntype = node.get('type', '')
    if '/' in name and ntype in ('FRAME', 'COMPONENT', 'COMPONENT_SET', 'GROUP'):
        parts = name.strip().lower().split('/', 1)
        char, state = parts[0].strip(), parts[1].strip()
        # Ignore sub-paths (body/head, etc)
        valid_chars = {'ayden', 'zoey', 'zari', 'taylor', 'sam'}
        valid_states = {'idle', 'talking', 'thinking', 'happy', 'concerned',
                        'surprised', 'explaining', 'celebrating'}
        if char in valid_chars and state in valid_states:
            key = f"{char}/{state}"
            if key not in found:
                found[key] = node['id']
    for child in node.get('children', []):
        walk(child, depth + 1)

walk(data['document'])
for key in sorted(found):
    print(f"{key}={found[key]}")
PYEOF
)

if [[ -z "$NODE_PAIRS" ]]; then
  echo ""
  echo "No matching frames found. Run ./figma-inspect.sh $FILE_KEY to see available frames."
  echo ""
  echo "Required naming convention in Figma:"
  echo "  Frame name: 'ayden/idle'  (character/state, lowercase)"
  echo "  Valid chars: ayden, zoey, zari, taylor, sam"
  echo "  Valid states: idle, talking, thinking, happy, concerned, surprised, explaining, celebrating"
  exit 1
fi

echo "Found:"
echo "$NODE_PAIRS" | sed 's/^/  /'
echo ""

# --- Export each node ---
SUCCESS=0
SKIP=0

while IFS='=' read -r CHAR_STATE NODE_ID; do
  CHAR="${CHAR_STATE%/*}"
  STATE="${CHAR_STATE#*/}"

  if [[ -n "$FILTER_CHAR" && "$CHAR" != "$FILTER_CHAR" ]]; then
    continue
  fi

  DEST_DIR="$ASSETS_DIR/$CHAR/source"
  DEST_FILE="$DEST_DIR/${CHAR}-${STATE}.svg"
  mkdir -p "$DEST_DIR"

  # URL-encode node ID (Figma uses URL-encoded colon in IDs like "1:23")
  ENC_ID=$(python3 -c "import urllib.parse; print(urllib.parse.quote('$NODE_ID'))")

  EXPORT_RESP=$(curl -sf \
    -H "X-Figma-Token: $FIGMA_API_KEY" \
    "https://api.figma.com/v1/images/$FILE_KEY?ids=$ENC_ID&format=svg&svg_include_id=false&svg_simplify_stroke=true") || {
    echo "  SKIP $CHAR/$STATE — API error"
    SKIP=$((SKIP + 1))
    continue
  }

  IMG_URL=$(echo "$EXPORT_RESP" | python3 -c "
import sys, json
d = json.load(sys.stdin)
imgs = d.get('images', {})
vals = list(imgs.values())
print(vals[0] if vals and vals[0] else '')
" 2>/dev/null)

  if [[ -z "$IMG_URL" ]]; then
    echo "  SKIP $CHAR/$STATE — no export URL"
    SKIP=$((SKIP + 1))
    continue
  fi

  curl -sf -L -o "$DEST_FILE" "$IMG_URL" && {
    echo "  ✓ $CHAR/$STATE → source/${CHAR}-${STATE}.svg"
    SUCCESS=$((SUCCESS + 1))
  } || {
    echo "  FAIL $CHAR/$STATE — download error"
    SKIP=$((SKIP + 1))
  }

done <<< "$NODE_PAIRS"

echo ""
echo "Done: $SUCCESS exported, $SKIP skipped."
[[ $SUCCESS -gt 0 ]] && echo "Assets ready at: public/assets/characters/"
