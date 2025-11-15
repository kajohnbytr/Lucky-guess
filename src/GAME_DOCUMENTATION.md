# Lucky Guess - Complete Game Documentation

## 🎮 Game Overview

**Lucky Guess** is a retro pixel-art number guessing game inspired by Super Mario Bros. aesthetics. Built with React, TypeScript, and Tailwind CSS, it brings the nostalgia of 8-bit/16-bit gaming to the web.

## 🎨 Theme & Art Style

### Visual Design
- **Style**: Retro 8-bit / 16-bit pixel art
- **Font**: Press Start 2P (pixel font)
- **Color Palette**:
  - Sky Blue: `#87CEEB` (background)
  - Bright Yellow: `#FFD700` (coins, stars, titles)
  - Red: `#FF4F4F` (buttons, accents)
  - White and black pixel outlines

### UI Elements
- **Buttons**: Mario-style brick blocks with shadow effects
- **Question Blocks**: Animated golden blocks with "?" symbol
- **Clouds**: Pixel-art clouds that drift across the screen
- **Hearts**: Pixel hearts showing remaining guesses
- **Coins**: Spinning gold coins for scoring

## 📱 Game Screens

### 1. Splash Screen
- Large "LUCKY GUESS" logo with floating animation
- Spinning coin animations
- Blinking "PRESS ANY KEY" text
- Click or press any key to continue

### 2. Main Menu
- Animated logo with floating effect
- Four main options:
  - **START GAME**: Begin a new game
  - **SETTINGS**: Configure game parameters
  - **HOW TO PLAY**: View instructions
  - **EXIT**: Close the game

### 3. Settings Screen
- **Number Range Configuration**:
  - Minimum number (default: 0)
  - Maximum number (default: 100)
- **Difficulty Modes**:
  - **Easy**: 10 guesses
  - **Normal**: 7 guesses (default)
  - **Hard**: 5 guesses
  - **Custom**: User-defined guess count
- Current settings preview
- Save and Back buttons

### 4. How to Play Screen
- Visual instructions with pixel icons
- Four main rules explained:
  1. Computer selects a random number
  2. Limited guesses based on difficulty
  3. Feedback system (Too High/Too Low/Correct)
  4. Score calculation (Remaining Guesses × 10)

### 5. Gameplay Screen
- **Top Bar**: Score display and remaining guesses counter
- **Center**: Animated question block (wiggles when low on guesses)
- **Hearts Display**: Visual representation of remaining guesses
- **Feedback Area**: Shows hints after each guess
- **Input Field**: Number input with range reminder
- **Previous Guesses**: History of all guesses made
- **Animations**:
  - Arrow up (Too High) - red triangle bouncing
  - Arrow down (Too Low) - blue triangle bouncing
  - Shake effect on wrong guesses

### 6. Win Screen
- **Animations**:
  - Falling confetti particles
  - Bouncing stars
  - Spinning coins
- "YOU GOT IT!" message with shadow effects
- Score display with coin icon
- The correct number revealed
- **Options**:
  - Play Again
  - Back to Menu

### 7. Game Over Screen
- Darkened background overlay
- Explosive burst animation
- "GAME OVER!" in bold pixel text
- The correct number revealed
- Score: 0 displayed
- **Options**:
  - Try Again
  - Back to Menu

## 🎮 Game Logic & Flow

### Game Flow
```
Splash Screen → Main Menu → Settings/How to Play/Start Game
                              ↓
                         Gameplay Screen
                              ↓
                    Win Screen / Game Over Screen
                              ↓
                         Main Menu
```

### Core Mechanics

#### Number Generation
- Random number generated within configured range
- Inclusive of min and max values
- Changes with each new game

#### Guessing System
1. Player enters a number
2. Validation checks:
   - Is it a valid number?
   - Is it within the configured range?
3. Comparison with secret number:
   - **Match**: Win condition triggered
   - **Too High**: Display feedback, reduce guesses
   - **Too Low**: Display feedback, reduce guesses
   - **Invalid**: Error message, no guess reduction

