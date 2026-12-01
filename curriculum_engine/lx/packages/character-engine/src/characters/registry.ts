import type { CharacterDefinition, CharacterId, CharacterPose, CharacterExpression } from './types';

/* Build an inline SVG for expressions (and as fallback when WEBP is missing). */
function placeholderSvg(name: string, accent: string, label: string): string {
  const fill    = accent;
  const bg      = accent + '18';
  const dimFill = accent + '99';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 320" width="200" height="320">
    <rect width="200" height="320" fill="${bg}" rx="16"/>
    <ellipse cx="100" cy="230" rx="52" ry="72" fill="${dimFill}"/>
    <circle cx="100" cy="80" r="42" fill="${fill}CC"/>
    <circle cx="86"  cy="76" r="6" fill="white" opacity=".6"/>
    <circle cx="114" cy="76" r="6" fill="white" opacity=".6"/>
    <path d="M86 100 Q100 112 114 100" stroke="white" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>
    <line x1="48" y1="175" x2="22" y2="230" stroke="${fill}88" stroke-width="14" stroke-linecap="round"/>
    <line x1="152" y1="175" x2="178" y2="230" stroke="${fill}88" stroke-width="14" stroke-linecap="round"/>
    <text x="100" y="284" text-anchor="middle"
      font-family="Playfair Display,Georgia,serif" font-size="15" font-weight="600"
      fill="${fill}">${name}</text>
    <text x="100" y="304" text-anchor="middle"
      font-family="DM Sans,system-ui,sans-serif" font-size="10" letter-spacing=".06em"
      fill="${fill}88">${label.toUpperCase()}</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

// ASSET STATUS (2026-11-30): All 9 poses delivered for all 5 characters.
// POSE_FALLBACKS removed — every pose file exists on disk.
// CSS .caphe-pose-* override rules in character-stage.css can also be removed.
const POSE_FALLBACKS: Partial<Record<CharacterPose, CharacterPose>> = {};

function createCharacter(
  id: CharacterId,
  name: string,
  description: string,
  accent: string,
): CharacterDefinition {
  const base = `/characters/${id}`;

  const poses = Object.fromEntries(
    (['idle','explaining','pointing','thinking','listening','celebrating','concerned','happy','encouraging'] as CharacterPose[])
      .map(pose => {
        const src = POSE_FALLBACKS[pose] ?? pose;
        return [pose, `${base}/poses/${src}.webp`];
      })
  ) as Record<CharacterPose, string>;

  // Expressions: use SVG data URIs until production face crops are exported
  const expressions = Object.fromEntries(
    (['neutral','happy','curious','confused','surprised','concerned'] as CharacterExpression[])
      .map(expression => [expression, placeholderSvg(name, accent, expression)])
  ) as Record<CharacterExpression, string>;

  return { id, name, description, accent, poses, expressions, variants: {} };
}

// Accent colors match each character's clothing in the production asset boards.
// Traits match the Animated Character System Board (canonical production reference).
export const characters: Record<CharacterId, CharacterDefinition> = {
  zoey:  createCharacter('zoey',  'Zoey',  'Curious · Confident · Kind',          '#D96F91'), // pink hoodie
  ayden: createCharacter('ayden', 'Ayden', 'Focused · Analytical · Supportive',   '#1C6049'), // green hoodie
  zari:  createCharacter('zari',  'Zari',  'Creative · Encouraging · Smart',      '#D6A329'), // yellow jacket
  keito: createCharacter('keito', 'Keito', 'Logical · Helpful · Driven',          '#3478B9'), // blue hoodie
  kammy: createCharacter('kammy', 'Kammy', 'Energetic · Bold · Resourceful',      '#C85E3A'), // coral — pending production board
};

export function getCharacter(id: CharacterId) {
  return characters[id];
}
