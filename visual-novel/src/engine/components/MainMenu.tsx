import { useState, useEffect } from 'react';
import { hasAutoSave } from '../state';
import styles from './MainMenu.module.css';

interface MainMenuProps {
  title: string;
  subtitle?: string;
  version?: string;
  onNewGame: () => void;
  onContinue: () => void;
  onLoad: () => void;
  onSettings: () => void;
  onEndings: () => void;
}

export function MainMenu({
  title,
  subtitle,
  version = '1.0.0',
  onNewGame,
  onContinue,
  onLoad,
  onSettings,
  onEndings,
}: MainMenuProps) {
  const [hasSave, setHasSave] = useState(false);

  useEffect(() => {
    setHasSave(hasAutoSave());
  }, []);

  return (
    <div className={styles.menu}>
      <div className={styles.titleContainer}>
        <h1 className={styles.title}>{title}</h1>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        <div className={styles.decorativeLine} />
      </div>

      <div className={styles.menuButtons}>
        <button className={styles.menuButton} onClick={onNewGame}>
          Новая игра
        </button>

        <button 
          className={styles.menuButton} 
          onClick={onContinue}
          disabled={!hasSave}
        >
          Продолжить
        </button>

        <button className={styles.menuButton} onClick={onLoad}>
          Загрузка
        </button>

        <button className={styles.menuButton} onClick={onEndings}>
          Галерея концовок
        </button>

        <button className={styles.menuButton} onClick={onSettings}>
          Настройки
        </button>
      </div>

      <div className={styles.version}>v{version}</div>
    </div>
  );
}

export default MainMenu;
