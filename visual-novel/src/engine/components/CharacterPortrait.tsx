import { useState, useEffect, useRef } from 'react';
import type { CharacterExpression } from '../types';
import styles from './CharacterPortrait.module.css';

interface CharacterPortraitProps {
  character: {
    id: string;
    name: string;
    nameColor?: string;
    defaultExpression?: CharacterExpression;
    portraits: Partial<Record<CharacterExpression, string>>;
  };
  expression?: CharacterExpression;
  position?: 'left' | 'center' | 'right';
  onExpressionChange?: (expression: CharacterExpression) => void;
}

export function CharacterPortrait({
  character,
  expression,
  position = 'center',
  onExpressionChange,
}: CharacterPortraitProps) {
  const [currentExpression, setCurrentExpression] = useState<CharacterExpression>(
    expression || character.defaultExpression || 'neutral'
  );
  const [isChanging, setIsChanging] = useState(false);
  const prevExpressionRef = useRef<CharacterExpression | undefined>(undefined);

  useEffect(() => {
    if (expression && expression !== currentExpression) {
      setIsChanging(true);
      prevExpressionRef.current = currentExpression;
      
      const timer = setTimeout(() => {
        setCurrentExpression(expression);
        setIsChanging(false);
        onExpressionChange?.(expression);
      }, 150);
      
      return () => clearTimeout(timer);
    }
  }, [expression, currentExpression, onExpressionChange]);

  const portraitUrl = character.portraits[currentExpression] || character.portraits.neutral;

  if (!portraitUrl) {
    return (
      <div className={styles.portraitContainer}>
        <div className={`${styles.placeholder} ${styles[position]}`}>
          {character.name}
        </div>
      </div>
    );
  }

  return (
    <div className={styles.portraitContainer}>
      <img
        src={portraitUrl}
        alt={character.name}
        className={`
          ${styles.portrait} 
          ${styles[position]} 
          ${isChanging ? styles.expressionChange : ''}
        `}
      />
    </div>
  );
}

export default CharacterPortrait;
