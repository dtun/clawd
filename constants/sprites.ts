import { AnimationState, EvolutionStage } from '@/types/game';

/**
 * Sprite definitions for all game entities
 */

export const SPRITES = {
  CLAWD: {
    pristine: {
      idle: 'pristine-idle',
      run: 'pristine-run',
      jump: 'pristine-jump',
      fall: 'pristine-fall',
      swim: 'pristine-swim',
    },
    corrupted: {
      idle: 'corrupted-idle',
      run: 'corrupted-run',
      jump: 'corrupted-jump',
      fall: 'corrupted-fall',
      swim: 'corrupted-swim',
    },
    battleHardened: {
      idle: 'hardened-idle',
      run: 'hardened-run',
      jump: 'hardened-jump',
      fall: 'hardened-fall',
      swim: 'hardened-swim',
    },
  },
  OBSTACLES: {
    semicolon: 'semicolon',
    bracket: 'bracket',
    undefined: 'undefined-block',
    formatChaos: 'format-chaos',
  },
  POWERUPS: {
    linter: 'linter-shield',
    prettier: 'prettier-boost',
    eslint: 'eslint-fix',
    git: 'git-commit',
  },
} as const;

/**
 * Get sprite key based on evolution stage and animation state
 */
export function getClawdSprite(
  evolutionStage: EvolutionStage,
  animationState: AnimationState
): string {
  return SPRITES.CLAWD[evolutionStage][animationState];
}

/**
 * Pixel art color palettes for each evolution stage
 */
export const COLOR_PALETTES = {
  pristine: {
    primary: '#FF6B35', // Bright orange
    secondary: '#FF8C42', // Light orange
    accent: '#FFFFFF', // White highlights
    shadow: '#D84315', // Dark orange
    outline: '#000000', // Black outline
  },
  corrupted: {
    primary: '#7CB342', // Corrupted green
    secondary: '#9CCC65', // Light green
    accent: '#00FF00', // Glitch green
    shadow: '#558B2F', // Dark green
    outline: '#000000', // Black outline
  },
  battleHardened: {
    primary: '#455A64', // Steel gray
    secondary: '#607D8B', // Light gray
    accent: '#FF5722', // Battle red
    shadow: '#263238', // Dark gray
    outline: '#000000', // Black outline
  },
} as const;

/**
 * Sprite animation frame counts
 */
export const ANIMATION_FRAMES = {
  idle: 2, // Breathing animation
  run: 4, // Running cycle
  jump: 1, // Static jump pose
  fall: 1, // Static fall pose
  swim: 3, // Swimming cycle
} as const;

/**
 * Animation frame durations (ms)
 */
export const ANIMATION_SPEEDS = {
  idle: 500, // Slow breathing
  run: 100, // Fast running
  jump: 0, // No animation
  fall: 0, // No animation
  swim: 200, // Medium swimming
} as const;
