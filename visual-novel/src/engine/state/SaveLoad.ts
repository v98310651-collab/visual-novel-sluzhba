import type { GameState, SaveData } from '../types';

const SAVE_PREFIX = 'visual_novel_save_';
const SAVE_VERSION = '1.0.0';
const MAX_SAVE_SLOTS = 10;

export interface SaveSlotInfo {
  slot: number;
  exists: boolean;
  timestamp: number;
  chapter: string;
  scene: string;
  playTime?: number;
}

export function getSaveInfo(slot: number): SaveSlotInfo | null {
  const key = `${SAVE_PREFIX}${slot}`;
  const data = localStorage.getItem(key);
  
  if (!data) {
    return { slot, exists: false, timestamp: 0, chapter: '', scene: '' };
  }
  
  try {
    const save: SaveData = JSON.parse(data);
    return {
      slot,
      exists: true,
      timestamp: save.timestamp,
      chapter: save.metadata?.chapter || '',
      scene: save.state.currentScene,
      playTime: save.metadata?.playTime,
    };
  } catch {
    return { slot, exists: false, timestamp: 0, chapter: '', scene: '' };
  }
}

export function getAllSaveSlots(): SaveSlotInfo[] {
  const slots: SaveSlotInfo[] = [];
  for (let i = 0; i < MAX_SAVE_SLOTS; i++) {
    slots.push(getSaveInfo(i)!);
  }
  return slots;
}

export function saveGame(state: GameState, slot: number, playTime?: number): boolean {
  const key = `${SAVE_PREFIX}${slot}`;
  
  const saveData: SaveData = {
    version: SAVE_VERSION,
    timestamp: Date.now(),
    state: { ...state },
    metadata: {
      playTime: playTime || 0,
      chapter: state.currentChapter,
    },
  };
  
  try {
    localStorage.setItem(key, JSON.stringify(saveData));
    return true;
  } catch (e) {
    console.error('Failed to save game:', e);
    return false;
  }
}

export function loadGame(slot: number): GameState | null {
  const key = `${SAVE_PREFIX}${slot}`;
  const data = localStorage.getItem(key);
  
  if (!data) return null;
  
  try {
    const save: SaveData = JSON.parse(data);
    
    if (save.version !== SAVE_VERSION) {
      console.warn('Save version mismatch, attempting to load anyway');
    }
    
    return save.state;
  } catch (e) {
    console.error('Failed to load game:', e);
    return null;
  }
}

export function deleteSave(slot: number): boolean {
  const key = `${SAVE_PREFIX}${slot}`;
  
  try {
    localStorage.removeItem(key);
    return true;
  } catch (e) {
    console.error('Failed to delete save:', e);
    return false;
  }
}

export function autoSave(state: GameState, playTime?: number): boolean {
  return saveGame({ ...state, isAutoSave: true }, 0, playTime);
}

export function loadAutoSave(): GameState | null {
  return loadGame(0);
}

export function hasAutoSave(): boolean {
  const info = getSaveInfo(0);
  return info?.exists || false;
}

export function clearAllSaves(): void {
  for (let i = 0; i < MAX_SAVE_SLOTS; i++) {
    deleteSave(i);
  }
}

export function formatTimestamp(timestamp: number): string {
  const date = new Date(timestamp);
  return date.toLocaleDateString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatPlayTime(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  
  if (hours > 0) {
    return `${hours}ч ${minutes}м`;
  }
  return `${minutes}м`;
}
