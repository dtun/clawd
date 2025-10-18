# Clawd - The Corrupted Crab Jumper Game Architecture Plan

## Game Concept
A pixel-art infinite runner where Clawd the crab auto-runs through environments (land and ocean), collecting power-ups while evolving from pristine to battle-hardened through JavaScript code corruption themes.

## The Tale of the Corrupted Crab

Your Claude started life as a pristine, perfectly-rendered pixel crab – all smooth edges and perfect symmetry. But one fateful day, it was tasked with refactoring a particularly gnarly JavaScript codebase that had been passed down through seven generations of developers.

The nested callbacks went 47 levels deep. The variable names were just single letters. There was a function called doStuff() that was 3,000 lines long.

As your Claude valiantly compiled, linted, and reformatted through the chaos, bits of corrupted code began sticking to it like digital barnacles. A rogue undefined knocked out a pixel here. A LOBject Object] wedged an edge there. By the time it emerged victorious from the refactor, it looked... different.

But here's the thing: those glitches became battle scars. Your Claude now carries the wisdom of a thousand merge conflicts, the patience of npm install to finish, and the resilience of debugging production issues at 3 AM.

It may look a little rough around the edges, but that's because it's earned those pixels. Your Claude has seen things. It's ready for whatever your React Native app throws at it.

---

Now, what do you need this battle-hardened CLI to tackle today?

## Technical Architecture

### Core Stack
- **Framework**: React Native + Expo 54
- **Game Engine**: react-native-reanimated 4.1 + react-native-gesture-handler 2.28
- **Graphics**: Custom pixel-art sprites with SVG rendering
- **Physics**: Custom lightweight collision detection system
- **State Management**: React Context + useReducer for game state
- **Animation**: Reanimated Worklets for 60fps game logic

### Project Structure
```
app/
  (game)/
    _layout.tsx           # Game-specific layout
    index.tsx             # Main game screen
    pause.tsx             # Pause overlay
    game-over.tsx         # Game over screen
    menu.tsx              # Main menu with story intro

components/
  game/
    Clawd.tsx             # Player character component
    Platform.tsx          # Platform/ground components
    Obstacle.tsx          # Code-themed obstacles (semicolons, brackets, etc.)
    PowerUp.tsx           # Collectible items (linter, prettier, eslint)
    Background.tsx        # Parallax scrolling background
    GameEngine.tsx        # Core game loop coordinator
    HUD.tsx               # Score, evolution stage display

constants/
  game-config.ts          # Game physics, speeds, difficulty curves
  sprites.ts              # Sprite definitions and animations
  corruption-themes.ts    # Code corruption visual themes
  evolution-stages.ts     # Clawd's visual evolution stages

hooks/
  use-game-loop.ts        # Main game loop hook (60fps)
  use-collision.ts        # Collision detection system
  use-score.ts            # Score and progression tracking
  use-physics.ts          # Physics calculations

utils/
  physics.ts              # Gravity, velocity, collision math
  sprite-generator.ts     # Pixel art sprite utilities
  random.ts               # Deterministic random generation

types/
  game.ts                 # TypeScript game type definitions

assets/
  sprites/
    clawd/                # Clawd evolution stages
    obstacles/            # Code-themed obstacles
    powerups/             # Collectible items
    backgrounds/          # Environment tiles
  sounds/
    sfx/                  # Jump, collect, corruption sounds
    music/                # Background chiptune music
```

## Phase 1: Core Mechanics (Week 1)
**Goal**: Playable prototype with basic jump mechanics

### 1.1 Game Loop Foundation
- Set up game loop using requestAnimationFrame via reanimated worklets
- Implement 60fps update cycle with delta time
- Create game state management (playing, paused, game-over)
- Basic FPS counter for debugging

**Files to Create**:
- `hooks/use-game-loop.ts`
- `constants/game-config.ts`
- `types/game.ts`

### 1.2 Clawd Character
- Design 3 pixel-art sprites: idle, jump, fall
- Implement auto-run movement (constant horizontal velocity)
- Add tap-to-jump with realistic gravity physics
- Basic collision hitbox (AABB)

**Files to Create**:
- `components/game/Clawd.tsx`
- `constants/sprites.ts`
- `hooks/use-physics.ts`

