import { useState, useEffect, useCallback, useMemo } from 'react';
import type { Scene, Chapter, UISettings } from '../types';
import { useGameState, useGameActions } from '../state';
import { SceneBackground } from './SceneBackground';
import { CharacterPortrait } from './CharacterPortrait';
import { TextBox } from './TextBox';
import { ChoicePanel } from './ChoicePanel';
import { getCharacter } from '../../content/characters';
import styles from './SceneRenderer.module.css';

interface SceneRendererProps {
  chapter: Chapter;
  settings: UISettings;
  onOpenMenu: () => void;
  onEndingReached: (endingId: string) => void;
  onChapterEnd: () => void;
}

export function SceneRenderer({
  chapter,
  settings,
  onOpenMenu,
  onEndingReached,
  onChapterEnd,
}: SceneRendererProps) {
  const gameState = useGameState();
  const { setScene, makeChoice, applyEffects, dispatch } = useGameActions();
  
  const [currentSceneId, setCurrentSceneId] = useState(chapter.startScene);
  const [showEnding, setShowEnding] = useState(false);
  const [endingId, setEndingId] = useState<string | null>(null);

  const currentScene = useMemo<Scene | undefined>(() => {
    return chapter.scenes[currentSceneId];
  }, [chapter.scenes, currentSceneId]);

  useEffect(() => {
    setCurrentSceneId(chapter.startScene);
  }, [chapter.id, chapter.startScene]);

  useEffect(() => {
    if (currentScene?.isEnding && currentScene.endingId) {
      setEndingId(currentScene.endingId);
      setShowEnding(true);
      dispatch({ type: 'UNLOCK_ENDING', payload: currentScene.endingId });
      onEndingReached(currentScene.endingId);
    }
  }, [currentScene?.isEnding, currentScene?.endingId, dispatch, onEndingReached]);

  const goToNextScene = useCallback((nextSceneId: string) => {
    if (nextSceneId === '__END__' || nextSceneId === 'main_menu_return') {
      onChapterEnd();
      return;
    }

    const nextScene = chapter.scenes[nextSceneId];
    if (!nextScene) {
      console.error(`Scene not found: ${nextSceneId}`);
      return;
    }

    if (nextScene.effects) {
      applyEffects(nextScene.effects);
    }

    setScene(nextSceneId);
    setCurrentSceneId(nextSceneId);
  }, [chapter.scenes, applyEffects, setScene, onChapterEnd]);

  const handleTextComplete = useCallback(() => {
    if (!currentScene) return;

    if (currentScene.choices && currentScene.choices.length > 0) {
      return;
    }

    if (currentScene.nextScene) {
      goToNextScene(currentScene.nextScene);
    }
  }, [currentScene, goToNextScene]);

  const handleChoiceSelect = useCallback((choice: { id: string; effects?: { variables?: Record<string, number>; flags?: string[]; removeFlags?: string[] }; nextScene: string }) => {
    makeChoice(currentSceneId, choice as any);
    
    if (choice.effects) {
      applyEffects(choice.effects);
    }
    
    goToNextScene(choice.nextScene);
  }, [currentSceneId, makeChoice, applyEffects, goToNextScene]);

  const handleContinueAreaClick = useCallback(() => {
    if (!currentScene?.choices || currentScene.choices.length === 0) {
      if (currentScene?.nextScene) {
        goToNextScene(currentScene.nextScene);
      }
    }
  }, [currentScene, goToNextScene]);

  const handleEndingClose = useCallback(() => {
    setShowEnding(false);
    onChapterEnd();
  }, [onChapterEnd]);

  const character = useMemo(() => {
    if (!currentScene?.character) return undefined;
    return getCharacter(currentScene.character);
  }, [currentScene?.character]);

  const getStatClass = (value: number, max: number = 100): string => {
    const percentage = (value / max) * 100;
    if (percentage < 30) return styles.low;
    if (percentage < 60) return styles.medium;
    return styles.high;
  };

  if (!currentScene) {
    return <div className={styles.sceneRenderer}>Загрузка...</div>;
  }

  const getSpeakerType = (speaker?: string): 'neutral' | 'commander' | 'soldier' | 'narrator' => {
    if (!speaker) return 'narrator';
    if (speaker.includes('Командир') || speaker.includes('капитан')) return 'commander';
    if (speaker.includes('Рассказчик')) return 'narrator';
    return 'soldier';
  };

  return (
    <div className={styles.sceneRenderer}>
      <SceneBackground 
        background={currentScene.background} 
        transition={currentScene.transition || 'fade'}
      />

      {character && (
        <CharacterPortrait
          character={character}
          expression={currentScene.expression}
          position="center"
        />
      )}

      <div className={styles.topBar}>
        <button className={styles.menuButton} onClick={onOpenMenu}>
          ☰ Меню
        </button>
        
        <div className={styles.statsBar}>
          <div className={styles.stat}>
            <span className={styles.statIcon}>💪</span>
            <span>Мораль:</span>
            <span className={`${styles.statValue} ${getStatClass(gameState.variables.morale, 100)}`}>
              {gameState.variables.morale}
            </span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statIcon}>❤️</span>
            <span>Здоровье:</span>
            <span className={`${styles.statValue} ${getStatClass(gameState.variables.health, 100)}`}>
              {gameState.variables.health}
            </span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statIcon}>🤝</span>
            <span>Доверие:</span>
            <span className={`${styles.statValue} ${getStatClass(gameState.variables.trust, 100)}`}>
              {gameState.variables.trust}
            </span>
          </div>
        </div>
      </div>

      {!currentScene.choices || currentScene.choices.length === 0 ? (
        <>
          <div className={styles.continueArea} onClick={handleContinueAreaClick} />
          <TextBox
            key={currentSceneId}
            text={currentScene.text}
            speaker={currentScene.speaker}
            speakerType={getSpeakerType(currentScene.speaker)}
            onComplete={handleTextComplete}
            textSpeed={settings.textSpeed}
            showContinueIndicator={true}
          />
        </>
      ) : (
        <ChoicePanel
          choices={currentScene.choices}
          onSelect={handleChoiceSelect}
        />
      )}

      {showEnding && endingId && (
        <div className={styles.endingOverlay}>
          <h1 className={styles.endingTitle}>Концовка</h1>
          <p className={styles.endingSubtitle}>Достигнута концовка: {endingId}</p>
          <button className={styles.endingButton} onClick={handleEndingClose}>
            Вернуться в меню
          </button>
        </div>
      )}
    </div>
  );
}

export default SceneRenderer;
