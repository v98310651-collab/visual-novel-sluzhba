import type { Character } from '../../engine/types';

export const characters: Record<string, Character> = {
  commander: {
    id: 'commander',
    name: 'Командир роты',
    nameColor: '#4a9eff',
    defaultExpression: 'serious',
    portraits: {
      neutral: '/assets/characters/commander_neutral.png',
      serious: '/assets/characters/commander_serious.png',
      angry: '/assets/characters/commander_angry.png',
      happy: '/assets/characters/commander_happy.png',
      worried: '/assets/characters/commander_worried.png',
    },
  },
  
  sergeant: {
    id: 'sergeant',
    name: 'Старший сержант',
    nameColor: '#6bcf6b',
    defaultExpression: 'neutral',
    portraits: {
      neutral: '/assets/characters/sergeant_neutral.png',
      serious: '/assets/characters/sergeant_serious.png',
      happy: '/assets/characters/sergeant_happy.png',
      smirk: '/assets/characters/sergeant_smirk.png',
    },
  },
  
  soldier: {
    id: 'soldier',
    name: 'Рядовой',
    nameColor: '#c0c0c0',
    defaultExpression: 'neutral',
    portraits: {
      neutral: '/assets/characters/soldier_neutral.png',
      worried: '/assets/characters/soldier_worried.png',
      scared: '/assets/characters/soldier_scared.png',
      determined: '/assets/characters/soldier_determined.png',
    },
  },
  
  medic: {
    id: 'medic',
    name: 'Санитар',
    nameColor: '#ff9f9f',
    defaultExpression: 'neutral',
    portraits: {
      neutral: '/assets/characters/medic_neutral.png',
      worried: '/assets/characters/medic_worried.png',
      serious: '/assets/characters/medic_serious.png',
    },
  },
};

export function getCharacter(id: string): Character | undefined {
  return characters[id];
}

export function getAllCharacters(): Character[] {
  return Object.values(characters);
}
