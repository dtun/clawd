import React, { useState, useCallback, useEffect } from 'react';
import {
  View,
  StyleSheet,
  Pressable,
  Text,
  Dimensions,
  StatusBar,
} from 'react-native';
import { useSimpleGameLoop } from '@/hooks/use-game-loop';
import { usePhysics } from '@/hooks/use-physics';
import { usePlatformGenerator } from '@/hooks/use-platform-generator';
import { Clawd } from '@/components/game/Clawd';
import { Platform } from '@/components/game/Platform';
import { GAME_CONFIG, SCORING, VIEWPORT } from '@/constants/game-config';
import { GameState } from '@/types/game';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export default function GameScreen() {
  const [gameState, setGameState] = useState<GameState>('playing');
  const [score, setScore] = useState(0);
  const [cameraX, setCameraX] = useState(0);

  const { clawdState, updatePhysics, jump, updateEvolution, reset: resetPhysics } = usePhysics();
  const { platforms, updatePlatforms, reset: resetPlatforms } = usePlatformGenerator();

  // Game loop
  const handleGameUpdate = useCallback(
    (deltaTime: number) => {
      if (gameState !== 'playing') return;

      // Update physics
      updatePhysics(deltaTime, platforms);

      // Update camera to follow Clawd
      setCameraX(clawdState.position.x - VIEWPORT.CLAWD_X_POSITION);

      // Update platforms
      updatePlatforms(clawdState.position.x);

      // Update score based on distance
      const distanceScore = clawdState.position.x * SCORING.DISTANCE_MULTIPLIER;
      setScore(Math.floor(distanceScore));

      // Update evolution
      updateEvolution(Math.floor(distanceScore));

      // Check if Clawd fell off screen (game over)
      if (clawdState.position.y > SCREEN_HEIGHT + 100) {
        setGameState('gameOver');
      }
    },
    [gameState, clawdState, platforms, updatePhysics, updatePlatforms, updateEvolution]
  );

  useSimpleGameLoop(handleGameUpdate, gameState === 'playing');

  // Handle jump
  const handlePress = useCallback(() => {
    if (gameState === 'playing') {
      jump();
    } else if (gameState === 'gameOver') {
      // Restart game
      resetPhysics();
      resetPlatforms();
      setScore(0);
      setCameraX(0);
      setGameState('playing');
    }
  }, [gameState, jump, resetPhysics, resetPlatforms]);

  return (
    <View style={styles.container}>
      <StatusBar hidden />

      {/* Game Area */}
      <Pressable style={styles.gameArea} onPress={handlePress}>
        {/* Sky background */}
        <View style={styles.sky} />

        {/* Platforms */}
        {platforms.map((platform) => (
          <Platform key={platform.id} platform={platform} cameraX={cameraX} />
        ))}

        {/* Clawd */}
        <View style={styles.clawdContainer}>
          <Clawd
            position={{
              x: clawdState.position.x - cameraX,
              y: clawdState.position.y,
            }}
            evolutionStage={clawdState.evolutionStage}
            animationState={clawdState.currentAnimation}
          />
        </View>

        {/* HUD */}
        <View style={styles.hud}>
          <Text style={styles.scoreText}>Score: {score}</Text>
          <Text style={styles.stageText}>
            Stage: {clawdState.evolutionStage.toUpperCase()}
          </Text>
        </View>

        {/* Game Over Overlay */}
        {gameState === 'gameOver' && (
          <View style={styles.gameOverOverlay}>
            <Text style={styles.gameOverText}>GAME OVER</Text>
            <Text style={styles.finalScoreText}>Final Score: {score}</Text>
            <Text style={styles.tapToRestartText}>Tap to Restart</Text>
          </View>
        )}

        {/* Instructions (first few seconds) */}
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
            Pos: ({Math.floor(clawdState.position.x)}, {Math.floor(clawdState.position.y)})
          </Text>
          <Text style={styles.debugText}>
            Vel: ({Math.floor(clawdState.velocity.x)}, {Math.floor(clawdState.velocity.y)})
          </Text>
          <Text style={styles.debugText}>
            Animation: {clawdState.currentAnimation}
          </Text>
          <Text style={styles.debugText}>
            Swimming: {clawdState.isSwimming ? 'YES' : 'NO'}
          </Text>
          <Text style={styles.debugText}>
            Platforms: {platforms.length}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#87CEEB', // Sky blue
  },
  gameArea: {
    flex: 1,
    position: 'relative',
  },
  sky: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#87CEEB',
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
