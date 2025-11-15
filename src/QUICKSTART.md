# Lucky Guess - Quick Start Guide

## 🚀 Getting Started

Your **Lucky Guess** retro pixel-art number guessing game is ready to play! Here's everything you need to know.

## 🎮 How to Play

### Starting the Game
1. **Launch**: The game opens on the splash screen
2. **Continue**: Press any key or click anywhere to proceed to the main menu
3. **Start Game**: Click the "START GAME" button to begin

### Playing a Round
1. The computer secretly picks a number within the configured range (default: 0-100)
2. You have a limited number of guesses (default: 7)
3. Enter your guess in the input field
4. Click "SUBMIT GUESS" or press Enter
5. Receive feedback:
   - **TOO HIGH**: Your guess is above the secret number
   - **TOO LOW**: Your guess is below the secret number
   - **CORRECT**: You win!
6. Keep guessing until you find the number or run out of guesses

### Scoring
- **Score Formula**: Remaining Guesses × 10
- Example: If you guess correctly with 4 guesses remaining, your score is 40 points
- Your high score is automatically saved

## ⚙️ Customizing Your Game

### Accessing Settings
1. From the main menu, click **"SETTINGS"**
2. Adjust the following:

### Number Range
- **MIN**: Minimum possible number (default: 0)
- **MAX**: Maximum possible number (default: 100)
- Try ranges like 1-10 for quick games or 1-1000 for a challenge!

### Difficulty Levels
- **EASY** (10 guesses): Best for beginners
- **NORMAL** (7 guesses): Balanced challenge (default)
- **HARD** (5 guesses): For experienced players
- **CUSTOM**: Set your own guess limit (1-99)

### Saving Settings
1. Make your adjustments
2. Click **"SAVE SETTINGS"**
3. Your settings will apply to all new games

## 📚 Learning the Rules

Click **"HOW TO PLAY"** from the main menu to see:
- Visual explanation of game mechanics
- Feedback icon meanings
- Scoring system details
- Tips for success

## 🎯 Winning Strategies

### Binary Search Method
1. Start with the middle number of your range
2. If too high, guess the middle of the lower half
3. If too low, guess the middle of the upper half
4. Repeat until you find the number

**Example** (Range: 0-100):
- Guess 50 → Too High
- Guess 25 → Too Low
- Guess 37 → Too High
- Guess 31 → Too Low
- Guess 34 → Correct! 🎉

### Tips
- ✅ Use the "Previous Guesses" display to track your progress
- ✅ Pay attention to the visual feedback (red arrows vs blue arrows)
- ✅ Watch for the wiggling question block (means you're low on guesses!)
- ✅ Try easier difficulties first to learn patterns

## 🎨 Visual Indicators

### During Gameplay
- **Hearts**: Show remaining guesses (red = available, gray = used)
- **Question Block**: Wiggles when you have 3 or fewer guesses left
- **Red Triangle Up**: Your guess was too high
- **Blue Triangle Down**: Your guess was too low
- **Previous Guesses**: Shows your guess history

### Animations
- **Shake**: Triggers on wrong guesses
- **Bounce**: Emphasizes feedback
- **Confetti**: Celebrates your win
- **Explosion**: Marks game over

## 🔊 Sound Effects

The game includes retro 8-bit sound effects:
- **Click**: Button presses
- **Beep**: Wrong guesses
- **Coin**: Correct answer
- **Descending tones**: Game over

*Note: Sounds are generated in real-time using Web Audio API*

## 🏆 High Score System

- Your best score is automatically saved in your browser
- Persists across sessions (using localStorage)
- Displayed on win screen
- Challenge yourself to beat your record!

## 📱 Device Compatibility

**Lucky Guess** works on:
- ✅ Desktop computers
- ✅ Laptops
- ✅ Tablets
- ✅ Mobile phones
- ✅ All modern browsers

The game is fully responsive and adapts to your screen size.

## 🎮 Controls

### Keyboard
- **Any Key**: Continue from splash screen
- **Number Keys**: Enter guess
- **Enter**: Submit guess
- **Click**: All button interactions

### Touch
- **Tap**: All interactions
- **Touch keyboard**: Number entry on mobile devices

## 🌟 Special Features

### Easter Eggs
- **Question Block Wiggle**: Activates when guesses are low
- **Varied Cloud Speeds**: Creates depth effect
- **Multiple Coin Animations**: Different timing for visual interest

### Accessibility
- High contrast pixel art
- Clear visual feedback
- Large touch targets
- Keyboard support

## 🐛 Troubleshooting

### No Sound?
- Ensure device volume is up
- Check browser audio permissions
- Some browsers require user interaction before playing audio

### Settings Not Saving?
- Click "SAVE SETTINGS" before going back
- Settings persist during your session
- High scores save permanently via localStorage

### Game Feels Too Easy/Hard?
- Adjust difficulty in Settings
- Try different number ranges
- Use Custom mode for fine-tuning

## 🎊 Winning & Losing

### You Win When:
- You guess the correct number
- You receive your score (Remaining Guesses × 10)
- Confetti falls and coins spin!
- Options: Play Again or Back to Menu

### You Lose When:
- Guesses reach 0 without finding the number
- The secret number is revealed
- Options: Try Again or Back to Menu

## 💡 Pro Tips

1. **Start in the Middle**: Always guess near the center of your range
2. **Halve the Range**: Each guess should eliminate half the possibilities
3. **Track Patterns**: Use previous guesses to narrow down
4. **Practice on Easy**: Build strategy before tackling Hard mode
5. **Challenge Yourself**: Try Custom mode with very few guesses!

## 🎮 Game Modes

### Quick Game
- Range: 1-10
- Difficulty: Easy
- Perfect for: Fast rounds, testing luck

### Standard Game
- Range: 0-100
- Difficulty: Normal
- Perfect for: Balanced gameplay, most players

### Challenge Mode
- Range: 0-1000
- Difficulty: Hard
- Perfect for: Strategy testing, high scores

### Custom Mode
- Your range + Your guess limit
- Perfect for: Experimentation, unique challenges

---

## Ready to Play? 🎮✨

**Launch the game and press any key to begin your Lucky Guess adventure!**

Remember: The goal isn't just to win—it's to win with as many guesses remaining as possible for a high score!

Good luck! 🍀
