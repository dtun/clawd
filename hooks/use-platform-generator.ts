import { useState, useCallback } from 'react';
import { Platform, Environment } from '@/types/game';
import { GAME_CONFIG } from '@/constants/game-config';
import { random } from '@/utils/random';

/**
 * Platform generation hook - creates infinite scrolling platforms
 */
export function usePlatformGenerator() {
  const [platforms, setPlatforms] = useState<Platform[]>(() => {
    return generateInitialPlatforms();
  });

  const [nextPlatformId, setNextPlatformId] = useState(10);
  const [lastPlatformX, setLastPlatformX] = useState(0);

  /**
   * Update platforms based on camera position
   * Remove off-screen platforms and generate new ones ahead
   */
  const updatePlatforms = useCallback((cameraX: number) => {
    const viewportWidth = GAME_CONFIG.viewportWidth;

    setPlatforms((current) => {
      // Remove platforms that are far off-screen (left side)
      const visible = current.filter(
        (p) => p.position.x + p.width > cameraX - 200
      );

      // Check if we need to generate more platforms ahead
      const rightmostPlatform = visible.reduce(
        (max, p) => Math.max(max, p.position.x + p.width),
        0
      );

      const generateAheadDistance = cameraX + viewportWidth * 2;

      if (rightmostPlatform < generateAheadDistance) {
        // Generate new platforms
        const newPlatforms = generatePlatforms(
          rightmostPlatform,
          generateAheadDistance,
          nextPlatformId
        );

        setNextPlatformId((id) => id + newPlatforms.length);
        setLastPlatformX(
          newPlatforms[newPlatforms.length - 1]?.position.x || rightmostPlatform
        );

        return [...visible, ...newPlatforms];
      }

      return visible;
    });
  }, [nextPlatformId]);

  const reset = useCallback(() => {
    setPlatforms(generateInitialPlatforms());
    setNextPlatformId(10);
    setLastPlatformX(0);
  }, []);

  return {
    platforms,
    updatePlatforms,
    reset,
  };
}

/**
 * Generate initial platforms for game start
 */
function generateInitialPlatforms(): Platform[] {
  const platforms: Platform[] = [];
  const viewportWidth = GAME_CONFIG.viewportWidth;
  const viewportHeight = GAME_CONFIG.viewportWidth; // Use same for height

  // Starting ground platform
  platforms.push({
    id: '0',
    position: { x: 0, y: viewportHeight - 100 },
    width: 300,
    height: GAME_CONFIG.platformHeight,
    type: 'land',
  });

  // Generate more platforms ahead
  let currentX = 300;
  let id = 1;

  while (currentX < viewportWidth * 2) {
    const gap = random.nextInt(GAME_CONFIG.minGap, GAME_CONFIG.maxGap);
    const width = random.nextInt(
      GAME_CONFIG.minPlatformWidth,
      GAME_CONFIG.maxPlatformWidth
    );
    const y = random.nextInt(viewportHeight - 200, viewportHeight - 50);

    // Determine if ocean or land (70% land, 30% ocean)
    const type: Environment = random.nextBool(0.7) ? 'land' : 'ocean';

    platforms.push({
      id: String(id++),
      position: { x: currentX + gap, y },
      width,
      height: GAME_CONFIG.platformHeight,
      type,
    });

    currentX += gap + width;
  }

  return platforms;
}

/**
 * Generate platforms between startX and endX
 */
function generatePlatforms(
  startX: number,
  endX: number,
  startId: number
): Platform[] {
  const platforms: Platform[] = [];
  const viewportHeight = GAME_CONFIG.viewportWidth;

  let currentX = startX;
  let id = startId;

  while (currentX < endX) {
    const gap = random.nextInt(GAME_CONFIG.minGap, GAME_CONFIG.maxGap);
    const width = random.nextInt(
      GAME_CONFIG.minPlatformWidth,
      GAME_CONFIG.maxPlatformWidth
    );
    const y = random.nextInt(viewportHeight - 200, viewportHeight - 50);

    const type: Environment = random.nextBool(0.7) ? 'land' : 'ocean';

    platforms.push({
      id: String(id++),
      position: { x: currentX + gap, y },
      width,
      height: GAME_CONFIG.platformHeight,
      type,
    });

    currentX += gap + width;
  }

  return platforms;
}
