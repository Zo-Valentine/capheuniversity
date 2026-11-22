import type { CharacterState } from "./DialogueSystem";

export interface CharacterConfig {
  id: string;
  name: string;
  textures: Record<CharacterState, string>;
  scale: number;
}

const states: CharacterState[] = [
  "idle", "talking", "thinking", "happy",
  "concerned", "surprised", "explaining", "celebrating",
];

function makeTextures(id: string): Record<CharacterState, string> {
  return Object.fromEntries(states.map(s => [s, `${id}-${s}`])) as Record<CharacterState, string>;
}

export const characters: Record<string, CharacterConfig> = {
  ayden: { id: "ayden", name: "Ayden", scale: 1, textures: makeTextures("ayden") },
  zoey:  { id: "zoey",  name: "Zoey",  scale: 1, textures: makeTextures("zoey")  },
  zari:  { id: "zari",  name: "Zari",  scale: 1, textures: makeTextures("zari")  },
  sam:   { id: "sam",   name: "Sam",   scale: 1, textures: makeTextures("sam")   },
};
