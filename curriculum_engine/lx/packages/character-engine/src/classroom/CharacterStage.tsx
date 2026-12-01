import { useMemo, useState, useEffect } from 'react';
import type { CharacterId } from '../characters/types';
import { CharacterEngine } from '../characters/CharacterEngine';
import { useCharacter } from '../characters/useCharacter';
import { getCharacter } from '../characters/registry';
import './character-stage.css';

interface CharacterStageProps {
  characterId: CharacterId;
  engine?: CharacterEngine;
  compact?: boolean;
  showDialogue?: boolean;
  label?: string;
}

function PlaceholderFigure({ name, pose }: { name: string; pose: string }) {
  return (
    <div className="caphe-placeholder-figure">
      <svg viewBox="0 0 80 80" fill="none" aria-hidden="true">
        <circle cx="40" cy="22" r="16" fill="currentColor" opacity=".6" />
        <path d="M12 78 Q12 46 40 46 Q68 46 68 78" fill="currentColor" opacity=".5" />
        <path d="M18 52 Q8 58 6 70" stroke="currentColor" strokeWidth="6" strokeLinecap="round" opacity=".4" />
        <path d="M62 52 Q72 58 74 70" stroke="currentColor" strokeWidth="6" strokeLinecap="round" opacity=".4" />
      </svg>
      <span className="caphe-placeholder-name">{name}</span>
      <span className="caphe-placeholder-pose">{pose}</span>
    </div>
  );
}

const PRELOAD_POSES = ['idle', 'explaining', 'pointing', 'thinking', 'listening', 'celebrating', 'concerned', 'happy', 'encouraging'] as const;

export function CharacterStage({
  characterId,
  engine,
  compact = false,
  showDialogue = true,
  label,
}: CharacterStageProps) {
  const localEngine = useMemo(() => engine ?? new CharacterEngine(), [engine]);
  const { state, asset } = useCharacter(localEngine, characterId);
  const character = getCharacter(characterId);
  const [imgFailed, setImgFailed] = useState(false);

  // Preload all usable poses for this character so transitions are instant from cache
  useEffect(() => {
    PRELOAD_POSES.forEach(pose => {
      const img = new Image();
      img.src = `/characters/${characterId}/poses/${pose}.webp`;
    });
  }, [characterId]);

  // Reset failure flag on any asset change (character switch or pose change)
  useEffect(() => { setImgFailed(false); }, [asset]);

  return (
    <section
      className={`caphe-character-stage${compact ? ' is-compact' : ''}`}
      aria-label={label ?? `${character.name}, learning companion`}
      style={{ '--character-accent': character.accent } as React.CSSProperties}
    >
      <div className="caphe-character-art">
        {imgFailed ? (
          <div className="caphe-character-placeholder">
            <PlaceholderFigure name={character.name} pose={state.pose} />
          </div>
        ) : (
          <img
            key={asset}
            src={asset}
            alt={`${character.name} is ${state.pose}`}
            className={`caphe-character-image caphe-pose-${state.pose}`}
            draggable={false}
            onError={() => setImgFailed(true)}
          />
        )}
      </div>

      {showDialogue && state.dialogue && (
        <div className="caphe-character-dialogue" role="status" aria-live="polite">
          <strong>{character.name}</strong>
          <p>{state.dialogue}</p>
        </div>
      )}
    </section>
  );
}
