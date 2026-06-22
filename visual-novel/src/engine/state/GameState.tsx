import React, { createContext, useContext, useReducer, useCallback, type ReactNode } from 'react';
import type { 
  GameState, 
  GameAction, 
  GameVariables,
  Effects,
  Choice
} from '../types';

const initialVariables: GameVariables = {
  morale: 50,
  health: 100,
  trust: 50,
};

const initialState: GameState = {
  currentChapter: '',
  currentScene: '',
  variables: { ...initialVariables },
  flags: {},
  choices: {},
  unlockedEndings: [],
  history: [],
};

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'SET_CHAPTER':
      return { ...state, currentChapter: action.payload };
    
    case 'SET_SCENE':
      return { ...state, currentScene: action.payload };
    
    case 'MODIFY_VARIABLE': {
      const { name, value } = action.payload;
      return {
        ...state,
        variables: {
          ...state.variables,
          [name]: (state.variables[name] || 0) + value,
        },
      };
    }
    
    case 'SET_FLAG':
      return {
        ...state,
        flags: { ...state.flags, [action.payload]: true },
      };
    
    case 'REMOVE_FLAG':
      const newFlags = { ...state.flags };
      delete newFlags[action.payload];
      return { ...state, flags: newFlags };
    
    case 'RECORD_CHOICE':
      return {
        ...state,
        choices: {
          ...state.choices,
          [action.payload.sceneId]: action.payload.choiceId,
        },
      };
    
    case 'UNLOCK_ENDING':
      if (state.unlockedEndings.includes(action.payload)) {
        return state;
      }
      return {
        ...state,
        unlockedEndings: [...state.unlockedEndings, action.payload],
      };
    
    case 'ADD_TO_HISTORY':
      return {
        ...state,
        history: [...state.history, action.payload],
      };
    
    case 'LOAD_SAVE':
      return action.payload;
    
    case 'RESET_STATE':
      return {
        ...initialState,
        ...action.payload,
      };
    
    default:
      return state;
  }
}

interface GameContextType {
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
  applyEffects: (effects: Effects) => void;
  makeChoice: (sceneId: string, choice: Choice) => void;
  resetGame: () => void;
  setChapter: (chapterId: string) => void;
  setScene: (sceneId: string) => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

interface GameProviderProps {
  children: ReactNode;
  initialStateOverride?: GameState;
}

export function GameProvider({ children, initialStateOverride }: GameProviderProps) {
  const [state, dispatch] = useReducer(gameReducer, initialStateOverride || initialState);

  const applyEffects = useCallback((effects: Effects) => {
    if (effects.variables) {
      Object.entries(effects.variables).forEach(([name, value]) => {
        dispatch({ type: 'MODIFY_VARIABLE', payload: { name, value } });
      });
    }
    
    if (effects.flags) {
      effects.flags.forEach(flag => {
        dispatch({ type: 'SET_FLAG', payload: flag });
      });
    }
    
    if (effects.removeFlags) {
      effects.removeFlags.forEach(flag => {
        dispatch({ type: 'REMOVE_FLAG', payload: flag });
      });
    }
  }, []);

  const makeChoice = useCallback((sceneId: string, choice: Choice) => {
    dispatch({ type: 'RECORD_CHOICE', payload: { sceneId, choiceId: choice.id } });
    if (choice.effects) {
      applyEffects(choice.effects);
    }
  }, [applyEffects]);

  const resetGame = useCallback(() => {
    dispatch({ type: 'RESET_STATE' });
  }, []);

  const setChapter = useCallback((chapterId: string) => {
    dispatch({ type: 'SET_CHAPTER', payload: chapterId });
  }, []);

  const setScene = useCallback((sceneId: string) => {
    dispatch({ type: 'SET_SCENE', payload: sceneId });
    dispatch({ type: 'ADD_TO_HISTORY', payload: sceneId });
  }, []);

  const value: GameContextType = {
    state,
    dispatch,
    applyEffects,
    makeChoice,
    resetGame,
    setChapter,
    setScene,
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame() {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
}

export function useGameState() {
  const { state } = useGame();
  return state;
}

export function useGameActions() {
  const { applyEffects, makeChoice, resetGame, setChapter, setScene, dispatch } = useGame();
  return { applyEffects, makeChoice, resetGame, setChapter, setScene, dispatch };
}
