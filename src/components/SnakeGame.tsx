/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef, useCallback } from 'react';
import { Trophy, RefreshCw, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Point, GameState, GameStatus } from '../types';

const GRID_SIZE = 20;
const CELL_SIZE = 20;
const INITIAL_SPEED = 150;
const SPEED_INCREMENT = 2;

const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];

export default function SnakeGame() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [gameState, setGameState] = useState<GameState>({
    snake: INITIAL_SNAKE,
    food: { x: 5, y: 5 },
    direction: { x: 0, y: -1 },
    score: 0,
    status: 'IDLE',
    highScore: 0,
  });
  const [speed, setSpeed] = useState(INITIAL_SPEED);
  const lastUpdate = useRef(0);

  const generateFood = useCallback((snake: Point[]): Point => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      if (!snake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setGameState(prev => ({
      ...prev,
      snake: INITIAL_SNAKE,
      food: generateFood(INITIAL_SNAKE),
      direction: { x: 0, y: -1 },
      score: 0,
      status: 'PLAYING',
    }));
    setSpeed(INITIAL_SPEED);
  };

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    switch (e.key) {
      case 'ArrowUp':
        if (gameState.direction.y !== 1) setGameState(prev => ({ ...prev, direction: { x: 0, y: -1 } }));
        break;
      case 'ArrowDown':
        if (gameState.direction.y !== -1) setGameState(prev => ({ ...prev, direction: { x: 0, y: 1 } }));
        break;
      case 'ArrowLeft':
        if (gameState.direction.x !== 1) setGameState(prev => ({ ...prev, direction: { x: -1, y: 0 } }));
        break;
      case 'ArrowRight':
        if (gameState.direction.x !== -1) setGameState(prev => ({ ...prev, direction: { x: 1, y: 0 } }));
        break;
    }
  }, [gameState.direction]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const moveSnake = useCallback(() => {
    if (gameState.status !== 'PLAYING') return;

    setGameState(prev => {
      const newHead = {
        x: (prev.snake[0].x + prev.direction.x + GRID_SIZE) % GRID_SIZE,
        y: (prev.snake[0].y + prev.direction.y + GRID_SIZE) % GRID_SIZE,
      };

      // Collision with self
      if (prev.snake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        return { 
          ...prev, 
          status: 'GAME_OVER',
          highScore: Math.max(prev.score, prev.highScore)
        };
      }

      const newSnake = [newHead, ...prev.snake];
      
      // Check if ate food
      if (newHead.x === prev.food.x && newHead.y === prev.food.y) {
        const nextScore = prev.score + 10;
        setSpeed(s => Math.max(50, s - SPEED_INCREMENT));
        return {
          ...prev,
          snake: newSnake,
          food: generateFood(newSnake),
          score: nextScore,
        };
      }

      newSnake.pop();
      return { ...prev, snake: newSnake };
    });
  }, [gameState.status, generateFood]);

  // Game Loop
  useEffect(() => {
    let timer: number;
    const loop = (time: number) => {
      if (time - lastUpdate.current > speed) {
        moveSnake();
        lastUpdate.current = time;
      }
      timer = requestAnimationFrame(loop);
    };
    timer = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(timer);
  }, [speed, moveSnake]);

  // Render
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear background
    ctx.fillStyle = '#050505';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw Grid (subtle)
    ctx.strokeStyle = 'rgba(0, 243, 255, 0.05)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * CELL_SIZE, 0);
      ctx.lineTo(i * CELL_SIZE, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * CELL_SIZE);
      ctx.lineTo(canvas.width, i * CELL_SIZE);
      ctx.stroke();
    }

    // Draw Snake
    gameState.snake.forEach((segment, i) => {
      const opacity = Math.max(0.3, 1 - i / gameState.snake.length);
      ctx.shadowBlur = i === 0 ? 15 : 5;
      ctx.shadowColor = i === 0 ? '#ff00ff' : '#00f3ff';
      
      if (i === 0) {
        ctx.fillStyle = '#ff00ff'; // Head is magenta
      } else {
        ctx.fillStyle = `rgba(0, 243, 255, ${opacity})`; // Tail is cyan
      }
      
      ctx.fillRect(
        segment.x * CELL_SIZE + 1,
        segment.y * CELL_SIZE + 1,
        CELL_SIZE - 2,
        CELL_SIZE - 2
      );
    });

    // Draw Food
    ctx.shadowBlur = 20;
    ctx.shadowColor = '#f3ff00';
    ctx.fillStyle = '#f3ff00';
    ctx.beginPath();
    ctx.arc(
      gameState.food.x * CELL_SIZE + CELL_SIZE / 2,
      gameState.food.y * CELL_SIZE + CELL_SIZE / 2,
      CELL_SIZE / 3,
      0,
      Math.PI * 2
    );
    ctx.fill();

    // Reset shadow
    ctx.shadowBlur = 0;
  }, [gameState]);

  return (
    <div className="flex flex-col items-center gap-6 p-8 border-2 border-neon-cyan/30 bg-black/40 backdrop-blur-xl relative">
      {/* Glitch Frame Decorations */}
      <div className="absolute -top-1 -left-1 w-8 h-8 border-t-2 border-l-2 border-neon-magenta"></div>
      <div className="absolute -top-1 -right-1 w-8 h-8 border-t-2 border-r-2 border-neon-magenta"></div>
      <div className="absolute -bottom-1 -left-1 w-8 h-8 border-b-2 border-l-2 border-neon-magenta"></div>
      <div className="absolute -bottom-1 -right-1 w-8 h-8 border-b-2 border-r-2 border-neon-magenta"></div>

      <div className="w-full flex justify-between items-center px-4 mb-2">
        <div className="flex flex-col">
          <span className="text-[10px] text-neon-magenta font-pixel uppercase opacity-70">Score</span>
          <span className="text-2xl font-pixel text-neon-cyan drop-shadow-[0_0_8px_#00f3ff]">
            {gameState.score.toString().padStart(4, '0')}
          </span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[10px] text-neon-magenta font-pixel uppercase opacity-70">Best</span>
          <span className="text-2xl font-pixel text-neon-yellow drop-shadow-[0_0_8px_#f3ff00]">
            {gameState.highScore.toString().padStart(4, '0')}
          </span>
        </div>
      </div>

      <div className="relative group">
        <canvas
          ref={canvasRef}
          width={GRID_SIZE * CELL_SIZE}
          height={GRID_SIZE * CELL_SIZE}
          className="neon-border cursor-none"
        />

        <AnimatePresence>
          {gameState.status !== 'PLAYING' && (
            <motion.div
              initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
              animate={{ opacity: 1, backdropFilter: 'blur(4px)' }}
              exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 z-20"
            >
              <motion.h1 
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="text-4xl font-pixel text-neon-magenta glitch-text mb-8"
                data-text={gameState.status === 'IDLE' ? 'START_SIM' : 'SYSTEM_FAILURE'}
              >
                {gameState.status === 'IDLE' ? 'START_SIM' : 'GAME_OVER'}
              </motion.h1>

              <button
                onClick={resetGame}
                className="flex items-center gap-2 px-8 py-3 bg-neon-cyan/20 border-2 border-neon-cyan text-neon-cyan font-pixel hover:bg-neon-cyan hover:text-black transition-all group overflow-hidden relative"
              >
                <div className="absolute inset-0 bg-neon-cyan translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                <span className="relative z-10 flex items-center gap-3">
                  {gameState.status === 'IDLE' ? <Zap size={18} /> : <RefreshCw size={18} />}
                  {gameState.status === 'IDLE' ? 'INITIALIZE' : 'REBOOT'}
                </span>
              </button>
              
              {gameState.status === 'IDLE' && (
                <p className="mt-6 text-[10px] text-neon-cyan/50 font-mono tracking-widest animate-pulse">
                   USE_ARROW_KEYS_TO_NAVIGATE_THE_VOID
                </p>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="w-full h-1 bg-neon-cyan/10 relative mt-4">
        <motion.div 
          animate={{ scaleX: [1, 1.2, 1] }} 
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute inset-0 bg-neon-magenta/20 blur-sm"
        />
      </div>
    </div>
  );
}