#### Scoring System
```javascript
score = remaining_guesses × 10
```
- Maximum score depends on difficulty
- Easy (10 guesses): Max 90 points
- Normal (7 guesses): Max 60 points
- Hard (5 guesses): Max 40 points

#### High Score
- Persisted in browser localStorage
- Automatically saved when beaten
- Displayed across sessions

## 🔊 Sound Effects

All sound effects are generated using Web Audio API:

1. **Coin Sound** (Win): Rising tone, celebratory
2. **Error Beep** (Wrong Guess): Square wave, short duration
3. **Click Sound** (Button Press): Quick beep
4. **Game Over Sound**: Descending tones, dramatic

## ⭐ Features

### Core Features
- ✅ Fully functional number guessing game
- ✅ Adjustable difficulty settings
- ✅ Custom number range configuration
- ✅ High score persistence
- ✅ Responsive design (works on mobile and desktop)
- ✅ Retro pixel-art aesthetic
- ✅ Smooth animations and transitions
- ✅ Sound effects for all actions
- ✅ Guess history tracking

### Animations
- Floating logo on menu screens
- Spinning coins
- Drifting clouds in background
- Wiggling question block (low guesses)
- Shake effects on wrong guesses
- Bounce effects on feedback
- Confetti on win
- Burst explosion on game over
- Smooth screen transitions

### Visual Feedback
- Color-coded hints (red for high, blue for low)
- Animated arrows
- Heart-based guess counter
- Previous guesses display
- Progress indicators

## 🎯 Technical Implementation

### Component Structure
```
App.tsx (Main game controller)
├── SplashScreen.tsx
├── MainMenu.tsx
├── SettingsScreen.tsx
├── HowToPlayScreen.tsx
├── GameplayScreen.tsx
├── WinScreen.tsx
├── GameOverScreen.tsx
└── Shared Components
    ├── PixelButton.tsx
    ├── PixelCloud.tsx
    └── soundEffects.ts
```

### State Management
- **GameScreen**: Tracks current screen
- **GameSettings**: Stores difficulty and range
- **GameState**: Manages secret number, guesses, score

### Styling Approach
- Tailwind CSS for layout and utilities
- Custom pixel-art CSS for visual effects
- Press Start 2P font for authentic retro feel
- Image rendering optimized for pixel-perfect graphics

## 🎮 How to Play

1. **Launch** the game - you'll see the splash screen
2. **Press any key** to continue to the main menu
3. **Configure settings** (optional) to adjust difficulty
4. **Start Game** to begin
5. **Enter your guess** in the number field
6. **Submit** and receive feedback
7. **Adjust your guess** based on hints
8. **Win** by guessing correctly or **lose** when guesses run out
9. **Play again** or return to menu

## 🏆 Tips & Strategies

- **Binary Search**: Start with the middle number of your range
- **Track Guesses**: Use the previous guesses display to narrow down
- **Easy Mode**: Good for learning the range
- **Hard Mode**: Challenge yourself with limited attempts
- **Custom Range**: Try smaller ranges for faster games

## 🎨 Easter Eggs

- Question block wiggles when you have 3 or fewer guesses remaining
- High score persists across browser sessions
- Multiple animation speeds on coins for dynamic feel
- Cloud speeds vary for depth perception

## 📝 Game Design Philosophy

**Lucky Guess** combines nostalgia with modern web technologies to create an engaging, accessible gaming experience. The pixel-art aesthetic evokes the golden age of gaming while maintaining smooth, contemporary animations and responsive design.

The game is designed to be:
- **Intuitive**: Easy to understand, hard to master
- **Rewarding**: Immediate feedback and scoring system
- **Accessible**: Works on all devices and screen sizes
- **Nostalgic**: Authentic retro aesthetic and sound design
- **Engaging**: Multiple difficulty levels for replay value

---

**Enjoy playing Lucky Guess!** 🎮✨
