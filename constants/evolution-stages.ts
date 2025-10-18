import { EvolutionStage } from '@/types/game';

/**
 * Evolution stage definitions for Clawd
 */
export const EVOLUTION_STAGES = {
  pristine: {
    name: 'Pristine Crab',
    description: 'A perfectly rendered pixel crab with smooth edges and perfect symmetry',
    scoreThreshold: 0,
    speedMultiplier: 1.0,
  },
  corrupted: {
    name: 'Corrupted Crab',
    description: 'Bits of corrupted code stick like digital barnacles',
    scoreThreshold: 100,
    speedMultiplier: 1.1,
  },
  battleHardened: {
    name: 'Battle-Hardened Crab',
    description: 'Scarred by a thousand merge conflicts, ready for anything',
    scoreThreshold: 500,
    speedMultiplier: 1.2,
  },
} as const;

/**
 * Get evolution stage based on score
 */
export function getEvolutionStage(score: number): EvolutionStage {
  if (score >= EVOLUTION_STAGES.battleHardened.scoreThreshold) {
    return 'battleHardened';
  } else if (score >= EVOLUTION_STAGES.corrupted.scoreThreshold) {
    return 'corrupted';
  }
  return 'pristine';
}

/**
 * Get evolution progress percentage (0-100)
 */
export function getEvolutionProgress(score: number, currentStage: EvolutionStage): number {
  if (currentStage === 'battleHardened') {
    return 100; // Maxed out
  }

  const nextThreshold = currentStage === 'pristine'
    ? EVOLUTION_STAGES.corrupted.scoreThreshold
    : EVOLUTION_STAGES.battleHardened.scoreThreshold;

  const currentThreshold = currentStage === 'pristine'
    ? 0
    : EVOLUTION_STAGES.corrupted.scoreThreshold;

  const progress = ((score - currentThreshold) / (nextThreshold - currentThreshold)) * 100;
  return Math.min(100, Math.max(0, progress));
}
