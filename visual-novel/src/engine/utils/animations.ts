export type TransitionType = 'fade' | 'slideLeft' | 'slideRight' | 'slideUp' | 'slideDown' | 'zoom' | 'none';
export type EasingType = 'easeIn' | 'easeOut' | 'easeInOut' | 'linear';

export interface AnimationConfig {
  duration: number;
  easing: EasingType;
  delay?: number;
}

export const EASING_FUNCTIONS: Record<EasingType, string> = {
  easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
  easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
  easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
  linear: 'linear',
};

export const DEFAULT_ANIMATION: AnimationConfig = {
  duration: 400,
  easing: 'easeOut',
};

export function getTransitionStyle(
  type: TransitionType,
  config: AnimationConfig = DEFAULT_ANIMATION
): React.CSSProperties {
  const { duration, easing, delay = 0 } = config;
  const easingFn = EASING_FUNCTIONS[easing];

  const base: React.CSSProperties = {
    transitionDuration: `${duration}ms`,
    transitionTimingFunction: easingFn,
    transitionDelay: delay ? `${delay}ms` : undefined,
  };

  switch (type) {
    case 'fade':
      return { ...base, transitionProperty: 'opacity' };
    
    case 'slideLeft':
      return { ...base, transitionProperty: 'transform, opacity' };
    
    case 'slideRight':
      return { ...base, transitionProperty: 'transform, opacity' };
    
    case 'slideUp':
      return { ...base, transitionProperty: 'transform, opacity' };
    
    case 'slideDown':
      return { ...base, transitionProperty: 'transform, opacity' };
    
    case 'zoom':
      return { ...base, transitionProperty: 'transform, opacity' };
    
    case 'none':
    default:
      return {};
  }
}

export function getEnterClass(type: TransitionType): string {
  return `enter-${type}`;
}

export function getExitClass(type: TransitionType): string {
  return `exit-${type}`;
}

export async function wait(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export class AnimationController {
  private currentAnimation: number | null = null;
  private isCancelled = false;

  async play(animations: (() => Promise<void>)[]): Promise<void> {
    this.isCancelled = false;
    
    for (const animation of animations) {
      if (this.isCancelled) break;
      await animation();
    }
  }

  cancel(): void {
    this.isCancelled = true;
    if (this.currentAnimation) {
      cancelAnimationFrame(this.currentAnimation);
      this.currentAnimation = null;
    }
  }

  then(callback: () => void): void {
    callback();
  }
}

export function easeInOut(t: number): number {
  return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
}

export function easeIn(t: number): number {
  return t * t;
}

export function easeOut(t: number): number {
  return t * (2 - t);
}

export function animate(
  from: number,
  to: number,
  duration: number,
  easingFn: (t: number) => number,
  onUpdate: (value: number) => void
): () => void {
  const startTime = performance.now();
  let animationId: number;
  let cancelled = false;

  const animateFrame = (currentTime: number) => {
    if (cancelled) return;

    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const easedProgress = easingFn(progress);
    const currentValue = from + (to - from) * easedProgress;

    onUpdate(currentValue);

    if (progress < 1) {
      animationId = requestAnimationFrame(animateFrame);
    }
  };

  animationId = requestAnimationFrame(animateFrame);

  return () => {
    cancelled = true;
    cancelAnimationFrame(animationId);
  };
}
