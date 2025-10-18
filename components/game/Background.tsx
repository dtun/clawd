import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Svg, { Rect, Circle, Path } from 'react-native-svg';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

interface BackgroundProps {
  cameraX: number;
  isOcean?: boolean;
}

/**
 * Parallax scrolling background with 3 layers
 * - Sky/water layer (slowest)
 * - Clouds/fish layer (medium)
 * - Far terrain layer (faster)
 */
export function Background({ cameraX, isOcean = false }: BackgroundProps) {
  const skyColor = isOcean ? '#1E90FF' : '#87CEEB';
  const horizonColor = isOcean ? '#1560BD' : '#5F9FD7';

  // Parallax factors (lower = slower movement)
  const layer1X = -(cameraX * 0.1) % SCREEN_WIDTH;
  const layer2X = -(cameraX * 0.3) % (SCREEN_WIDTH * 2);
  const layer3X = -(cameraX * 0.5) % (SCREEN_WIDTH * 1.5);

  return (
    <View style={styles.container}>
      {/* Base sky/water gradient */}
      <View style={[styles.sky, { backgroundColor: skyColor }]}>
        {/* Horizon gradient */}
        <View style={[styles.horizon, { backgroundColor: horizonColor }]} />
      </View>

      {/* Layer 1: Far clouds/bubbles (slowest) */}
      <View style={[styles.layer, { transform: [{ translateX: layer1X }] }]}>
        {isOcean ? <DeepWaterLayer /> : <FarCloudsLayer />}
      </View>

      {/* Layer 2: Medium clouds/fish */}
      <View style={[styles.layer, { transform: [{ translateX: layer2X }] }]}>
        {isOcean ? <FishLayer /> : <MediumCloudsLayer />}
      </View>

      {/* Layer 3: Near mountains/seaweed */}
      <View style={[styles.layer, { transform: [{ translateX: layer3X }] }]}>
        {isOcean ? <SeaweedLayer /> : <MountainsLayer />}
      </View>
    </View>
  );
}

/**
 * Far clouds layer - very distant, slow moving
 */
function FarCloudsLayer() {
  return (
    <Svg width={SCREEN_WIDTH * 2} height={SCREEN_HEIGHT} style={styles.layerSvg}>
      {/* Cloud 1 */}
      <Rect x={100} y={80} width={60} height={20} fill="#FFF" opacity={0.5} />
      <Rect x={110} y={70} width={40} height={20} fill="#FFF" opacity={0.5} />

      {/* Cloud 2 */}
      <Rect x={300} y={120} width={80} height={20} fill="#FFF" opacity={0.4} />
      <Rect x={320} y={110} width={40} height={20} fill="#FFF" opacity={0.4} />

      {/* Cloud 3 */}
      <Rect x={550} y={100} width={70} height={20} fill="#FFF" opacity={0.5} />
      <Rect x={560} y={90} width={50} height={20} fill="#FFF" opacity={0.5} />
    </Svg>
  );
}

/**
 * Medium clouds layer
 */
function MediumCloudsLayer() {
  return (
    <Svg width={SCREEN_WIDTH * 3} height={SCREEN_HEIGHT} style={styles.layerSvg}>
      {/* Cloud 1 */}
      <Rect x={150} y={150} width={80} height={24} fill="#FFF" opacity={0.7} />
      <Rect x={170} y={140} width={40} height={24} fill="#FFF" opacity={0.7} />

      {/* Cloud 2 */}
      <Rect x={450} y={180} width={100} height={24} fill="#FFF" opacity={0.6} />
      <Rect x={480} y={170} width={40} height={24} fill="#FFF" opacity={0.6} />

      {/* Cloud 3 */}
      <Rect x={750} y={160} width={90} height={24} fill="#FFF" opacity={0.7} />
      <Rect x={770} y={150} width={50} height={24} fill="#FFF" opacity={0.7} />
    </Svg>
  );
}

/**
 * Mountains layer - distant terrain
 */
