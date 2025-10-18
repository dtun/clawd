import { GameConfig } from '@/types/game';
import { Dimensions } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

/**
 * Core game configuration constants
 */
export const GAME_CONFIG: GameConfig = {
  // World physics
  gravity: 800, // px/s²
  worldWidth: 3000, // Total world width before recycling
  viewportWidth: SCREEN_WIDTH,

  // Clawd dimensions
  clawdWidth: 32,
  clawdHeight: 32,

  // Movement
  jumpVelocity: -400, // px/s (negative = up) - minimum jump
  maxJumpVelocity: -600, // px/s - maximum jump when held
  jumpChargeRate: 800, // px/s² - how fast jump power increases
  minJumpHoldTime: 0, // seconds - immediate jump
  maxJumpHoldTime: 0.3, // seconds - max hold time for full jump
  runSpeed: 200, // px/s (land)
  swimSpeed: 120, // px/s (ocean)

  // Platform generation
  platformHeight: 20,
  minGap: 100,
  maxGap: 250,
  minPlatformWidth: 80,
  maxPlatformWidth: 200,

  // Difficulty progression
  speedIncreaseInterval: 100, // Every 100 points
  speedIncreaseMultiplier: 1.05, // 5% increase
  maxSpeedMultiplier: 2.0, // Cap at 2x speed

  // Evolution thresholds (score points)
  evolutionThresholds: [0, 100, 500],
};

/**
 * Physics constants
 */
export const PHYSICS = {
  GRAVITY: GAME_CONFIG.gravity,
  JUMP_VELOCITY: GAME_CONFIG.jumpVelocity,
  TERMINAL_VELOCITY: 600, // px/s
  RUN_SPEED: GAME_CONFIG.runSpeed,
  SWIM_SPEED: GAME_CONFIG.swimSpeed,
  GROUND_FRICTION: 0.9,
  AIR_RESISTANCE: 0.99,
  WATER_RESISTANCE: 0.95,
} as const;

/**
 * Viewport and camera settings
 */
export const VIEWPORT = {
  WIDTH: SCREEN_WIDTH,
  HEIGHT: SCREEN_HEIGHT,
  CLAWD_X_POSITION: SCREEN_WIDTH * 0.25, // Clawd stays at 25% from left
} as const;

/**
 * Collision hitbox adjustments
 */
export const COLLISION = {
  CLAWD_HITBOX_REDUCTION: 0.7, // 70% of sprite size for more forgiving collision
  OBSTACLE_HITBOX_REDUCTION: 0.8, // 80% of obstacle size (was 0.9)
  PLATFORM_HITBOX_EXPANSION: 1.1, // Slightly larger for easier landing
} as const;

/**
 * Power-up durations (milliseconds)
 */
export const POWERUP_DURATIONS = {
  linter: 5000, // 5 seconds of invincibility
  prettier: 3000, // 3 seconds of speed boost
  eslint: 4000, // 4 seconds of magnet effect
  git: Infinity, // Checkpoint persists until death
} as const;

/**
 * Scoring system
 */
export const SCORING = {
  DISTANCE_MULTIPLIER: 0.1, // 1 point per 10px traveled
  OBSTACLE_AVOIDED: 10,
  POWERUP_COLLECTED: 5,
  EVOLUTION_BONUS: 50,
} as const;

/**
 * Spawn rates (seconds between spawns)
 */
export const SPAWN_RATES = {
  OBSTACLE_SPAWN_INTERVAL: 3.5, // Spawn obstacle every 3.5 seconds (was 2s)
  POWERUP_SPAWN_INTERVAL: 4, // Spawn power-up every 4 seconds (was 5s)
  BASE_OBSTACLE_RATE: 0.5, // Legacy: 0.5 obstacles per second
  BASE_POWERUP_RATE: 0.1, // Legacy: 0.1 powerups per second
  MAX_OBSTACLE_RATE: 2.0,
  MAX_POWERUP_RATE: 0.3,
} as const;

/**
 * FPS and timing
 */
export const TIMING = {
  TARGET_FPS: 60,
  FRAME_TIME: 1000 / 60, // ~16.67ms
} as const;