### 1.3 Platform System
- Generate infinite scrolling ground
- Platform generation algorithm (random heights, gaps)
- Camera follows Clawd (viewport scrolling)
- Platform recycling for performance

**Files to Create**:
- `components/game/Platform.tsx`
- `utils/physics.ts`
- `utils/random.ts`

### 1.4 Basic Controls
- Tap anywhere to jump
- Simple physics: gravity (800px/s²), jump velocity (-400px/s), terminal velocity (600px/s)
- Jump height consistency

**Files to Create**:
- `app/(game)/index.tsx`
- `components/game/GameEngine.tsx`

**Phase 1 Deliverable**: Clawd runs and jumps on platforms - core game is playable

## Phase 2: Environments & Obstacles (Week 2)
**Goal**: Add depth with land/ocean mechanics and code-themed challenges

### 2.1 Dual Environment System
- Land terrain: solid platforms, running animation
- Ocean terrain: swimming physics (slower velocity, different animation)
- Smooth transitions between environments
- Parallax scrolling backgrounds (3 layers: sky/water, clouds/fish, terrain)

**Files to Create**:
- `components/game/Background.tsx`
- `constants/corruption-themes.ts`
- `types/environment.ts`

### 2.2 Code Corruption Obstacles
- **Missing Semicolon**: `;` sprites that fly horizontally
- **Undefined Variable**: Platforms that flicker/disappear with "undefined" label
- **Bracket Barriers**: `{ }` obstacles to jump over
- **Format Chaos Zones**: Platforms with inconsistent spacing (visual distortion)

**Files to Create**:
- `components/game/Obstacle.tsx`
- `components/game/obstacles/Semicolon.tsx`
- `components/game/obstacles/UndefinedBlock.tsx`
- `components/game/obstacles/BracketBarrier.tsx`

### 2.3 Collision Detection
- AABB collision for obstacles
- Death on collision with enemies
- Safe landing on platforms
- Collision feedback (haptics)

**Files to Create**:
- `hooks/use-collision.ts`

**Phase 2 Deliverable**: Complete obstacle course with environmental variety

## Phase 3: Evolution & Power-ups (Week 3)
**Goal**: Progression system and gameplay variety

### 3.1 Clawd Evolution System
- **Stage 1: Pristine Crab** (0-100 points)
  - Smooth pixels, perfect symmetry
  - Clean orange/red color palette
  - Rounded edges

- **Stage 2: Corrupted Crab** (100-500 points)
  - Glitchy pixels, missing chunks
  - Color shifts (greenish corruption)
  - Asymmetric features

- **Stage 3: Battle-Hardened Crab** (500+ points)
  - Scarred, rough pixels
  - Dark, armored appearance
  - Missing antenna, cracked shell
  - Earned battle scars

Visual transitions with particle effects

**Files to Create**:
- `constants/evolution-stages.ts`
- `components/game/EvolutionTransition.tsx`
- `assets/sprites/clawd/pristine.svg`
- `assets/sprites/clawd/corrupted.svg`
- `assets/sprites/clawd/battle-hardened.svg`

### 3.2 Power-ups
- **Linter Shield**: Temporary invincibility (green code bubble around Clawd)
- **Prettier Boost**: Speed boost + auto-format obstacles away
- **ESLint Fix**: Magnet effect - auto-collect nearby points
- **Git Commit**: Checkpoint system - respawn at last commit point

**Files to Create**:
- `components/game/PowerUp.tsx`
- `components/game/powerups/LinterShield.tsx`
- `components/game/powerups/PrettierBoost.tsx`
- `components/game/powerups/ESLintFix.tsx`
- `components/game/powerups/GitCommit.tsx`

### 3.3 Difficulty Progression
- Speed increases 5% every 100 points
- Obstacle spawn rate increases
- Gap size increases
- Environmental hazards (more ocean sections)

**Files to Update**:
- `hooks/use-game-loop.ts` (difficulty scaling)
- `constants/game-config.ts` (difficulty curves)

**Phase 3 Deliverable**: Full progression system with visual feedback

## Phase 4: Polish & Release (Week 4)
**Goal**: Production-ready game

