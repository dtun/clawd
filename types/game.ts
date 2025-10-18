/**
 * Core game type definitions for Clawd
 */

export type GameState = 'menu' | 'playing' | 'paused' | 'gameOver';

export type EvolutionStage = 'pristine' | 'corrupted' | 'battleHardened';

export type Environment = 'land' | 'ocean';

export interface Vector2D {
  x: number;
  y: number;
}

export interface ClawdState {
  position: Vector2D;
  velocity: Vector2D;
  isJumping: boolean;
  isSwimming: boolean;
  evolutionStage: EvolutionStage;
  currentAnimation: AnimationState;
}

export type AnimationState = 'idle' | 'run' | 'jump' | 'fall' | 'swim';

export interface Platform {
  id: string;
  position: Vector2D;
  width: number;
  height: number;
  type: Environment;
}

export interface Obstacle {
  id: string;
  position: Vector2D;
  width: number;
  height: number;
  type: ObstacleType;
  velocity?: Vector2D;
}

export type ObstacleType = 'semicolon' | 'bracket' | 'undefined' | 'formatChaos';

export interface PowerUp {
  id: string;
  position: Vector2D;
  type: PowerUpType;
  collected: boolean;
}

export type PowerUpType = 'linter' | 'prettier' | 'eslint' | 'git';

export interface ActivePowerUp {
  type: PowerUpType;
  remainingTime: number; // milliseconds
}

export interface AABB {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface CollisionResult {
  collided: boolean;
  normal?: Vector2D; // Collision normal for physics response
}

export interface GameConfig {
  gravity: number;
  worldWidth: number;
  viewportWidth: number;
  clawdWidth: number;
  clawdHeight: number;
  jumpVelocity: number;
  maxJumpVelocity: number;
  jumpChargeRate: number;
  minJumpHoldTime: number;
  maxJumpHoldTime: number;
  runSpeed: number;
  swimSpeed: number;
  platformHeight: number;
  minGap: number;
  maxGap: number;
  minPlatformWidth: number;
  maxPlatformWidth: number;
  speedIncreaseInterval: number;
  speedIncreaseMultiplier: number;
  maxSpeedMultiplier: number;
  evolutionThresholds: number[];
}

export interface GameStats {
  score: number;
  highScore: number;
  distanceTraveled: number;
  obstaclesAvoided: number;
  powerUpsCollected: number;
  currentEvolutionStage: EvolutionStage;
  speedMultiplier: number;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  unlocked: boolean;
  condition: (stats: GameStats) => boolean;
}
