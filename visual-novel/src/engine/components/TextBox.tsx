import { useState, useEffect, useRef, useCallback } from 'react';
import styles from './TextBox.module.css';

interface TextBoxProps {
  text: string;
  speaker?: string;
  speakerType?: 'neutral' | 'commander' | 'soldier' | 'narrator';
  onComplete?: () => void;
  textSpeed?: 'slow' | 'normal' | 'fast' | 'instant';
  autoPlay?: boolean;
  autoPlayDelay?: number;
  showContinueIndicator?: boolean;
}

const SPEED_MAP = {
  slow: 80,
  normal: 40,
  fast: 20,
  instant: 0,
};

export function TextBox({
  text,
  speaker,
  speakerType = 'neutral',
  onComplete,
  textSpeed = 'normal',
  autoPlay = false,
  autoPlayDelay = 3000,
  showContinueIndicator = true,
}: TextBoxProps) {
  const [displayedText, setDisplayedText] = useState('');
  const [isComplete, setIsComplete] = useState(false);
  const [isTyping, setIsTyping] = useState(true);
  const timeoutRef = useRef<number | null>(null);
  const indexRef = useRef(0);

  const speed = SPEED_MAP[textSpeed];

  const completeText = useCallback(() => {
    setDisplayedText(text);
    setIsTyping(false);
    setIsComplete(true);
    onComplete?.();
  }, [text, onComplete]);

  useEffect(() => {
    setDisplayedText('');
    setIsComplete(false);
    setIsTyping(true);
    indexRef.current = 0;

    if (speed === 0) {
      completeText();
      return;
    }

    const typeNextChar = () => {
      if (indexRef.current < text.length) {
        setDisplayedText(text.slice(0, indexRef.current + 1));
        indexRef.current += 1;
        timeoutRef.current = window.setTimeout(typeNextChar, speed);
      } else {
        setIsTyping(false);
        setIsComplete(true);
        onComplete?.();
      }
    };

    timeoutRef.current = window.setTimeout(typeNextChar, speed);

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [text, speed, completeText, onComplete]);

  useEffect(() => {
    if (autoPlay && isComplete && !isTyping) {
      const delayTimer = setTimeout(() => {
        onComplete?.();
      }, autoPlayDelay);
      return () => clearTimeout(delayTimer);
    }
  }, [autoPlay, isComplete, isTyping, autoPlayDelay, onComplete]);

  const handleClick = () => {
    if (isTyping) {
      completeText();
    } else if (isComplete) {
      onComplete?.();
    }
  };

  const isNarration = speakerType === 'narrator' || !speaker;

  return (
    <div className={styles.clickable} onClick={handleClick}>
      <div className={styles.textBox}>
        {speaker && (
          <div className={`${styles.speaker} ${styles[speakerType]}`}>
            {speaker}
          </div>
        )}
        <div className={`${styles.text} ${isNarration ? styles.narration : ''}`}>
          {displayedText}
          {isTyping && <span className={styles.cursor}>▌</span>}
        </div>
        {showContinueIndicator && isComplete && !isTyping && (
          <div className={styles.continueIndicator}>продолжить</div>
        )}
      </div>
    </div>
  );
}

export default TextBox;
