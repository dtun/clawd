import { useEffect, useRef, useCallback } from 'react';
import { useSharedValue, useFrameCallback, runOnJS } from 'react-native-reanimated';
import { TIMING } from '@/constants/game-config';

/**
 * Core game loop hook - runs at 60fps using reanimated
 */
export function useGameLoop(
  onUpdate: (deltaTime: number) => void,
  isActive: boolean = true
) {
  const lastFrameTime = useSharedValue(0);
  const isPaused = useSharedValue(!isActive);

  // Update pause state when isActive changes
  useEffect(() => {
    isPaused.value = !isActive;
  }, [isActive, isPaused]);

  // Frame callback runs on every frame
  useFrameCallback((frameInfo) => {
    'worklet';

    if (isPaused.value) {
      lastFrameTime.value = frameInfo.timestamp;
      return;
    }

    // Calculate delta time in seconds
    const currentTime = frameInfo.timestamp;
    const deltaTime = lastFrameTime.value === 0
      ? TIMING.FRAME_TIME / 1000
      : (currentTime - lastFrameTime.value) / 1000;

    lastFrameTime.value = currentTime;

    // Cap delta time to prevent huge jumps (e.g., when app is backgrounded)
    const cappedDeltaTime = Math.min(deltaTime, 0.1);

    // Call update function on JS thread
    runOnJS(onUpdate)(cappedDeltaTime);
  });
}

/**
 * Simple game loop hook for non-reanimated use cases
 */
export function useSimpleGameLoop(
  onUpdate: (deltaTime: number) => void,
  isActive: boolean = true
) {
  const lastFrameTimeRef = useRef<number>(0);
  const rafIdRef = useRef<number | null>(null);

  const gameLoop = useCallback((timestamp: number) => {
    const deltaTime = lastFrameTimeRef.current === 0
      ? TIMING.FRAME_TIME / 1000
      : (timestamp - lastFrameTimeRef.current) / 1000;

    lastFrameTimeRef.current = timestamp;

    // Cap delta time
    const cappedDeltaTime = Math.min(deltaTime, 0.1);

    onUpdate(cappedDeltaTime);

    // Continue loop
    rafIdRef.current = requestAnimationFrame(gameLoop);
  }, [onUpdate]);

  useEffect(() => {
    if (isActive) {
      lastFrameTimeRef.current = 0;
      rafIdRef.current = requestAnimationFrame(gameLoop);
    } else {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
    }

    return () => {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, [isActive, gameLoop]);
}

/**
 * FPS counter hook for debugging
 */
export function useFPSCounter() {
  const frameCount = useRef(0);
  const lastFPSUpdate = useRef(0);
  const fps = useSharedValue(60);

  const updateFPS = useCallback((currentTime: number) => {
    frameCount.current++;

    if (currentTime - lastFPSUpdate.current >= 1000) {
      fps.value = frameCount.current;
      frameCount.current = 0;
      lastFPSUpdate.current = currentTime;
    }
  }, [fps]);

  return { fps, updateFPS };
}
