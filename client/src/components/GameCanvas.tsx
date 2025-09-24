import { useEffect, useRef, useCallback } from "react";
import { useWhackAMole } from "../lib/stores/useWhackAMole";
import { useAudio } from "../lib/stores/useAudio";
import { drawGame } from "../lib/gameLogic";

export default function GameCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { 
    moles, 
    hitMole, 
    timeLeft, 
    score, 
    level, 
    gameState 
  } = useWhackAMole();
  const { playHit } = useAudio();

  // Handle canvas click
  const handleCanvasClick = useCallback((event: React.MouseEvent<HTMLCanvasElement>) => {
    if (gameState !== 'playing') return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    // Scale coordinates to canvas size
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const canvasX = x * scaleX;
    const canvasY = y * scaleY;

    // Check if click hits any visible mole
    const cellSize = canvas.width / 3;
    const moleRadius = cellSize * 0.15;

    for (let i = 0; i < moles.length; i++) {
      if (!moles[i].visible) continue;

      const row = Math.floor(i / 3);
      const col = i % 3;
      const moleCenterX = col * cellSize + cellSize / 2;
      const moleCenterY = row * cellSize + cellSize / 2;

      const distance = Math.sqrt(
        Math.pow(canvasX - moleCenterX, 2) + Math.pow(canvasY - moleCenterY, 2)
      );

      if (distance <= moleRadius) {
        hitMole(i);
        playHit();
        break;
      }
    }
  }, [gameState, moles, hitMole, playHit]);

  // Game render loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const animate = () => {
      drawGame(ctx, canvas.width, canvas.height, moles, score, timeLeft, level);
      if (gameState === 'playing') {
        requestAnimationFrame(animate);
      }
    };

    animate();
  }, [moles, score, timeLeft, level, gameState]);

  // Resize canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const updateSize = () => {
      const container = canvas.parentElement;
      if (container) {
        const size = Math.min(container.clientWidth, container.clientHeight) * 0.8;
        canvas.width = size;
        canvas.height = size;
      }
    };

    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  return (
    <div className="flex items-center justify-center w-full h-full p-4">
      <canvas
        ref={canvasRef}
        onClick={handleCanvasClick}
        className="border-4 border-brown-600 rounded-lg shadow-2xl cursor-crosshair bg-green-200"
        style={{ maxWidth: '600px', maxHeight: '600px' }}
      />
    </div>
  );
}
