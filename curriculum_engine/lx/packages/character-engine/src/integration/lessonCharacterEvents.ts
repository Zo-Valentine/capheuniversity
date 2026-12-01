import type { CharacterEvent } from '../characters/types';
import { CharacterEngine } from '../characters/CharacterEngine';

export function handleLessonCharacterEvent(engine: CharacterEngine, event: CharacterEvent) {
  engine.reactTo(event);
}
