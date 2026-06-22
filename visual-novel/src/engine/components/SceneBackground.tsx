import { useState, useEffect } from 'react';
import styles from './SceneBackground.module.css';

interface SceneBackgroundProps {
  background: string;
  transition?: 'fade' | 'slide' | 'none';
  transitionDuration?: number;
}

export function SceneBackground({ 
  background, 
  transition = 'fade',
  transitionDuration = 500 
}: SceneBackgroundProps) {
  const [currentBg, setCurrentBg] = useState(background);
  const [previousBg, setPreviousBg] = useState<string | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    if (background !== currentBg) {
      if (transition === 'fade') {
        setPreviousBg(currentBg);
        setIsTransitioning(true);
        
        const timer = setTimeout(() => {
          setCurrentBg(background);
          setPreviousBg(null);
          setIsTransitioning(false);
        }, transitionDuration);
        
        return () => clearTimeout(timer);
      } else {
        setCurrentBg(background);
      }
    }
  }, [background, currentBg, transition, transitionDuration]);

  const getBackgroundStyle = (bg: string): React.CSSProperties => {
    if (bg.startsWith('linear-gradient') || bg.startsWith('rgb') || bg.startsWith('#')) {
      return { background: bg };
    }
    return { 
      backgroundImage: `url(${bg})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
    };
  };

  return (
    <div className={styles.background}>
      {previousBg && (
        <div 
          className={`${styles.image} ${styles.fadeOut}`}
          style={getBackgroundStyle(previousBg)}
        />
      )}
      <div 
        className={`${styles.image} ${isTransitioning ? styles.fadeIn : ''}`}
        style={getBackgroundStyle(currentBg)}
      >
        {!currentBg.includes('url') && !currentBg.startsWith('#') && !currentBg.startsWith('rgb') && (
          <div className={styles.placeholder}>
            {currentBg || 'Без фона'}
          </div>
        )}
      </div>
      <div className={styles.overlay} />
    </div>
  );
}

export default SceneBackground;