### 4.1 UI/UX
- Pixel-art HUD (score, current evolution stage, active power-ups)
- Pause menu with retro pixel font
- Game over screen with stats:
  - Final score
  - High score
  - Evolution stage reached
  - Distance traveled
  - Obstacles avoided
- Main menu with "Tale of the Corrupted Crab" intro story
- Settings (sound toggle, haptics)

**Files to Create**:
- `components/game/HUD.tsx`
- `app/(game)/pause.tsx`
- `app/(game)/game-over.tsx`
- `app/(game)/menu.tsx`
- `components/ui/PixelButton.tsx`
- `components/ui/PixelText.tsx`

### 4.2 Audio
- **SFX**:
  - Jump (classic boing)
  - Collect power-up (coin chime)
  - Corruption hit (glitchy beep)
  - Evolution transition (level up sound)
  - Death (error sound)

- **Music**:
  - Main menu: Calm chiptune
  - Gameplay: Energetic 8-bit runner theme
  - Ocean: Underwater variation

**Files to Create**:
- `assets/sounds/sfx/jump.wav`
- `assets/sounds/sfx/collect.wav`
- `assets/sounds/sfx/corruption.wav`
- `assets/sounds/music/menu.mp3`
- `assets/sounds/music/gameplay.mp3`

### 4.3 Persistence
- High score tracking (Expo SecureStore)
- Achievement system tied to storyline:
  - "First Refactor" - Reach 100 points
  - "Corrupted" - Reach evolution stage 2
  - "Battle Hardened" - Reach evolution stage 3
  - "Merge Master" - Collect 10 Git Commits
  - "Lint Lord" - Activate Linter Shield 5 times
- Evolution stage gallery (unlock pixel art viewer)

**Files to Create**:
- `utils/storage.ts`
- `hooks/use-achievements.ts`
- `app/(game)/achievements.tsx`
- `app/(game)/gallery.tsx`

### 4.4 Performance Optimization
- Optimize sprite rendering (use native drivers)
- Object pooling for obstacles and platforms
- Lazy rendering (only render visible objects)
- 60fps target on iPhone 12 / Pixel 5
- Memory profiling and leak detection

**Phase 4 Deliverable**: Polished, deployable game

## Key Technical Decisions

### 1. Game Loop Architecture
**Choice**: Use `react-native-reanimated` worklets for 60fps game logic

**Rationale**:
- Runs on UI thread (not blocked by JS bridge)
- Shared values for real-time state updates
- Native performance for physics calculations
- Already in dependencies

**Implementation**:
```typescript
// hooks/use-game-loop.ts
import { useSharedValue, useAnimatedReaction, runOnJS } from 'react-native-reanimated';

export const useGameLoop = () => {
  const position = useSharedValue({ x: 0, y: 0 });
  const velocity = useSharedValue({ x: 200, y: 0 }); // 200px/s horizontal

  useAnimatedReaction(
    () => position.value,
    (current, previous) => {
      // 60fps game logic runs here
      const deltaTime = 1/60;
      position.value = {
        x: current.x + velocity.value.x * deltaTime,
        y: current.y + velocity.value.y * deltaTime
      };
    }
  );
};
```

### 2. Rendering Strategy
**Choice**: SVG-based pixel sprites

**Rationale**:
- Scalable across different screen densities
- Performant on React Native
- Easy to manipulate for glitch effects
- Can use react-native-svg (lightweight)

**Alternative Considered**: Canvas (react-native-skia)
- Rejected: Overkill for pixel art, adds 5MB to bundle

### 3. Physics System
**Choice**: Custom lightweight physics

**Rationale**:
- No need for full physics engine (Matter.js, Planck.js)
- Simple AABB collision sufficient
- Lower bundle size
- Full control over game feel

**Core Physics Constants**:
```typescript
export const PHYSICS = {
  GRAVITY: 800,           // px/s²
  JUMP_VELOCITY: -400,    // px/s
  TERMINAL_VELOCITY: 600, // px/s
  RUN_SPEED: 200,         // px/s (land)
  SWIM_SPEED: 120,        // px/s (ocean)
};
```

### 4. State Management
**Choice**: Reanimated shared values + React Context

