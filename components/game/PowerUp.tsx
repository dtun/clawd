import React from 'react';
import { StyleSheet } from 'react-native';
import Animated, { useAnimatedStyle, withRepeat, withSequence, withTiming } from 'react-native-reanimated';
import { PowerUp as PowerUpType } from '@/types/game';
import Svg, { Rect, Path, G } from 'react-native-svg';

interface PowerUpProps {
  powerUp: PowerUpType;
  cameraX: number;
}

/**
 * Power-up component - renders collectible power-ups
 */
export function PowerUp({ powerUp, cameraX }: PowerUpProps) {
  const animatedStyle = useAnimatedStyle(() => {
    // Bobbing animation
    const bobOffset = withRepeat(
      withSequence(
        withTiming(-5, { duration: 1000 }),
        withTiming(5, { duration: 1000 })
      ),
      -1,
      true
    );

    return {
      transform: [
        { translateX: powerUp.position.x - cameraX },
        { translateY: powerUp.position.y + bobOffset },
      ],
    };
  });

  if (powerUp.collected) {
    return null;
  }

  return (
    <Animated.View style={[styles.powerUp, animatedStyle]}>
      <PowerUpSprite type={powerUp.type} />
    </Animated.View>
  );
}

function PowerUpSprite({ type }: { type: PowerUpType['type'] }) {
  if (type === 'linter') {
    return <LinterShieldSprite />;
  }

  if (type === 'prettier') {
    return <PrettierBoostSprite />;
  }

  if (type === 'eslint') {
    return <ESLintFixSprite />;
  }

  if (type === 'git') {
    return <GitCommitSprite />;
  }

  return null;
}

/**
 * Linter Shield - Green bubble protection
 */
function LinterShieldSprite() {
  return (
    <Svg width={32} height={32} viewBox="0 0 32 32">
      <G>
        <Circle cx={16} cy={16} r={14} fill="#00FF00" opacity={0.3} />
        <Circle cx={16} cy={16} r={12} fill="#00FF00" opacity={0.5} />
        <Circle cx={16} cy={16} r={10} fill="#00FF00" opacity={0.7} />

        <Rect x={14} y={8} width={4} height={12} fill="#FFF" />
        <Rect x={10} y={12} width={12} height={4} fill="#FFF" />

        <Rect x={12} y={10} width={2} height={2} fill="#00FF00" />
        <Rect x={18} y={10} width={2} height={2} fill="#00FF00" />
        <Rect x={12} y={16} width={2} height={2} fill="#00FF00" />
        <Rect x={18} y={16} width={2} height={2} fill="#00FF00" />
      </G>
    </Svg>
  );
}

/**
 * Prettier Boost - Speed boost icon
 */
function PrettierBoostSprite() {
  return (
    <Svg width={32} height={32} viewBox="0 0 32 32">
      <G>
        <Rect x={4} y={14} width={24} height={4} fill="#FF6B9D" />
        <Rect x={8} y={10} width={16} height={4} fill="#FF6B9D" opacity={0.7} />
        <Rect x={8} y={18} width={16} height={4} fill="#FF6B9D" opacity={0.7} />

        <Path d="M 24,16 L 30,16 L 30,12 L 24,16 Z" fill="#FFF" />
        <Path d="M 24,16 L 30,16 L 30,20 L 24,16 Z" fill="#FFF" />

        <Rect x={6} y={12} width={2} height={2} fill="#FFF" />
        <Rect x={6} y={18} width={2} height={2} fill="#FFF" />
      </G>
    </Svg>
  );
}

/**
 * ESLint Fix - Magnet effect
 */
function ESLintFixSprite() {
  return (
    <Svg width={32} height={32} viewBox="0 0 32 32">
      <G>
        <Rect x={4} y={8} width={6} height={16} fill="#4B32C3" />
        <Rect x={22} y={8} width={6} height={16} fill="#4B32C3" />
        <Rect x={4} y={6} width={6} height={2} fill="#FF0000" />
        <Rect x={22} y={6} width={6} height={2} fill="#0000FF" />
        <Rect x={4} y={24} width={6} height={2} fill="#0000FF" />
        <Rect x={22} y={24} width={6} height={2} fill="#FF0000" />

        <Circle cx={10} cy={16} r={2} fill="#FFD700" />
        <Circle cx={22} cy={16} r={2} fill="#FFD700" />
        <Circle cx={16} cy={12} r={2} fill="#FFD700" />
        <Circle cx={16} cy={20} r={2} fill="#FFD700" />

        <Rect x={10} y={4} width={2} height={2} fill="#4B32C3" opacity={0.5} />
        <Rect x={20} y={4} width={2} height={2} fill="#4B32C3" opacity={0.5} />
      </G>
    </Svg>
  );
}

/**
 * Git Commit - Checkpoint flag
 */
function GitCommitSprite() {
  return (
    <Svg width={32} height={32} viewBox="0 0 32 32">
      <G>
        <Rect x={8} y={4} width={2} height={24} fill="#666" />

        <Rect x={10} y={4} width={12} height={2} fill="#F05033" />
        <Rect x={10} y={6} width={12} height={2} fill="#FFF" />
        <Rect x={10} y={8} width={12} height={2} fill="#F05033" />
        <Rect x={10} y={10} width={12} height={2} fill="#FFF" />
        <Rect x={10} y={12} width={12} height={2} fill="#F05033" />

        <Circle cx={9} cy={26} r={3} fill="#666" />
        <Rect x={7} y={24} width={4} height={1} fill="#333" />
      </G>
    </Svg>
  );
}

/**
 * Helper component for SVG Circle
 */
function Circle({ cx, cy, r, fill, opacity }: { cx: number; cy: number; r: number; fill: string; opacity?: number }) {
  return (
    <Path
      d={`M ${cx},${cy - r} A ${r},${r} 0 1,1 ${cx - 0.1},${cy - r} Z`}
      fill={fill}
      opacity={opacity}
    />
  );
}

const styles = StyleSheet.create({
  powerUp: {
    position: 'absolute',
    width: 32,
    height: 32,
  },
});
