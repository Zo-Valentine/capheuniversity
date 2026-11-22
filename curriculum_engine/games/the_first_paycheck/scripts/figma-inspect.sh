#!/usr/bin/env bash
# figma-inspect.sh — List all frames in a Figma file with their node IDs
#
# Usage: ./figma-inspect.sh <figma-file-url-or-key>
#
# Run this first to see what's in a Figma file and verify frame naming before export.

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

FIGMA_API_KEY="${figma_api_key:-}"
if [[ -z "$FIGMA_API_KEY" ]]; then
  ENV_FILE="$(cd "$SCRIPT_DIR/../../../../../../" 2>/dev/null && pwd)/.env"
  if [[ -f "$ENV_FILE" ]]; then
    FIGMA_API_KEY=$(grep -E '^figma_api_key=' "$ENV_FILE" | cut -d= -f2- | tr -d '"'"'" | head -1)
  fi
fi
if [[ -z "$FIGMA_API_KEY" ]]; then
  echo "ERROR: figma_api_key not found" >&2
  exit 1
fi

FILE_INPUT="${1:-}"
if [[ -z "$FILE_INPUT" ]]; then
  echo "Usage: $0 <figma-file-url-or-key>" >&2
  exit 1
fi

if [[ "$FILE_INPUT" =~ figma\.com/(file|design)/([A-Za-z0-9]+) ]]; then
  FILE_KEY="${BASH_REMATCH[2]}"
else
  FILE_KEY="$FILE_INPUT"
fi

echo "Fetching: $FILE_KEY"
FILE_DATA=$(curl -sf \
  -H "X-Figma-Token: $FIGMA_API_KEY" \
  "https://api.figma.com/v1/files/$FILE_KEY?depth=3")

echo "$FILE_DATA" | python3 - <<'PYEOF'
import sys, json

data = json.load(sys.stdin)
print(f"\nFile: {data['name']}\n")

CHAR_NAMES = {'ayden', 'zoey', 'zari', 'taylor', 'sam'}
STATES = {'idle','talking','thinking','happy','concerned','surprised','explaining','celebrating'}

matched = []
unmatched = []

def walk(node, page_name, depth=0):
    name = node.get('name', '')
    ntype = node.get('type', '')
    nid = node.get('id', '')

    if ntype in ('FRAME', 'COMPONENT', 'COMPONENT_SET'):
        if '/' in name:
            parts = name.strip().lower().split('/', 1)
            char, state = parts[0].strip(), parts[1].strip()
            if char in CHAR_NAMES and state in STATES:
                matched.append((page_name, name, ntype, nid))
            else:
                unmatched.append((page_name, name, ntype, nid))

    for child in node.get('children', []):
        walk(child, page_name, depth + 1)

for page in data['document'].get('children', []):
    page_name = page.get('name', 'Page')
    for child in page.get('children', []):
        walk(child, page_name)

if matched:
    print("✓ MATCHED character frames (ready for export):")
    for page, name, ntype, nid in sorted(matched):
        print(f"  [{page}]  {name}  ({ntype})  id={nid}")
    print()

if unmatched:
    print("— Other frames (not matched — rename to 'character/state' format to export):")
    for page, name, ntype, nid in unmatched[:30]:
        print(f"  [{page}]  {name}  ({ntype})  id={nid}")
    if len(unmatched) > 30:
        print(f"  ... and {len(unmatched)-30} more")
    print()

if not matched and not unmatched:
    print("No FRAME/COMPONENT nodes found at depth ≤ 3.")
    print("The file may use a different structure — check in Figma.")
PYEOF
