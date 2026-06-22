// Character types
export type CharacterExpression = 
  | 'neutral' 
  | 'happy' 
  | 'sad' 
  | 'angry' 
  | 'serious' 
  | 'worried' 
  | 'smirk' 
  | 'scared'
  | 'determined'
  | 'relaxed';

export interface Character {
  id: string;
  name: string;
  nameColor?: string;
  defaultExpression?: CharacterExpression;
  portraits: Partial<Record<CharacterExpression, string>>;
}

// Scene types
export type ConditionOperator = 'eq' | 'neq' | 'gt' | 'gte' | 'lt' | 'lte' | 'has' | 'notHas';

export interface Condition {
  variable: string;
  operator: ConditionOperator;
  value: string | number | boolean | string[];
}

export interface Effects {
  variables?: Record<string, number>;
  flags?: string[];
  removeFlags?: string[];
}

export interface Choice {
  id: string;
  text: string;
  effects?: Effects;
  nextScene: string;
  condition?: Condition;
  disabledText?: string;
}

export interface Scene {
  id: string;
  background: string;
  character?: string;
  expression?: CharacterExpression;
  text: string;
  speaker?: string;
  choices?: Choice[];
  nextScene?: string;
  transition?: 'fade' | 'slide' | 'none';
  transitionDuration?: number;
  audio?: {
    background?: string;
    sfx?: string;
  };
  effects?: Effects;
  isEnding?: boolean;
  endingId?: string;
}

// Chapter types
export interface Chapter {
  id: string;
  title: string;
  description?: string;
  startScene: string;
  scenes: Record<string, Scene>;
}

// Game state types
export interface GameVariables {
  morale: number;
  health: number;
  trust: number;
  [key: string]: number;
}

export interface GameFlags {
  [key: string]: boolean;
}

export interface GameChoices {
  [sceneId: string]: string;
}

export interface GameState {
  currentChapter: string;
  currentScene: string;
  variables: GameVariables;
  flags: GameFlags;
  choices: GameChoices;
  unlockedEndings: string[];
  history: string[];
  isAutoSave?: boolean;
}

export interface SaveData {
  version: string;
  timestamp: number;
  state: GameState;
  metadata?: {
    playTime: number;
    chapter: string;
  };
}

// Action types
export type GameAction =
  | { type: 'SET_CHAPTER'; payload: string }
  | { type: 'SET_SCENE'; payload: string }
  | { type: 'MODIFY_VARIABLE'; payload: { name: string; value: number } }
  | { type: 'SET_FLAG'; payload: string }
  | { type: 'REMOVE_FLAG'; payload: string }
  | { type: 'RECORD_CHOICE'; payload: { sceneId: string; choiceId: string } }
  | { type: 'UNLOCK_ENDING'; payload: string }
  | { type: 'ADD_TO_HISTORY'; payload: string }
  | { type: 'LOAD_SAVE'; payload: GameState }
  | { type: 'RESET_STATE'; payload?: Partial<GameState> };

// Condition evaluation
export type ConditionEvaluator = (condition: Condition, state: GameState) => boolean;

// UI types
export type Screen = 'menu' | 'game' | 'save' | 'load' | 'settings' | 'endings' | 'history';

export interface UISettings {
  textSpeed: 'slow' | 'normal' | 'fast' | 'instant';
  autoPlayDelay: number;
  masterVolume: number;
  musicVolume: number;
  sfxVolume: number;
}
