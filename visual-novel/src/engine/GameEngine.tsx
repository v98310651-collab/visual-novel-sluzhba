import { useState, useEffect, useCallback } from 'react';
import { GameProvider, loadGame, loadAutoSave, autoSave } from './state';
import { SceneRenderer } from './components/SceneRenderer';
import { MainMenu } from './components/MainMenu';
import { SaveLoadScreen } from './components/SaveLoadScreen';
import { SettingsPanel } from './components/SettingsPanel';
import { demoChapter } from '../content/scenes/demoChapter';
import type { UISettings, Screen } from './types';
import './GameEngine.css';

const GAME_TITLE = 'Служба';
const GAME_SUBTITLE = 'Визуальная новелла';
const GAME_VERSION = '0.1.0-demo';

const defaultSettings: UISettings = {
  textSpeed: 'normal',
  autoPlayDelay: 3000,
  masterVolume: 80,
  musicVolume: 60,
  sfxVolume: 80,
};

function GameContent({
  onBackToMenu,
}: {
  onBackToMenu: () => void;
}) {
  const [settings] = useState<UISettings>(defaultSettings);
  const [playTime, setPlayTime] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPlayTime(prev => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (playTime > 0 && playTime % 60 === 0) {
      autoSave({} as any, playTime);
    }
  }, [playTime]);

  const handleEndingReached = useCallback((_endingId: string) => {
    console.log('Ending reached');
  }, []);

  const handleChapterEnd = useCallback(() => {
    onBackToMenu();
  }, [onBackToMenu]);

  const handleOpenMenu = useCallback(() => {
    onBackToMenu();
  }, [onBackToMenu]);

  return (
    <SceneRenderer
      chapter={demoChapter}
      settings={settings}
      onOpenMenu={handleOpenMenu}
      onEndingReached={handleEndingReached}
      onChapterEnd={handleChapterEnd}
    />
  );
}

function AppContent() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('menu');
  const [settings, setSettings] = useState<UISettings>(defaultSettings);
  const [gameKey, setGameKey] = useState(0);

  const handleNewGame = useCallback(() => {
    setCurrentScreen('game');
    setGameKey(prev => prev + 1);
  }, []);

  const handleContinue = useCallback(() => {
    const save = loadAutoSave();
    if (save) {
      setCurrentScreen('game');
      setGameKey(prev => prev + 1);
    }
  }, []);

  const handleLoad = useCallback(() => {
    setCurrentScreen('load');
  }, []);

  const handleLoadSlot = useCallback((slot: number) => {
    const save = loadGame(slot);
    if (save) {
      setCurrentScreen('game');
      setGameKey(prev => prev + 1);
    }
  }, []);

  const handleSaveSlot = useCallback((_slot: number) => {
    setCurrentScreen('game');
  }, []);

  const handleSettings = useCallback(() => {
    setCurrentScreen('settings');
  }, []);

  const handleSettingsSave = useCallback((newSettings: UISettings) => {
    setSettings(newSettings);
  }, []);

  const handleEndings = useCallback(() => {
    setCurrentScreen('endings');
  }, []);

  const handleBackToMenu = useCallback(() => {
    setCurrentScreen('menu');
  }, []);

  const handleCloseSaveLoad = useCallback(() => {
    setCurrentScreen('menu');
  }, []);

  const handleCloseSettings = useCallback(() => {
    setCurrentScreen('menu');
  }, []);

  return (
    <GameProvider>
      {currentScreen === 'menu' && (
        <MainMenu
          title={GAME_TITLE}
          subtitle={GAME_SUBTITLE}
          version={GAME_VERSION}
          onNewGame={handleNewGame}
          onContinue={handleContinue}
          onLoad={handleLoad}
          onSettings={handleSettings}
          onEndings={handleEndings}
        />
      )}

      {currentScreen === 'game' && (
        <div key={gameKey}>
          <GameContent onBackToMenu={handleBackToMenu} />
        </div>
      )}

      {(currentScreen === 'save' || currentScreen === 'load') && (
        <SaveLoadScreen
          mode={currentScreen}
          onSave={handleSaveSlot}
          onLoad={handleLoadSlot}
          onClose={handleCloseSaveLoad}
        />
      )}

      {currentScreen === 'settings' && (
        <SettingsPanel
          settings={settings}
          onSave={handleSettingsSave}
          onClose={handleCloseSettings}
        />
      )}

      {currentScreen === 'endings' && (
        <div className="endings-screen">
          <h2>Галерея концовок</h2>
          <p>В этой версии концовки недоступны.</p>
          <button onClick={handleBackToMenu}>Назад</button>
        </div>
      )}
    </GameProvider>
  );
}

export function GameEngine() {
  return (
    <div className="game-engine">
      <AppContent />
    </div>
  );
}

export default GameEngine;