**Rationale**:
- Shared values for real-time game state (position, velocity)
- React Context for UI state (score, paused, game over)
- Clear separation of concerns
- No external state library needed

### 5. Persistence
**Choice**: Expo SecureStore for high scores

**Rationale**:
- Encrypted storage
- Small data (just scores/achievements)
- Built-in to Expo
- Cross-platform

## Game Configuration

### Physics Constants
```typescript
export const GAME_CONFIG = {
  // World
  GRAVITY: 800,
  WORLD_WIDTH: 3000, // Total world width before loop
  VIEWPORT_WIDTH: 375, // iPhone standard

  // Clawd
  CLAWD_WIDTH: 32,
  CLAWD_HEIGHT: 32,
  JUMP_VELOCITY: -400,
  RUN_SPEED: 200,
  SWIM_SPEED: 120,

  // Platforms
  PLATFORM_HEIGHT: 20,
  MIN_GAP: 100,
  MAX_GAP: 250,
  MIN_PLATFORM_WIDTH: 80,
  MAX_PLATFORM_WIDTH: 200,

  // Difficulty
  SPEED_INCREASE_INTERVAL: 100, // Every 100 points
  SPEED_INCREASE_MULTIPLIER: 1.05,
  MAX_SPEED_MULTIPLIER: 2.0,

  // Evolution
  EVOLUTION_THRESHOLDS: [0, 100, 500],
};
```

### Sprite Definitions
```typescript
export const SPRITES = {
  CLAWD: {
    PRISTINE: {
      idle: 'pristine-idle',
      run: 'pristine-run',
      jump: 'pristine-jump',
      fall: 'pristine-fall',
      swim: 'pristine-swim',
    },
    CORRUPTED: {
      idle: 'corrupted-idle',
      run: 'corrupted-run',
      jump: 'corrupted-jump',
      fall: 'corrupted-fall',
      swim: 'corrupted-swim',
    },
    BATTLE_HARDENED: {
      idle: 'hardened-idle',
      run: 'hardened-run',
      jump: 'hardened-jump',
      fall: 'hardened-fall',
      swim: 'hardened-swim',
    },
  },
  OBSTACLES: {
    SEMICOLON: 'semicolon',
    BRACKET_OPEN: 'bracket-open',
    BRACKET_CLOSE: 'bracket-close',
    UNDEFINED: 'undefined-block',
  },
  POWERUPS: {
    LINTER: 'linter-shield',
    PRETTIER: 'prettier-boost',
    ESLINT: 'eslint-fix',
    GIT: 'git-commit',
  },
};
```

## Success Metrics

### Performance Targets
- **FPS**: Consistent 60fps on iPhone 12 / Pixel 5
- **Cold Start**: < 2 seconds from tap to gameplay
- **Bundle Size**: < 15MB (optimized)
- **Memory**: < 150MB RAM usage during gameplay

### User Experience
- **Controls**: One-touch, intuitive (no tutorial needed)
- **Feedback**: Instant response to tap (< 16ms)
- **Visual Clarity**: Clear evolution progression
- **Theme Integration**: Obvious code corruption theme

### Engagement
- **Session Length**: Average 3-5 minutes
- **Retention**: High score replay value
- **Achievement Completion**: All achievements unlockable

## Development Timeline

| Phase | Duration | Milestone |
|-------|----------|-----------|
| Phase 1 | Week 1 | Playable core mechanics |
| Phase 2 | Week 2 | Environments & obstacles |
| Phase 3 | Week 3 | Evolution & power-ups |
| Phase 4 | Week 4 | Polish & release |

**Total**: 4 weeks to production-ready game

## Next Steps

1. **Immediate**: Create project structure
2. **Day 1**: Implement game loop and Clawd character
3. **Day 2**: Platform generation and basic collision
4. **Day 3**: Polish Phase 1 deliverable
5. **Week 2**: Begin Phase 2 (environments)

---

## Notes

- All pixel art sprites will be 32x32 base size
- Use 5-color palette for retro aesthetic
- Haptic feedback on jump, collision, evolution
- Consider adding "Tale of the Corrupted Crab" as loading screen text
- Future: Leaderboards, daily challenges, more environments
