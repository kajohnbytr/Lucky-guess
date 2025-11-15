import { useState, useEffect } from 'react';
import SplashScreen from './components/SplashScreen';
import MainMenu from './components/MainMenu';
import SettingsScreen from './components/SettingsScreen';
import HowToPlayScreen from './components/HowToPlayScreen';
import GameplayScreen from './components/GameplayScreen';
import WinScreen from './components/WinScreen';
import GameOverScreen from './components/GameOverScreen';
import PixelCloud from './components/PixelCloud';

export type GameScreen = 'splash' | 'menu' | 'settings' | 'howToPlay' | 'gameplay' | 'win' | 'gameOver';

export type Difficulty = 'easy' | 'normal' | 'hard' | 'custom';

export interface GameSettings {
  minNumber: number;
  maxNumber: number;
  difficulty: Difficulty;
  maxGuesses: number;
}

export interface GameState {
  secretNumber: number;
  guessesRemaining: number;
  guessHistory: number[];
  score: number;
  highScore: number;
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<GameScreen>('splash');
  const [settings, setSettings] = useState<GameSettings>({
    minNumber: 0,
    maxNumber: 100,
    difficulty: 'normal',
    maxGuesses: 7
  });
  const [gameState, setGameState] = useState<GameState>({
    secretNumber: 0,
    guessesRemaining: 7,
    guessHistory: [],
    score: 0,
    highScore: 0
  });

  // Load high score from localStorage
  useEffect(() => {
    const savedHighScore = localStorage.getItem('luckyGuessHighScore');
    if (savedHighScore) {
      setGameState(prev => ({ ...prev, highScore: parseInt(savedHighScore) }));
    }
  }, []);

  const startGame = () => {
    const newSecretNumber = Math.floor(Math.random() * (settings.maxNumber - settings.minNumber + 1)) + settings.minNumber;
    setGameState({
      secretNumber: newSecretNumber,
      guessesRemaining: settings.maxGuesses,
      guessHistory: [],
      score: 0,
      highScore: gameState.highScore
    });
    setCurrentScreen('gameplay');
  };

  const makeGuess = (guess: number) => {
    const newGuessesRemaining = gameState.guessesRemaining - 1;
    const newGuessHistory = [...gameState.guessHistory, guess];
    
    if (guess === gameState.secretNumber) {
      // Win - calculate score based on guesses BEFORE the final correct one
      const newScore = gameState.guessesRemaining * 10;
      const newHighScore = Math.max(gameState.highScore, newScore);
      
      if (newHighScore > gameState.highScore) {
        localStorage.setItem('luckyGuessHighScore', newHighScore.toString());
      }
      
      setGameState({
        ...gameState,
        guessesRemaining: newGuessesRemaining,
        guessHistory: newGuessHistory,
        score: newScore,
        highScore: newHighScore
      });
      
      // Small delay before transitioning to win screen to let the final guess register
      setTimeout(() => {
        setCurrentScreen('win');
      }, 100);
    } else if (newGuessesRemaining <= 0) {
      // Game over
      setGameState({
        ...gameState,
        guessesRemaining: 0,
        guessHistory: newGuessHistory
      });
      
      // Small delay before transitioning to game over screen
      setTimeout(() => {
        setCurrentScreen('gameOver');
      }, 100);
    } else {
      // Continue playing
      setGameState({
        ...gameState,
        guessesRemaining: newGuessesRemaining,
        guessHistory: newGuessHistory
      });
    }
  };

  const updateSettings = (newSettings: GameSettings) => {
    setSettings(newSettings);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#87CEEB]">
      {/* Animated background clouds */}
      <PixelCloud delay={0} duration={20} yPosition="10%" />
      <PixelCloud delay={5} duration={25} yPosition="30%" />
      <PixelCloud delay={10} duration={30} yPosition="60%" />
      <PixelCloud delay={15} duration={22} yPosition="80%" />

      {/* Main content */}
      <div className="relative z-10">
        {currentScreen === 'splash' && (
          <SplashScreen onContinue={() => setCurrentScreen('menu')} />
        )}
        
        {currentScreen === 'menu' && (
          <MainMenu
            onStartGame={startGame}
            onSettings={() => setCurrentScreen('settings')}
            onHowToPlay={() => setCurrentScreen('howToPlay')}
            onExit={() => window.close()}
          />
        )}
        
        {currentScreen === 'settings' && (
          <SettingsScreen
            settings={settings}
            onSave={updateSettings}
            onBack={() => setCurrentScreen('menu')}
          />
        )}
        
        {currentScreen === 'howToPlay' && (
          <HowToPlayScreen onBack={() => setCurrentScreen('menu')} />
        )}
        
        {currentScreen === 'gameplay' && (
          <GameplayScreen
            settings={settings}
            gameState={gameState}
            onGuess={makeGuess}
            onBackToMenu={() => setCurrentScreen('menu')}
          />
        )}
        
        {currentScreen === 'win' && (
          <WinScreen
            secretNumber={gameState.secretNumber}
            score={gameState.score}
            onPlayAgain={startGame}
            onBackToMenu={() => setCurrentScreen('menu')}
          />
        )}
        
        {currentScreen === 'gameOver' && (
          <GameOverScreen
            secretNumber={gameState.secretNumber}
            onTryAgain={startGame}
            onBackToMenu={() => setCurrentScreen('menu')}
          />
        )}
      </div>
    </div>
  );
}