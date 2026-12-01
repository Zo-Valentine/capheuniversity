export type CharacterId = 'zoey' | 'ayden' | 'zari' | 'keito' | 'kammy';

export type CharacterPose =
  | 'idle'
  | 'explaining'
  | 'pointing'
  | 'thinking'
  | 'listening'
  | 'celebrating'
  | 'concerned'
  | 'happy'
  | 'encouraging';

export type CharacterExpression =
  | 'neutral'
  | 'happy'
  | 'curious'
  | 'confused'
  | 'surprised'
  | 'concerned';

export interface CharacterDefinition {
  id: CharacterId;
  name: string;
  description: string;
  accent: string;
  poses: Record<CharacterPose, string>;
  expressions: Record<CharacterExpression, string>;
  variants?: Partial<Record<string, string>>;
}

export interface CharacterState {
  characterId: CharacterId;
  pose: CharacterPose;
  expression: CharacterExpression;
  dialogue: string;
  isSpeaking: boolean;
}

export type CharacterEvent =
  | { type: 'lesson.started' }
  | { type: 'unit.started' }
  | { type: 'question.next' }
  | { type: 'hint.requested' }
  | { type: 'answer.correct' }
  | { type: 'answer.incorrect' }
  | { type: 'activity.completed' }
  | { type: 'video.paused' }
  | { type: 'lesson.completed' };
