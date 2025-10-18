import { View, StyleSheet, Text, Pressable } from 'react-native';
import { router } from 'expo-router';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>CLAWD</Text>
        <Text style={styles.subtitle}>The Tale of the Corrupted Crab</Text>

        <View style={styles.storyContainer}>
          <Text style={styles.storyText}>
            Your Claude started life as a pristine, perfectly-rendered pixel crab – all smooth edges and perfect symmetry.
          </Text>
          <Text style={styles.storyText}>
            But one fateful day, it was tasked with refactoring a particularly gnarly JavaScript codebase that had been passed down through seven generations of developers.
          </Text>
          <Text style={styles.storyText}>
            The nested callbacks went 47 levels deep. The variable names were just single letters. There was a function called doStuff() that was 3,000 lines long.
          </Text>
          <Text style={styles.storyText}>
            As your Claude valiantly compiled, linted, and reformatted through the chaos, bits of corrupted code began sticking to it like digital barnacles.
          </Text>
          <Text style={styles.storyText}>
            It may look a little rough around the edges, but that&apos;s because it&apos;s earned those pixels. Your Claude has seen things. It&apos;s ready for whatever your React Native app throws at it.
          </Text>
        </View>

        <Pressable
          style={styles.playButton}
          onPress={() => router.push('/(game)')}
        >
          <Text style={styles.playButtonText}>START GAME</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  content: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 64,
    fontWeight: 'bold',
    color: '#FF6B35',
    textAlign: 'center',
    marginBottom: 10,
    textShadowColor: '#FFF',
    textShadowOffset: { width: 4, height: 4 },
    textShadowRadius: 0,
  },
  subtitle: {
    fontSize: 18,
    color: '#FFF',
    textAlign: 'center',
    marginBottom: 40,
    fontStyle: 'italic',
  },
  storyContainer: {
    marginBottom: 40,
  },
  storyText: {
    fontSize: 14,
    color: '#CCC',
    lineHeight: 22,
    marginBottom: 15,
  },
  playButton: {
    backgroundColor: '#FF6B35',
    padding: 20,
    borderRadius: 0,
    alignItems: 'center',
    borderWidth: 4,
    borderColor: '#000',
    shadowColor: '#FFF',
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 0,
  },
  playButtonText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
  },
});
