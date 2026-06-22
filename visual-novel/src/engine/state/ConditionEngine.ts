import type { Condition, GameState, ConditionOperator } from '../types';

function evaluateOperator(
  operator: ConditionOperator,
  leftValue: string | number | boolean | string[] | undefined,
  rightValue: string | number | boolean | string[]
): boolean {
  switch (operator) {
    case 'eq':
      return leftValue === rightValue;
    
    case 'neq':
      return leftValue !== rightValue;
    
    case 'gt':
      return typeof leftValue === 'number' && typeof rightValue === 'number' 
        ? leftValue > rightValue 
        : false;
    
    case 'gte':
      return typeof leftValue === 'number' && typeof rightValue === 'number' 
        ? leftValue >= rightValue 
        : false;
    
    case 'lt':
      return typeof leftValue === 'number' && typeof rightValue === 'number' 
        ? leftValue < rightValue 
        : false;
    
    case 'lte':
      return typeof leftValue === 'number' && typeof rightValue === 'number' 
        ? leftValue <= rightValue 
        : false;
    
    case 'has':
      if (Array.isArray(leftValue) && typeof rightValue === 'string') {
        return leftValue.includes(rightValue);
      }
      if (typeof leftValue === 'string' && typeof rightValue === 'string') {
        return leftValue.includes(rightValue);
      }
      if (Array.isArray(leftValue) && Array.isArray(rightValue)) {
        return rightValue.every(item => leftValue.includes(item));
      }
      return false;
    
    case 'notHas':
      if (Array.isArray(leftValue) && typeof rightValue === 'string') {
        return !leftValue.includes(rightValue);
      }
      if (typeof leftValue === 'string' && typeof rightValue === 'string') {
        return !leftValue.includes(rightValue);
      }
      if (Array.isArray(leftValue) && Array.isArray(rightValue)) {
        return !rightValue.every(item => leftValue.includes(item));
      }
      return true;
    
    default:
      return false;
  }
}

export function evaluateCondition(condition: Condition, state: GameState): boolean {
  let leftValue: string | number | boolean | string[] | undefined;

  if (condition.variable in state.variables) {
    leftValue = state.variables[condition.variable];
  } else if (condition.variable in state.flags) {
    leftValue = state.flags[condition.variable];
  } else if (condition.variable === 'choices' || condition.variable.startsWith('choice_')) {
    const choiceKey = condition.variable.replace('choices.', '');
    leftValue = state.choices[choiceKey];
  } else if (condition.variable === 'unlockedEndings') {
    leftValue = state.unlockedEndings;
  } else if (condition.variable === 'history') {
    leftValue = state.history;
  } else {
    return false;
  }

  return evaluateOperator(condition.operator, leftValue, condition.value);
}

export function evaluateConditions(conditions: Condition[], logic: 'and' | 'or' = 'and'): boolean {
  if (conditions.length === 0) return true;
  
  if (logic === 'and') {
    return conditions.every(condition => {
      if (typeof condition === 'function') {
        return condition as unknown as boolean;
      }
      return evaluateCondition(condition as Condition, {} as GameState);
    }) as boolean;
  } else {
    return conditions.some(condition => {
      if (typeof condition === 'function') {
        return condition as unknown as boolean;
      }
      return evaluateCondition(condition as Condition, {} as GameState);
    }) as boolean;
  }
}

export function getConditionDescription(condition: Condition): string {
  const operatorMap: Record<ConditionOperator, string> = {
    eq: 'равно',
    neq: 'не равно',
    gt: 'больше',
    gte: 'больше или равно',
    lt: 'меньше',
    lte: 'меньше или равно',
    has: 'содержит',
    notHas: 'не содержит',
  };

  const opText = operatorMap[condition.operator] || condition.operator;
  
  let valueText: string;
  if (Array.isArray(condition.value)) {
    valueText = condition.value.join(', ');
  } else if (typeof condition.value === 'boolean') {
    valueText = condition.value ? 'да' : 'нет';
  } else {
    valueText = String(condition.value);
  }

  return `${condition.variable} ${opText} ${valueText}`;
}