function MountainsLayer() {
  return (
    <Svg width={SCREEN_WIDTH * 2} height={SCREEN_HEIGHT} style={styles.layerSvg}>
      {/* Mountain 1 */}
      <Path
        d={`M 0,${SCREEN_HEIGHT - 150} L 100,${SCREEN_HEIGHT - 250} L 200,${SCREEN_HEIGHT - 150} Z`}
        fill="#8B7355"
        opacity={0.4}
      />

      {/* Mountain 2 */}
      <Path
        d={`M 150,${SCREEN_HEIGHT - 150} L 280,${SCREEN_HEIGHT - 300} L 410,${SCREEN_HEIGHT - 150} Z`}
        fill="#9B8365"
        opacity={0.4}
      />

      {/* Mountain 3 */}
      <Path
        d={`M 400,${SCREEN_HEIGHT - 150} L 500,${SCREEN_HEIGHT - 220} L 600,${SCREEN_HEIGHT - 150} Z`}
        fill="#8B7355"
        opacity={0.4}
      />
    </Svg>
  );
}

/**
 * Deep water layer - bubbles and particles
 */
function DeepWaterLayer() {
  return (
    <Svg width={SCREEN_WIDTH * 2} height={SCREEN_HEIGHT} style={styles.layerSvg}>
      {/* Bubbles */}
      <Circle cx={120} cy={150} r={4} fill="#FFF" opacity={0.3} />
      <Circle cx={280} cy={200} r={3} fill="#FFF" opacity={0.3} />
      <Circle cx={450} cy={180} r={5} fill="#FFF" opacity={0.2} />
      <Circle cx={600} cy={220} r={4} fill="#FFF" opacity={0.3} />

      {/* Water particles */}
      <Rect x={200} y={160} width={2} height={2} fill="#FFF" opacity={0.2} />
      <Rect x={350} y={190} width={2} height={2} fill="#FFF" opacity={0.2} />
      <Rect x={500} y={210} width={2} height={2} fill="#FFF" opacity={0.2} />
    </Svg>
  );
}

/**
 * Fish layer - swimming fish in ocean
 */
function FishLayer() {
  return (
    <Svg width={SCREEN_WIDTH * 3} height={SCREEN_HEIGHT} style={styles.layerSvg}>
      {/* Fish 1 - swimming right */}
      <Rect x={200} y={250} width={16} height={8} fill="#FFD700" opacity={0.6} />
      <Path d="M 200,254 L 194,250 L 194,258 Z" fill="#FFD700" opacity={0.6} />

      {/* Fish 2 - swimming left */}
      <Rect x={500} y={300} width={16} height={8} fill="#FF6B6B" opacity={0.6} />
      <Path d="M 516,304 L 522,300 L 522,308 Z" fill="#FF6B6B" opacity={0.6} />

      {/* Fish 3 */}
      <Rect x={800} y={280} width={16} height={8} fill="#6BCF7F" opacity={0.6} />
      <Path d="M 800,284 L 794,280 L 794,288 Z" fill="#6BCF7F" opacity={0.6} />
    </Svg>
  );
}

/**
 * Seaweed layer - underwater plants
 */
function SeaweedLayer() {
  return (
    <Svg width={SCREEN_WIDTH * 2} height={SCREEN_HEIGHT} style={styles.layerSvg}>
      {/* Seaweed 1 */}
      <Path
        d={`M 150,${SCREEN_HEIGHT} Q 155,${SCREEN_HEIGHT - 60} 150,${SCREEN_HEIGHT - 100}`}
        stroke="#2D8B57"
        strokeWidth={6}
        fill="none"
        opacity={0.5}
      />

      {/* Seaweed 2 */}
      <Path
        d={`M 380,${SCREEN_HEIGHT} Q 375,${SCREEN_HEIGHT - 80} 380,${SCREEN_HEIGHT - 120}`}
        stroke="#3A9F6A"
        strokeWidth={5}
        fill="none"
        opacity={0.5}
      />

      {/* Seaweed 3 */}
      <Path
        d={`M 600,${SCREEN_HEIGHT} Q 605,${SCREEN_HEIGHT - 50} 600,${SCREEN_HEIGHT - 90}`}
        stroke="#2D8B57"
        strokeWidth={6}
        fill="none"
        opacity={0.5}
      />
    </Svg>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
  },
  sky: {
    position: 'absolute',
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
  },
  horizon: {
    position: 'absolute',
    bottom: 0,
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT * 0.4,
    opacity: 0.5,
  },
  layer: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: SCREEN_WIDTH * 3,
    height: SCREEN_HEIGHT,
  },
  layerSvg: {
    position: 'absolute',
  },
});
