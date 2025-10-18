import React from 'react';
import { StyleSheet } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import { Platform as PlatformType, Environment } from '@/types/game';
import { GAME_CONFIG } from '@/constants/game-config';
import Svg, { Rect, Pattern, Defs } from 'react-native-svg';

interface PlatformProps {
  platform: PlatformType;
  cameraX: number;
}

/**
 * Platform component - renders land or ocean platforms
 */
export function Platform({ platform, cameraX }: PlatformProps) {
  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { translateX: platform.position.x - cameraX },
        { translateY: platform.position.y },
      ],
    };
  });

  const color = platform.type === 'land' ? '#8B4513' : '#1E90FF';
  const accentColor = platform.type === 'land' ? '#A0522D' : '#4169E1';

  return (
    <Animated.View
      style={[
        styles.platform,
        {
          width: platform.width,
          height: platform.height,
        },
        animatedStyle,
      ]}
    >
      <Svg
        width={platform.width}
        height={platform.height}
        viewBox={`0 0 ${platform.width} ${platform.height}`}
      >
        <Rect
          x={0}
          y={0}
          width={platform.width}
          height={platform.height}
          fill={color}
        />

        <Rect
          x={0}
          y={0}
          width={platform.width}
          height={4}
          fill={accentColor}
        />

        {platform.type === 'land' && (
          <>
            <Rect x={4} y={8} width={2} height={2} fill="#654321" />
            <Rect x={12} y={6} width={2} height={2} fill="#654321" />
            <Rect x={20} y={10} width={2} height={2} fill="#654321" />
          </>
        )}

        {platform.type === 'ocean' && (
          <>
            <Rect x={6} y={8} width={2} height={2} fill="#0066CC" opacity={0.5} />
            <Rect x={14} y={6} width={2} height={2} fill="#0066CC" opacity={0.5} />
          </>
        )}
      </Svg>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  platform: {
    position: 'absolute',
  },
});
