import React, { useState, useCallback, useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  Pressable,
  Text,
  Dimensions,
  StatusBar,
} from 'react-native';
import { Clawd } from '@/components/game/Clawd';
import { Platform as PlatformComponent } from '@/components/game/Platform';
import { Background } from '@/components/game/Background';
import { Obstacle as ObstacleComponent } from '@/components/game/Obstacle';
import { GAME_CONFIG, SCORING, VIEWPORT, PHYSICS } from '@/constants/game-config';
import { GameState, Platform, Obstacle, Vector2D, AnimationState, EvolutionStage, ObstacleType } from '@/types/game';
import { random } from '@/utils/random';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export default function GameScreen() {
  const [gameState, setGameState] = useState<GameState>('playing');
  const [score, setScore] = useState(0);
  const [cameraX, setCameraX] = useState(0);

  // Clawd state - start on the ground
  const startY = SCREEN_HEIGHT - 100 - GAME_CONFIG.clawdHeight;
  const [clawdPosition, setClawdPosition] = useState<Vector2D>({ x: 100, y: startY });
  const [clawdVelocity, setClawdVelocity] = useState<Vector2D>({ x: PHYSICS.RUN_SPEED, y: 0 });
  const [evolutionStage, setEvolutionStage] = useState<EvolutionStage>('pristine');
  const [animationState, setAnimationState] = useState<AnimationState>('run');
  const [isOnGround, setIsOnGround] = useState(true);

  // Platforms
  const [platforms, setPlatforms] = useState<Platform[]>(() => generateInitialPlatforms());

  // Obstacles
  const [obstacles, setObstacles] = useState<Obstacle[]>([]);

  const rafRef = useRef<number>();
  const lastTimeRef = useRef<number>(0);
  const obstacleSpawnTimer = useRef<number>(0);

  // Jump handler
  const handleJump = useCallback(() => {
    console.log('Jump pressed! isOnGround:', isOnGround);
    if (gameState === 'playing' && isOnGround) {
      setClawdVelocity(v => ({ ...v, y: PHYSICS.JUMP_VELOCITY }));
      setIsOnGround(false);
      console.log('Jump executed!');
    } else if (gameState === 'gameOver') {
      // Restart
      const startY = SCREEN_HEIGHT - 100 - GAME_CONFIG.clawdHeight;
      setClawdPosition({ x: 100, y: startY });
      setClawdVelocity({ x: PHYSICS.RUN_SPEED, y: 0 });
      setEvolutionStage('pristine');
      setAnimationState('run');
      setIsOnGround(true);
      setScore(0);
      setCameraX(0);
      setPlatforms(generateInitialPlatforms());
      setObstacles([]);
      obstacleSpawnTimer.current = 0;
      setGameState('playing');
    }
  }, [gameState, isOnGround]);

  // Game loop
  useEffect(() => {
    if (gameState !== 'playing') return;

    const gameLoop = (timestamp: number) => {
      const deltaTime = lastTimeRef.current === 0
        ? 1/60
        : Math.min((timestamp - lastTimeRef.current) / 1000, 0.1);

      lastTimeRef.current = timestamp;

      // Physics update
      setClawdVelocity(velocity => {
        const newVelY = velocity.y + PHYSICS.GRAVITY * deltaTime;
        return {
          x: velocity.x,
          y: Math.min(newVelY, PHYSICS.TERMINAL_VELOCITY)
        };
      });

      setClawdPosition(pos => {
        const newPos = {
          x: pos.x + clawdVelocity.x * deltaTime,
          y: pos.y + clawdVelocity.y * deltaTime
        };

        // Check platform collision
        let onGround = false;
        let isSwimming = false;
        for (const platform of platforms) {
          if (
            newPos.x + GAME_CONFIG.clawdWidth > platform.position.x &&
            newPos.x < platform.position.x + platform.width &&
            newPos.y + GAME_CONFIG.clawdHeight >= platform.position.y &&
            newPos.y + GAME_CONFIG.clawdHeight <= platform.position.y + 20 &&
            clawdVelocity.y >= 0
          ) {
            // Land on platform
            newPos.y = platform.position.y - GAME_CONFIG.clawdHeight;
            setClawdVelocity(v => {
              // Different velocity for ocean vs land
              const xVel = platform.type === 'ocean' ? PHYSICS.SWIM_SPEED : PHYSICS.RUN_SPEED;
              return { x: xVel, y: 0 };
            });
            onGround = true;
            isSwimming = platform.type === 'ocean';
            break;
          }
        }

        setIsOnGround(onGround);

        // Update animation
        if (isSwimming) {
          setAnimationState('swim');
        } else if (clawdVelocity.y < -50) {
          setAnimationState('jump');
        } else if (clawdVelocity.y > 50) {
          setAnimationState('fall');
        } else if (onGround) {
          setAnimationState('run');
        }

        // Game over check
        if (newPos.y > SCREEN_HEIGHT + 100) {
          setGameState('gameOver');
        }

        return newPos;
      });

      // Update camera
      setCameraX(clawdPosition.x - VIEWPORT.CLAWD_X_POSITION);

      // Update score
      const newScore = Math.floor(clawdPosition.x * SCORING.DISTANCE_MULTIPLIER);
      setScore(newScore);

      // Update evolution
      if (newScore >= GAME_CONFIG.evolutionThresholds[2]) {
        setEvolutionStage('battleHardened');
      } else if (newScore >= GAME_CONFIG.evolutionThresholds[1]) {
        setEvolutionStage('corrupted');
      }

      // Generate new platforms
      const rightmost = platforms.reduce((max, p) => Math.max(max, p.position.x + p.width), 0);
      if (rightmost < clawdPosition.x + SCREEN_WIDTH * 2) {
        setPlatforms(current => [...current, ...generatePlatforms(rightmost, rightmost + 500)]);
      }

      // Remove old platforms
      setPlatforms(current => current.filter(p => p.position.x + p.width > cameraX - 200));

      // Spawn obstacles
      obstacleSpawnTimer.current += deltaTime;
      if (obstacleSpawnTimer.current > 2) { // Spawn every 2 seconds
        obstacleSpawnTimer.current = 0;
        const newObstacle = spawnObstacle(clawdPosition.x + SCREEN_WIDTH);
        if (newObstacle) {
          setObstacles(current => [...current, newObstacle]);
        }
      }

      // Remove old obstacles
      setObstacles(current => current.filter(o => o.position.x > cameraX - 200));

      // Check obstacle collision
      for (const obstacle of obstacles) {
        if (
          clawdPosition.x + GAME_CONFIG.clawdWidth > obstacle.position.x &&
          clawdPosition.x < obstacle.position.x + obstacle.width &&
          clawdPosition.y + GAME_CONFIG.clawdHeight > obstacle.position.y &&
          clawdPosition.y < obstacle.position.y + obstacle.height
        ) {
          // Hit obstacle - game over!
          setGameState('gameOver');
          break;
        }
      }

      rafRef.current = requestAnimationFrame(gameLoop);
    };

    rafRef.current = requestAnimationFrame(gameLoop);

    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [gameState, clawdPosition, clawdVelocity, platforms, cameraX]);

  return (
    <View style={styles.container}>
      <StatusBar hidden />

      <Pressable style={styles.gameArea} onPress={handleJump}>
        {/* Parallax Background */}
        <Background cameraX={cameraX} />

        {/* Platforms */}
        {platforms.map((platform) => (
          <PlatformComponent key={platform.id} platform={platform} cameraX={cameraX} />
        ))}

        {/* Obstacles */}
        {obstacles.map((obstacle) => (
          <ObstacleComponent key={obstacle.id} obstacle={obstacle} cameraX={cameraX} />
        ))}

        {/* Clawd */}
        <View style={styles.clawdContainer}>
          <Clawd
            position={{
              x: clawdPosition.x - cameraX,
              y: clawdPosition.y,
            }}
            evolutionStage={evolutionStage}
            animationState={animationState}
          />
        </View>

        {/* HUD */}
        <View style={styles.hud}>
          <Text style={styles.scoreText}>Score: {score}</Text>
          <Text style={styles.stageText}>
            Stage: {evolutionStage.toUpperCase()}
          </Text>
        </View>

        {/* Game Over */}
        {gameState === 'gameOver' && (
          <View style={styles.gameOverOverlay}>
            <Text style={styles.gameOverText}>GAME OVER</Text>
            <Text style={styles.finalScoreText}>Final Score: {score}</Text>
            <Text style={styles.tapToRestartText}>Tap to Restart</Text>
          </View>
        )}

        {/* Instructions */}
        {score < 10 && gameState === 'playing' && (
          <View style={styles.instructionsContainer}>
            <Text style={styles.instructionsText}>TAP TO JUMP</Text>
          </View>
        )}
      </Pressable>

      {/* Debug Info */}
      {__DEV__ && (
        <View style={styles.debugInfo}>
          <Text style={styles.debugText}>
            Pos: ({Math.floor(clawdPosition.x)}, {Math.floor(clawdPosition.y)})
          </Text>
          <Text style={styles.debugText}>
            Vel: ({Math.floor(clawdVelocity.x)}, {Math.floor(clawdVelocity.y)})
          </Text>
          <Text style={styles.debugText}>
            OnGround: {isOnGround ? 'YES' : 'NO'}
          </Text>
          <Text style={styles.debugText}>
            Platforms: {platforms.length}
          </Text>
        </View>
      )}
    </View>
  );
}

function generateInitialPlatforms(): Platform[] {
  const platforms: Platform[] = [];

  // Starting ground - much longer and easier
  platforms.push({
    id: '0',
    position: { x: 0, y: SCREEN_HEIGHT - 100 },
    width: SCREEN_WIDTH, // Full screen width to start
    height: 20,
    type: 'land',
  });

  let currentX = SCREEN_WIDTH;
  for (let i = 1; i < 20; i++) {
    // Start with easier jumps, gradually increase difficulty
    const difficultyFactor = Math.min(i / 10, 1); // 0 to 1
    const minGap = 80 + (difficultyFactor * 50); // 80 to 130
    const maxGap = 120 + (difficultyFactor * 100); // 120 to 220

    const gap = random.nextInt(minGap, maxGap);
    const width = random.nextInt(120, 280); // Wider platforms
    const y = random.nextInt(SCREEN_HEIGHT - 250, SCREEN_HEIGHT - 100);

    platforms.push({
      id: String(i),
      position: { x: currentX + gap, y },
      width,
      height: 20,
      type: random.nextBool(0.8) ? 'land' : 'ocean', // More land platforms
    });

    currentX += gap + width;
  }

  return platforms;
}

function generatePlatforms(startX: number, endX: number): Platform[] {
  const platforms: Platform[] = [];
  let currentX = startX;
  let id = Date.now();

  while (currentX < endX) {
    const gap = random.nextInt(90, 180); // Easier gaps
    const width = random.nextInt(120, 280); // Wider platforms
    const y = random.nextInt(SCREEN_HEIGHT - 250, SCREEN_HEIGHT - 100);

    platforms.push({
      id: String(id++),
      position: { x: currentX + gap, y },
      width,
      height: 20,
      type: random.nextBool(0.8) ? 'land' : 'ocean',
    });

    currentX += gap + width;
  }

  return platforms;
}

/**
 * Spawn a new obstacle at given X position
 */
function spawnObstacle(xPosition: number): Obstacle | null {
  const obstacleTypes: ObstacleType[] = ['semicolon', 'bracket', 'undefined', 'formatChaos'];
  const type = random.pick(obstacleTypes);

  let width = 24;
  let height = 32;

  if (type === 'bracket') {
    width = 32;
    height = 48;
  } else if (type === 'undefined') {
    width = 80;
    height = 32;
  } else if (type === 'formatChaos') {
    width = 48;
    height = 48;
  }

  const y = random.nextInt(SCREEN_HEIGHT - 350, SCREEN_HEIGHT - 150);

  return {
    id: String(Date.now() + Math.random()),
    position: { x: xPosition, y },
    width,
    height,
    type,
  };
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  gameArea: {
    flex: 1,
    position: 'relative',
  },
  clawdContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
  },
  hud: {
    position: 'absolute',
    top: 50,
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  scoreText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
    textShadowColor: '#fff',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 0,
  },
  stageText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FF6B35',
    textShadowColor: '#fff',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 0,
  },
  gameOverOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  gameOverText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#FF0000',
    marginBottom: 20,
  },
  finalScoreText: {
    fontSize: 24,
    color: '#FFF',
    marginBottom: 40,
  },
  tapToRestartText: {
    fontSize: 18,
    color: '#AAA',
  },
  instructionsContainer: {
    position: 'absolute',
    top: SCREEN_HEIGHT / 2 - 100,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  instructionsText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
    textShadowColor: '#fff',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 0,
  },
  debugInfo: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    padding: 10,
    borderRadius: 5,
  },
  debugText: {
    fontSize: 12,
    color: '#0F0',
    fontFamily: 'monospace',
  },
});
