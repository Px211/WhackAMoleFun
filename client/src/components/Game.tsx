import { useEffect } from "react";
import { useWhackAMole } from "../lib/stores/useWhackAMole";
import { useAudio } from "../lib/stores/useAudio";
import MainMenu from "./MainMenu";
import GameCanvas from "./GameCanvas";
import GameUI from "./GameUI";
import PauseMenu from "./PauseMenu";
import GameOverScreen from "./GameOverScreen";

export default function Game() {
  const { gameState, initializeGame } = useWhackAMole();
  const { backgroundMusic, isMuted } = useAudio();

  useEffect(() => {
    initializeGame();
  }, [initializeGame]);

  // Handle background music
  useEffect(() => {
    if (backgroundMusic) {
      if (gameState === 'playing' && !isMuted) {
        backgroundMusic.play().catch(console.log);
      } else {
        backgroundMusic.pause();
      }
    }
  }, [backgroundMusic, gameState, isMuted]);

  return (
    <div className="relative w-full h-full bg-gradient-to-b from-green-400 to-green-600">
      {gameState === 'menu' && <MainMenu />}
      
      {gameState === 'playing' && (
        <>
          <GameCanvas />
          <GameUI />
        </>
      )}
      
      {gameState === 'paused' && <PauseMenu />}
      {gameState === 'gameOver' && <GameOverScreen />}
    </div>
  );
}
