import { useMemo } from 'react';
import type { Choice } from '../types';
import { evaluateCondition } from '../state';
import { useGameState } from '../state/GameState';
import styles from './ChoicePanel.module.css';

interface ChoicePanelProps {
  choices: Choice[];
  onSelect: (choice: Choice) => void;
  disabled?: boolean;
}

function getEffectsText(effects?: { variables?: Record<string, number> }): string {
  if (!effects?.variables) return '';
  
  const parts: string[] = [];
  Object.entries(effects.variables).forEach(([name, value]) => {
    const prefix = value >= 0 ? '+' : '';
    parts.push(`${prefix}${value} ${name}`);
  });
  
  return parts.join(', ');
}

export function ChoicePanel({ choices, onSelect, disabled = false }: ChoicePanelProps) {
  const gameState = useGameState();

  const evaluatedChoices = useMemo(() => {
    return choices.map(choice => {
      const isAvailable = choice.condition 
        ? evaluateCondition(choice.condition, gameState)
        : true;
      
      return {
        ...choice,
        isAvailable,
      };
    });
  }, [choices, gameState]);

  const availableCount = evaluatedChoices.filter(c => c.isAvailable).length;

  if (availableCount === 0) {
    return (
      <div className={styles.choicePanel}>
        <div className={`${styles.choice} ${styles.disabled}`}>
          <span>Нет доступных вариантов...</span>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.choicePanel}>
      {evaluatedChoices.map((choice, index) => {
        const effectsText = getEffectsText(choice.effects);
        
        return (
          <button
            key={choice.id}
            className={`${styles.choice} ${!choice.isAvailable ? styles.disabled : ''}`}
            onClick={() => choice.isAvailable && !disabled && onSelect(choice)}
            disabled={!choice.isAvailable || disabled}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <span>{choice.isAvailable ? choice.text : choice.disabledText || choice.text}</span>
            
            {!choice.isAvailable && choice.disabledText && (
              <div className={styles.unavailable}>{choice.disabledText}</div>
            )}
            
            {choice.isAvailable && effectsText && (
              <div className={styles.effects}>{effectsText}</div>
            )}
          </button>
        );
      })}
    </div>
  );
}

export default ChoicePanel;
