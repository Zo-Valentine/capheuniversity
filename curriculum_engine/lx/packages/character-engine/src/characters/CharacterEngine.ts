import type { CharacterId, CharacterPose, CharacterExpression, CharacterState, CharacterEvent } from './types';
import { characters } from './registry';

type Listener = () => void;

const initialState: CharacterState = {
  characterId: 'zoey',
  pose: 'idle',
  expression: 'neutral',
  dialogue: '',
  isSpeaking: false,
};

const reactions: Record<CharacterEvent['type'], { pose: CharacterPose; expression: CharacterExpression; message: string }> = {
  'lesson.started':     { pose: 'explaining',  expression: 'happy',    message: "Let's explore this together." },
  'unit.started':       { pose: 'pointing',    expression: 'happy',    message: "Ready? Let's dive in." },
  'question.next':      { pose: 'explaining',  expression: 'curious',  message: "Here comes the next one." },
  'hint.requested':     { pose: 'thinking',    expression: 'curious',  message: "Here's a clue to help you think it through." },
  'answer.correct':     { pose: 'celebrating', expression: 'happy',    message: "Great work! You've got it." },
  'answer.incorrect':   { pose: 'concerned',   expression: 'confused', message: "Good attempt. Let's look at another way." },
  'activity.completed': { pose: 'celebrating', expression: 'happy',    message: "You completed the activity!" },
  'video.paused':       { pose: 'listening',   expression: 'curious',  message: "Take a moment to think about what you learned." },
  'lesson.completed':   { pose: 'encouraging', expression: 'happy',    message: "Lesson complete. Keep building your skills!" },
};

export class CharacterEngine {
  private state: CharacterState = { ...initialState };
  private listeners = new Set<Listener>();
  private dialogueTimer?: ReturnType<typeof setTimeout>;

  getSnapshot = () => this.state;
  subscribe = (listener: Listener) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };

  private publish() { this.listeners.forEach(l => l()); }

  setCharacter(characterId: CharacterId) {
    if (!characters[characterId]) throw new Error(`Unknown character: ${characterId}`);
    this.update({ characterId, pose: 'idle', expression: 'neutral', dialogue: '', isSpeaking: false });
  }

  play(pose: CharacterPose, expression: CharacterExpression = 'neutral') {
    this.update({ pose, expression });
  }

  say(message: string, durationMs?: number) {
    this.clearDialogueTimer();
    this.update({ dialogue: message, isSpeaking: true });
    if (durationMs && durationMs > 0) {
      this.dialogueTimer = setTimeout(() => this.clearDialogue(), durationMs);
    }
  }

  clearDialogue() {
    this.clearDialogueTimer();
    this.update({ dialogue: '', isSpeaking: false });
  }

  reactTo(event: CharacterEvent) {
    const reaction = reactions[event.type];
    this.play(reaction.pose, reaction.expression);
    this.say(reaction.message);
  }

  getAsset() {
    const character = characters[this.state.characterId];
    const variantKey = `${this.state.pose}.${this.state.expression}`;
    return character.variants?.[variantKey] ?? character.poses[this.state.pose];
  }

  dispose() {
    this.clearDialogueTimer();
    this.listeners.clear();
  }

  private update(partial: Partial<CharacterState>) {
    this.state = { ...this.state, ...partial };
    this.publish();
  }

  private clearDialogueTimer() {
    if (this.dialogueTimer) { clearTimeout(this.dialogueTimer); this.dialogueTimer = undefined; }
  }
}
