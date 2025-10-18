import React from 'react';
import { StyleSheet } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import { Obstacle as ObstacleType } from '@/types/game';
import Svg, { Rect, Text as SvgText, Path, G } from 'react-native-svg';

interface ObstacleProps {
  obstacle: ObstacleType;
  cameraX: number;
}

/**
 * Obstacle component - renders code-themed obstacles
 */
export function Obstacle({ obstacle, cameraX }: ObstacleProps) {
  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { translateX: obstacle.position.x - cameraX },
        { translateY: obstacle.position.y },
      ],
    };
  });

  return (
    <Animated.View
      style={[
        styles.obstacle,
        {
          width: obstacle.width,
          height: obstacle.height,
        },
        animatedStyle,
      ]}
    >
      <ObstacleSprite type={obstacle.type} width={obstacle.width} height={obstacle.height} />
    </Animated.View>
  );
}

function ObstacleSprite({
  type,
  width,
  height,
}: {
  type: ObstacleType['type'];
  width: number;
  height: number;
}) {
  if (type === 'semicolon') {
    return <SemicolonSprite width={width} height={height} />;
  }

  if (type === 'bracket') {
    return <BracketSprite width={width} height={height} />;
  }

  if (type === 'undefined') {
    return <UndefinedSprite width={width} height={height} />;
  }

  if (type === 'formatChaos') {
    return <FormatChaosSprite width={width} height={height} />;
  }

  return null;
}

/**
 * Flying semicolon obstacle
 */
function SemicolonSprite({ width, height }: { width: number; height: number }) {
  return (
    <Svg width={width} height={height} viewBox="0 0 24 32">
      <G>
        <Circle cx={12} cy={8} r={4} fill="#FF0000" />

        <Rect x={10} y={14} width={4} height={6} fill="#FF0000" />
        <Rect x={8} y={20} width={4} height={4} fill="#FF0000" />

        <Rect x={11} y={7} width={2} height={2} fill="#FFF" opacity={0.8} />
      </G>
    </Svg>
  );
}

/**
 * Bracket barrier obstacle
 */
function BracketSprite({ width, height }: { width: number; height: number }) {
  return (
    <Svg width={width} height={height} viewBox="0 0 32 48">
      <G>
        <Rect x={4} y={4} width={6} height={4} fill="#FFD700" />
        <Rect x={4} y={8} width={4} height={32} fill="#FFD700" />
        <Rect x={4} y={40} width={6} height={4} fill="#FFD700" />

        <Rect x={22} y={4} width={6} height={4} fill="#FFD700" />
        <Rect x={24} y={8} width={4} height={32} fill="#FFD700" />
        <Rect x={22} y={40} width={6} height={4} fill="#FFD700" />

        <Rect x={14} y={20} width={4} height={8} fill="#FFD700" opacity={0.5} />
      </G>
    </Svg>
  );
}

/**
 * Undefined block - flickering platform hazard
 */
function UndefinedSprite({ width, height }: { width: number; height: number }) {
  return (
    <Svg width={width} height={height} viewBox="0 0 80 32">
      <G>
        <Rect x={2} y={2} width={76} height={28} fill="#9B59B6" opacity={0.8} />
        <Rect x={0} y={0} width={80} height={32} fill="none" stroke="#8E44AD" strokeWidth={2} />

        <Rect x={8} y={8} width={4} height={16} fill="#FFF" />
        <Rect x={8} y={24} width={4} height={4} fill="#FFF" />

        <Rect x={16} y={8} width={8} height={4} fill="#FFF" />
        <Rect x={16} y={12} width={4} height={8} fill="#FFF" />
        <Rect x={16} y={20} width={8} height={4} fill="#FFF" />

        <Rect x={28} y={8} width={8} height={4} fill="#FFF" />
        <Rect x={28} y={12} width={4} height={4} fill="#FFF" />
        <Rect x={32} y={16} width={4} height={4} fill="#FFF" />
        <Rect x={28} y={20} width={8} height={4} fill="#FFF" />

        <Rect x={40} y={8} width={4} height={16} fill="#FFF" />

        <Rect x={48} y={8} width={8} height={4} fill="#FFF" />
        <Rect x={48} y={12} width={4} height={4} fill="#FFF" />
        <Rect x={52} y={16} width={4} height={4} fill="#FFF" />
        <Rect x={48} y={20} width={8} height={4} fill="#FFF" />

        <Rect x={64} y={8} width={8} height={16} fill="#FFF" />
        <Rect x={60} y={8} width={4} height={4} fill="#FFF" />
        <Rect x={60} y={20} width={4} height={4} fill="#FFF" />
      </G>
    </Svg>
  );
}

/**
 * Format chaos - visual distortion effect
 */
function FormatChaosSprite({ width, height }: { width: number; height: number }) {
  return (
    <Svg width={width} height={height} viewBox="0 0 48 48">
      <G>
        <Rect x={4} y={8} width={12} height={4} fill="#00FF00" opacity={0.6} />
        <Rect x={20} y={12} width={8} height={4} fill="#FF00FF" opacity={0.6} />
        <Rect x={8} y={18} width={16} height={4} fill="#00FFFF" opacity={0.6} />
        <Rect x={32} y={16} width={10} height={4} fill="#FFFF00" opacity={0.6} />
        <Rect x={12} y={24} width={14} height={4} fill="#00FF00" opacity={0.6} />
        <Rect x={6} y={32} width={18} height={4} fill="#FF00FF" opacity={0.6} />

        <Rect x={2} y={6} width={2} height={2} fill="#FFF" />
        <Rect x={16} y={10} width={2} height={2} fill="#FFF" />
        <Rect x={28} y={14} width={2} height={2} fill="#FFF" />
        <Rect x={10} y={22} width={2} height={2} fill="#FFF" />
        <Rect x={22} y={28} width={2} height={2} fill="#FFF" />
      </G>
    </Svg>
  );
}

/**
 * Helper component for SVG Circle (not available in all RN versions)
 */
function Circle({ cx, cy, r, fill }: { cx: number; cy: number; r: number; fill: string }) {
  return (
    <Path
      d={`M ${cx},${cy - r} A ${r},${r} 0 1,1 ${cx - 0.1},${cy - r} Z`}
      fill={fill}
    />
  );
}

const styles = StyleSheet.create({
  obstacle: {
    position: 'absolute',
  },
});
