import { useState, useCallback } from 'react';
import { Vector2D, ClawdState, Platform, AnimationState, EvolutionStage } from '@/types/game';
import { PHYSICS, GAME_CONFIG, VIEWPORT } from '@/constants/game-config';
import { applyGravity, updatePosition, isOnGround, resolvePlatformCollision } from '@/utils/physics';

/**
 * Physics hook for Clawd character
 */
export function usePhysics() {
  const [clawdState, setClawdState] = useState<ClawdState>({
    position: { x: 100, y: 300 },
    velocity: { x: PHYSICS.RUN_SPEED, y: 0 },
    isJumping: false,
    isSwimming: false,
    evolutionStage: 'pristine' as EvolutionStage,
    currentAnimation: 'idle' as AnimationState,
  });

  /**
   * Update Clawd's physics for one frame
   */
  const updatePhysics = useCallback((deltaTime: number, platforms: Platform[]) => {
    setClawdState((current) => {
      let { position, velocity, isJumping, isSwimming } = current;

      // Apply gravity if in air
      if (!isSwimming) {
        velocity = applyGravity(velocity, PHYSICS.GRAVITY, deltaTime, PHYSICS.TERMINAL_VELOCITY);
      } else {
        // In water - different physics
        velocity = applyGravity(velocity, PHYSICS.GRAVITY * 0.3, deltaTime, PHYSICS.TERMINAL_VELOCITY * 0.5);
      }

      // Update position
      position = updatePosition(position, velocity, deltaTime);

      // Check ground collision
      const clawdBox = {
        x: position.x,
        y: position.y,
        width: GAME_CONFIG.clawdWidth,
        height: GAME_CONFIG.clawdHeight,
      };

      const platformBoxes = platforms.map((p) => ({
        x: p.position.x,
        y: p.position.y,
        width: p.width,
        height: p.height,
      }));

      const onGround = isOnGround(clawdBox, platformBoxes);

      if (onGround && velocity.y >= 0) {
        // Land on platform
        isJumping = false;
        velocity = { ...velocity, y: 0 };

        // Snap to platform surface
        for (const platform of platforms) {
          const platformBox = {
            x: platform.position.x,
            y: platform.position.y,
            width: platform.width,
            height: platform.height,
          };

          if (
            position.x + GAME_CONFIG.clawdWidth > platformBox.x &&
            position.x < platformBox.x + platformBox.width &&
            position.y + GAME_CONFIG.clawdHeight >= platformBox.y &&
            position.y + GAME_CONFIG.clawdHeight <= platformBox.y + 10
          ) {
            position = resolvePlatformCollision(position, clawdBox, platformBox);

            // Check if swimming
            isSwimming = platform.type === 'ocean';

            if (isSwimming) {
              velocity = { x: PHYSICS.SWIM_SPEED, y: velocity.y };
            } else {
              velocity = { x: PHYSICS.RUN_SPEED, y: velocity.y };
            }
            break;
          }
        }
      } else {
        isSwimming = false;
      }

      // Determine animation state
      let currentAnimation: AnimationState = 'idle';
      if (isSwimming) {
        currentAnimation = 'swim';
      } else if (velocity.y < -50) {
        currentAnimation = 'jump';
      } else if (velocity.y > 50) {
        currentAnimation = 'fall';
      } else if (onGround) {
        currentAnimation = 'run';
      }

      return {
        ...current,
        position,
        velocity,
        isJumping,
        isSwimming,
        currentAnimation,
      };
    });
  }, []);

  /**
   * Make Clawd jump
   */
  const jump = useCallback(() => {
    setClawdState((current) => {
      // Can only jump if on ground (not already jumping)
      if (current.isJumping || current.velocity.y !== 0) {
        return current;
      }

      return {
        ...current,
        velocity: { ...current.velocity, y: PHYSICS.JUMP_VELOCITY },
        isJumping: true,
        currentAnimation: 'jump',
      };
    });
  }, []);

  /**
   * Update evolution stage based on score
   */
  const updateEvolution = useCallback((score: number) => {
    setClawdState((current) => {
      let evolutionStage: EvolutionStage = 'pristine';

      if (score >= GAME_CONFIG.evolutionThresholds[2]) {
        evolutionStage = 'battleHardened';
      } else if (score >= GAME_CONFIG.evolutionThresholds[1]) {
        evolutionStage = 'corrupted';
      }

      if (evolutionStage !== current.evolutionStage) {
        // Evolution changed!
        return { ...current, evolutionStage };
      }

      return current;
    });
  }, []);

  /**
   * Reset physics state
   */
  const reset = useCallback(() => {
    setClawdState({
      position: { x: 100, y: 300 },
      velocity: { x: PHYSICS.RUN_SPEED, y: 0 },
      isJumping: false,
      isSwimming: false,
      evolutionStage: 'pristine',
      currentAnimation: 'idle',
    });
  }, []);

  return {
    clawdState,
    updatePhysics,
    jump,
    updateEvolution,
    reset,
  };
}
