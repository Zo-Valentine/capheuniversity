import { useEffect, useSyncExternalStore } from 'react';
import type { CharacterId } from './types';
import { CharacterEngine } from './CharacterEngine';

export function useCharacter(engine: CharacterEngine, characterId: CharacterId) {
  const state = useSyncExternalStore(engine.subscribe, engine.getSnapshot, engine.getSnapshot);

  useEffect(() => {
    if (state.characterId !== characterId) {
      engine.setCharacter(characterId);
    }
  }, [engine, characterId, state.characterId]);

  return {
    state,
    asset: engine.getAsset(),
    play: engine.play.bind(engine),
    say: engine.say.bind(engine),
    reactTo: engine.reactTo.bind(engine),
    clearDialogue: engine.clearDialogue.bind(engine),
  };
}
