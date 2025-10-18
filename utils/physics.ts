import { Vector2D, AABB, CollisionResult } from '@/types/game';

/**
 * Physics utility functions for Clawd game
 */

/**
 * Apply gravity to velocity
 */
export function applyGravity(
  velocity: Vector2D,
  gravity: number,
  deltaTime: number,
  terminalVelocity: number
): Vector2D {
  const newVelocityY = velocity.y + gravity * deltaTime;
  return {
    x: velocity.x,
    y: Math.min(newVelocityY, terminalVelocity),
  };
}

/**
 * Update position based on velocity
 */
export function updatePosition(
  position: Vector2D,
  velocity: Vector2D,
  deltaTime: number
): Vector2D {
  return {
    x: position.x + velocity.x * deltaTime,
    y: position.y + velocity.y * deltaTime,
  };
}

/**
 * Apply friction/resistance to velocity
 */
export function applyResistance(
  velocity: Vector2D,
  resistance: number
): Vector2D {
  return {
    x: velocity.x * resistance,
    y: velocity.y * resistance,
  };
}

/**
 * Check AABB collision between two boxes
 */
export function checkAABBCollision(a: AABB, b: AABB): boolean {
  return (
    a.x < b.x + b.width &&
    a.x + a.width > b.x &&
    a.y < b.y + b.height &&
    a.y + a.height > b.y
  );
}

/**
 * Get collision normal (direction of collision)
 */
export function getCollisionNormal(a: AABB, b: AABB): Vector2D | null {
  if (!checkAABBCollision(a, b)) {
    return null;
  }

  // Calculate overlap on each axis
  const overlapX = Math.min(a.x + a.width - b.x, b.x + b.width - a.x);
  const overlapY = Math.min(a.y + a.height - b.y, b.y + b.height - a.y);

  // Return normal based on smallest overlap
  if (overlapX < overlapY) {
    // Horizontal collision
    return a.x < b.x ? { x: -1, y: 0 } : { x: 1, y: 0 };
  } else {
    // Vertical collision
    return a.y < b.y ? { x: 0, y: -1 } : { x: 0, y: 1 };
  }
}

/**
 * Check if entity is on ground (standing on platform)
 */
export function isOnGround(
  entity: AABB,
  platforms: AABB[],
  tolerance: number = 2
): boolean {
  const feetBox: AABB = {
    x: entity.x,
    y: entity.y + entity.height,
    width: entity.width,
    height: tolerance,
  };

  return platforms.some((platform) => checkAABBCollision(feetBox, platform));
}

/**
 * Clamp value between min and max
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

/**
 * Linear interpolation
 */
export function lerp(start: number, end: number, t: number): number {
  return start + (end - start) * t;
}

/**
 * Calculate distance between two points
 */
export function distance(a: Vector2D, b: Vector2D): number {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  return Math.sqrt(dx * dx + dy * dy);
}

/**
 * Normalize vector
 */
export function normalize(v: Vector2D): Vector2D {
  const length = Math.sqrt(v.x * v.x + v.y * v.y);
  if (length === 0) return { x: 0, y: 0 };
  return {
    x: v.x / length,
    y: v.y / length,
  };
}

/**
 * Resolve platform collision (keep entity on top)
 */
export function resolvePlatformCollision(
  entityPos: Vector2D,
  entityBox: AABB,
  platform: AABB
): Vector2D {
  // Place entity on top of platform
  return {
    x: entityPos.x,
    y: platform.y - entityBox.height,
  };
}
