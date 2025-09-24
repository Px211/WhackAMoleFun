import type { Mole, MoleType } from "./stores/useWhackAMole";

export function drawGame(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  moles: Mole[],
  score: number,
  timeLeft: number,
  level: number
) {
  // Clear canvas
  ctx.clearRect(0, 0, width, height);

  // Draw background
  ctx.fillStyle = '#8fbc8f';
  ctx.fillRect(0, 0, width, height);

  // Draw grid
  const cellSize = width / 3;
  ctx.strokeStyle = '#654321';
  ctx.lineWidth = 4;

  // Draw grid lines
  for (let i = 1; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(i * cellSize, 0);
    ctx.lineTo(i * cellSize, height);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, i * cellSize);
    ctx.lineTo(width, i * cellSize);
    ctx.stroke();
  }

  // Draw holes and moles
  for (let i = 0; i < 9; i++) {
    const row = Math.floor(i / 3);
    const col = i % 3;
    const centerX = col * cellSize + cellSize / 2;
    const centerY = row * cellSize + cellSize / 2;
    const holeRadius = cellSize * 0.2;
    const moleRadius = cellSize * 0.15;

    // Draw hole
    ctx.fillStyle = '#2d1810';
    ctx.beginPath();
    ctx.arc(centerX, centerY, holeRadius, 0, Math.PI * 2);
    ctx.fill();

    // Draw hole rim
    ctx.strokeStyle = '#1a0f08';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Draw mole if visible
    const mole = moles[i];
    if (mole.visible) {
      drawMole(ctx, centerX, centerY, moleRadius, mole.type);
    }
  }
}

function drawMole(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  type: MoleType
) {
  // Mole body
  if (type === 'colorful') {
    // Create gradient for colorful mole
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
    gradient.addColorStop(0, '#ff69b4');
    gradient.addColorStop(0.5, '#00ff7f');
    gradient.addColorStop(1, '#ff4500');
    ctx.fillStyle = gradient;
  } else {
    let bodyColor = '#808080'; // Gray
    if (type === 'blue') bodyColor = '#4169e1';
    ctx.fillStyle = bodyColor;
  }
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();

  // Mole outline
  ctx.strokeStyle = '#000000';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Eyes
  ctx.fillStyle = '#000000';
  const eyeSize = radius * 0.15;
  const eyeOffsetX = radius * 0.3;
  const eyeOffsetY = -radius * 0.2;

  // Left eye
  ctx.beginPath();
  ctx.arc(x - eyeOffsetX, y + eyeOffsetY, eyeSize, 0, Math.PI * 2);
  ctx.fill();

  // Right eye
  ctx.beginPath();
  ctx.arc(x + eyeOffsetX, y + eyeOffsetY, eyeSize, 0, Math.PI * 2);
  ctx.fill();

  // Nose
  ctx.fillStyle = '#ff69b4';
  ctx.beginPath();
  ctx.arc(x, y, radius * 0.1, 0, Math.PI * 2);
  ctx.fill();

  // Score indicator
  ctx.fillStyle = '#ffffff';
  ctx.font = `bold ${radius * 0.4}px Arial`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  
  const scoreText = type === 'gray' ? '3' : type === 'blue' ? '6' : '8';
  ctx.fillText(scoreText, x, y + radius * 0.5);
  ctx.strokeStyle = '#000000';
  ctx.lineWidth = 1;
  ctx.strokeText(scoreText, x, y + radius * 0.5);
}
