import React from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, {
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';
import { ClawdState, EvolutionStage, AnimationState } from '@/types/game';
import { GAME_CONFIG } from '@/constants/game-config';
import { COLOR_PALETTES } from '@/constants/sprites';
import Svg, { Rect, Circle, Path } from 'react-native-svg';

interface ClawdProps {
  position: { x: number; y: number };
  evolutionStage: EvolutionStage;
  animationState: AnimationState;
}

/**
 * Clawd the Crab character component
 * Renders different pixel-art sprites based on evolution stage and animation
 */
export function Clawd({ position, evolutionStage, animationState }: ClawdProps) {
  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { translateX: withTiming(position.x, { duration: 16 }) },
        { translateY: withTiming(position.y, { duration: 16 }) },
      ],
    };
  });

  return (
    <Animated.View style={[styles.container, animatedStyle]}>
      <ClawdSprite
        evolutionStage={evolutionStage}
        animationState={animationState}
      />
    </Animated.View>
  );
}

/**
 * Renders the appropriate sprite based on evolution and animation state
 */
function ClawdSprite({
  evolutionStage,
  animationState,
}: {
  evolutionStage: EvolutionStage;
  animationState: AnimationState;
}) {
  const palette = COLOR_PALETTES[evolutionStage];
  const size = GAME_CONFIG.clawdWidth;

  if (evolutionStage === 'pristine') {
    return (
      <Svg width={size} height={size} viewBox="0 0 32 32">
        <Rect x={8} y={12} width={16} height={12} fill={palette.primary} />
        <Rect x={7} y={11} width={18} height={1} fill={palette.outline} />
        <Rect x={7} y={24} width={18} height={1} fill={palette.outline} />

        <Rect x={10} y={8} width={4} height={4} fill={palette.primary} />
        <Rect x={18} y={8} width={4} height={4} fill={palette.primary} />
        <Rect x={11} y={9} width={2} height={2} fill={palette.outline} />
        <Rect x={19} y={9} width={2} height={2} fill={palette.outline} />

        <Rect x={11} y={6} width={2} height={2} fill={palette.secondary} />
        <Rect x={19} y={6} width={2} height={2} fill={palette.secondary} />

        <Rect x={4} y={16} width={4} height={4} fill={palette.secondary} />
        <Rect x={24} y={16} width={4} height={4} fill={palette.secondary} />
        <Rect x={2} y={14} width={2} height={2} fill={palette.accent} />
        <Rect x={28} y={14} width={2} height={2} fill={palette.accent} />

        <Rect x={10} y={24} width={2} height={4} fill={palette.shadow} />
        <Rect x={14} y={24} width={2} height={4} fill={palette.shadow} />
        <Rect x={16} y={24} width={2} height={4} fill={palette.shadow} />
        <Rect x={20} y={24} width={2} height={4} fill={palette.shadow} />

        <Rect x={12} y={14} width={8} height={4} fill={palette.accent} opacity={0.3} />
      </Svg>
    );
  }

  if (evolutionStage === 'corrupted') {
    return (
      <Svg width={size} height={size} viewBox="0 0 32 32">
        <Rect x={8} y={12} width={16} height={12} fill={palette.primary} />
        <Rect x={9} y={13} width={2} height={2} fill={palette.accent} />
        <Rect x={20} y={18} width={2} height={2} fill={palette.accent} />

        <Rect x={14} y={14} width={4} height={4} fill="transparent" />

        <Rect x={10} y={8} width={4} height={4} fill={palette.primary} />
        <Rect x={18} y={9} width={3} height={3} fill={palette.primary} />
        <Rect x={11} y={9} width={2} height={2} fill={palette.accent} />
        <Rect x={19} y={10} width={1} height={1} fill={palette.accent} />

        <Rect x={11} y={6} width={2} height={2} fill={palette.secondary} />
        <Rect x={19} y={7} width={1} height={1} fill={palette.secondary} />

        <Rect x={4} y={16} width={4} height={4} fill={palette.secondary} />
        <Rect x={24} y={17} width={3} height={3} fill={palette.secondary} />

        <Rect x={10} y={24} width={2} height={4} fill={palette.shadow} />
        <Rect x={14} y={24} width={2} height={3} fill={palette.shadow} />
        <Rect x={16} y={24} width={2} height={5} fill={palette.shadow} />
        <Rect x={20} y={24} width={2} height={4} fill={palette.shadow} />
      </Svg>
    );
  }

  if (evolutionStage === 'battleHardened') {
    return (
      <Svg width={size} height={size} viewBox="0 0 32 32">
        <Rect x={8} y={12} width={16} height={12} fill={palette.primary} />
        <Rect x={10} y={14} width={12} height={2} fill={palette.shadow} />
        <Rect x={10} y={18} width={12} height={2} fill={palette.shadow} />

        <Rect x={12} y={15} width={4} height={1} fill={palette.accent} />
        <Rect x={18} y={20} width={3} height={1} fill={palette.accent} />

        <Rect x={10} y={8} width={4} height={4} fill={palette.primary} />
        <Rect x={18} y={8} width={4} height={4} fill={palette.primary} />
        <Rect x={11} y={9} width={2} height={2} fill={palette.accent} />
        <Rect x={19} y={9} width={2} height={2} fill={palette.accent} />

        <Rect x={11} y={6} width={2} height={2} fill={palette.secondary} />
        <Rect x={19} y={7} width={2} height={1} fill={palette.secondary} />

        <Rect x={3} y={15} width={5} height={6} fill={palette.secondary} />
        <Rect x={24} y={15} width={5} height={6} fill={palette.secondary} />
        <Rect x={1} y={13} width={3} height={3} fill={palette.accent} />
        <Rect x={28} y={13} width={3} height={3} fill={palette.accent} />

        <Rect x={10} y={24} width={2} height={4} fill={palette.shadow} />
        <Rect x={14} y={24} width={2} height={4} fill={palette.shadow} />
        <Rect x={16} y={24} width={2} height={4} fill={palette.shadow} />
        <Rect x={20} y={24} width={2} height={4} fill={palette.shadow} />

        <Rect x={7} y={11} width={18} height={1} fill={palette.outline} />
        <Rect x={7} y={24} width={18} height={1} fill={palette.outline} />
      </Svg>
    );
  }

  return null;
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    width: GAME_CONFIG.clawdWidth,
    height: GAME_CONFIG.clawdHeight,
  },
});
