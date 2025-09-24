import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";

export type GameState = 'menu' | 'playing' | 'paused' | 'gameOver';
export type MoleType = 'gray' | 'blue' | 'colorful';
export type GameResult = 'success' | 'failed' | 'completed';

export interface Mole {
  id: number;
  type: MoleType;
  visible: boolean;
  timeLeft: number;
  maxTime: number;
}

interface WhackAMoleState {
  gameState: GameState;
  gameResult: GameResult | null;
  score: number;
  level: number;
  targetScore: number;
  timeLeft: number;
  moles: Mole[];
  gameTimer: NodeJS.Timeout | null;
  moleTimer: NodeJS.Timeout | null;

  // Actions
  initializeGame: () => void;
  startGame: () => void;
  pauseGame: () => void;
  resumeGame: () => void;
  backToMenu: () => void;
  restartGame: () => void;
  hitMole: (index: number) => void;
  spawnMole: () => void;
  updateGame: () => void;
  endLevel: () => void;
}

const MOLE_SPAWN_INTERVALS = {
  gray: 1000,    // 1 second
  blue: 2000,    // 2 seconds  
  colorful: 3000 // 3 seconds
};

const MOLE_SCORES = {
  gray: 3,
  blue: 6,
  colorful: 8
};

const MOLE_DISPLAY_TIME = 2500; // 2.5 seconds - slower display

export const useWhackAMole = create<WhackAMoleState>()(
  subscribeWithSelector((set, get) => ({
    gameState: 'menu',
    gameResult: null,
    score: 0,
    level: 1,
    targetScore: 50,
    timeLeft: 30,
    moles: Array(9).fill(null).map((_, index) => ({
      id: index,
      type: 'gray' as MoleType,
      visible: false,
      timeLeft: 0,
      maxTime: MOLE_DISPLAY_TIME
    })),
    gameTimer: null,
    moleTimer: null,

    initializeGame: () => {
      set({
        gameState: 'menu',
        gameResult: null,
        score: 0,
        level: 1,
        targetScore: 50,
        timeLeft: 30,
        moles: Array(9).fill(null).map((_, index) => ({
          id: index,
          type: 'gray' as MoleType,
          visible: false,
          timeLeft: 0,
          maxTime: MOLE_DISPLAY_TIME
        }))
      });
    },

    startGame: () => {
      const state = get();
      
      // Clear existing timers
      if (state.gameTimer) clearInterval(state.gameTimer);
      if (state.moleTimer) clearInterval(state.moleTimer);

      set({ gameState: 'playing', timeLeft: 30 });

      // Game timer (1 second intervals)
      const gameTimer = setInterval(() => {
        const currentState = get();
        const newTimeLeft = currentState.timeLeft - 1;
        
        if (newTimeLeft <= 0) {
          get().endLevel();
        } else {
          set({ timeLeft: newTimeLeft });
        }
      }, 1000);

      // Mole spawning timer - slower spawning
      const moleTimer = setInterval(() => {
        get().spawnMole();
        get().updateGame();
      }, 800);

      set({ gameTimer, moleTimer });
    },

    pauseGame: () => {
      const state = get();
      if (state.gameTimer) clearInterval(state.gameTimer);
      if (state.moleTimer) clearInterval(state.moleTimer);
      set({ gameState: 'paused', gameTimer: null, moleTimer: null });
    },

    resumeGame: () => {
      get().startGame();
    },

    backToMenu: () => {
      const state = get();
      if (state.gameTimer) clearInterval(state.gameTimer);
      if (state.moleTimer) clearInterval(state.moleTimer);
      get().initializeGame();
    },

    restartGame: () => {
      const state = get();
      const currentResult = state.gameResult;
      const currentLevel = state.level;
      
      if (currentResult === 'success' && currentLevel < 3) {
        // Advance to next level
        const newLevel = currentLevel + 1;
        const newTargetScore = newLevel === 2 ? 100 : 0;
        
        set({
          level: newLevel,
          targetScore: newTargetScore,
          timeLeft: 30,
          gameResult: null,
          moles: Array(9).fill(null).map((_, index) => ({
            id: index,
            type: 'gray' as MoleType,
            visible: false,
            timeLeft: 0,
            maxTime: MOLE_DISPLAY_TIME
          }))
        });
      } else {
        // Restart from level 1
        get().initializeGame();
        set({ score: 0 });
      }
      
      get().startGame();
    },

    hitMole: (index: number) => {
      const state = get();
      const mole = state.moles[index];
      
      if (!mole.visible) return;

      const points = MOLE_SCORES[mole.type];
      const newScore = state.score + points;
      
      // Hide the hit mole
      const newMoles = [...state.moles];
      newMoles[index] = { ...mole, visible: false, timeLeft: 0 };

      set({ 
        score: newScore,
        moles: newMoles
      });
    },

    spawnMole: () => {
      const state = get();
      
      // Find available holes
      const availableHoles = state.moles
        .map((mole, index) => ({ mole, index }))
        .filter(({ mole }) => !mole.visible);

      if (availableHoles.length === 0) return;

      // Randomly select hole and mole type
      const randomHole = availableHoles[Math.floor(Math.random() * availableHoles.length)];
      
      // Determine mole type based on probability
      let moleType: MoleType = 'gray';
      const rand = Math.random();
      if (rand < 0.1) { // 10% chance for colorful (highest score)
        moleType = 'colorful';
      } else if (rand < 0.3) { // 20% chance for blue
        moleType = 'blue';
      } else { // 70% chance for gray
        moleType = 'gray';
      }

      const newMoles = [...state.moles];
      newMoles[randomHole.index] = {
        ...randomHole.mole,
        type: moleType,
        visible: true,
        timeLeft: MOLE_DISPLAY_TIME,
        maxTime: MOLE_DISPLAY_TIME
      };

      set({ moles: newMoles });
    },

    updateGame: () => {
      const state = get();
      
      // Update mole timers
      const newMoles = state.moles.map(mole => {
        if (mole.visible && mole.timeLeft > 0) {
          const newTimeLeft = mole.timeLeft - 800; // Subtract 800ms
          return {
            ...mole,
            timeLeft: newTimeLeft,
            visible: newTimeLeft > 0
          };
        }
        return mole;
      });

      set({ moles: newMoles });
    },

    endLevel: () => {
      const state = get();
      
      // Clear timers
      if (state.gameTimer) clearInterval(state.gameTimer);
      if (state.moleTimer) clearInterval(state.moleTimer);
      
      // Determine result
      let gameResult: GameResult;
      
      if (state.level === 3) {
        gameResult = 'completed';
      } else if (state.score >= state.targetScore) {
        gameResult = 'success';
      } else {
        gameResult = 'failed';
      }

      set({ 
        gameState: 'gameOver',
        gameResult,
        gameTimer: null,
        moleTimer: null
      });
    }
  }))
);

// Subscribe to time changes to end level when time runs out
useWhackAMole.subscribe(
  (state) => state.timeLeft,
  (timeLeft) => {
    if (timeLeft <= 0 && useWhackAMole.getState().gameState === 'playing') {
      useWhackAMole.getState().endLevel();
    }
  }
);
