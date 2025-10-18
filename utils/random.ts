/**
 * Seeded random number generator for deterministic gameplay
 */

class SeededRandom {
  private seed: number;

  constructor(seed: number = Date.now()) {
    this.seed = seed;
  }

  /**
   * Get next random number (0-1)
   */
  next(): number {
    // Simple LCG (Linear Congruential Generator)
    this.seed = (this.seed * 9301 + 49297) % 233280;
    return this.seed / 233280;
  }

  /**
   * Random integer between min (inclusive) and max (exclusive)
   */
  nextInt(min: number, max: number): number {
    return Math.floor(this.next() * (max - min)) + min;
  }

  /**
   * Random float between min and max
   */
  nextFloat(min: number, max: number): number {
    return this.next() * (max - min) + min;
  }

  /**
   * Random boolean with given probability
   */
  nextBool(probability: number = 0.5): boolean {
    return this.next() < probability;
  }

  /**
   * Pick random element from array
   */
  pick<T>(array: T[]): T {
    return array[this.nextInt(0, array.length)];
  }

  /**
   * Reset seed
   */
  setSeed(seed: number): void {
    this.seed = seed;
  }
}

// Global instance for game use
export const gameRandom = new SeededRandom();

// Utility functions using global instance
export const random = {
  next: () => gameRandom.next(),
  nextInt: (min: number, max: number) => gameRandom.nextInt(min, max),
  nextFloat: (min: number, max: number) => gameRandom.nextFloat(min, max),
  nextBool: (probability?: number) => gameRandom.nextBool(probability),
  pick: <T>(array: T[]) => gameRandom.pick(array),
  setSeed: (seed: number) => gameRandom.setSeed(seed),
};
