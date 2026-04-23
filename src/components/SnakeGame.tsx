/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { Trophy, RefreshCw, Zap, Disc } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Point {
  x: number;
  y: number;
}

const GRID_SIZE = 20;
const INITIAL_SNAKE: Point[] = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION: Point = { x: 1, y: 0 };
const GAME_SPEED = 100;

export function SnakeGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);
  const nextDirection = useRef<Point>(INITIAL_DIRECTION);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      if (!currentSnake.some(s => s.x === newFood.x && s.y === newFood.y)) {
        break;
      }
    }
    setFood(newFood);
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    nextDirection.current = INITIAL_DIRECTION;
    setScore(0);
    setGameOver(false);
    setGameStarted(true);
    generateFood(INITIAL_SNAKE);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (direction.y === 0) nextDirection.current = { x: 0, y: -1 };
          break;
        case 'ArrowDown':
          if (direction.y === 0) nextDirection.current = { x: 0, y: 1 };
          break;
        case 'ArrowLeft':
          if (direction.x === 0) nextDirection.current = { x: -1, y: 0 };
          break;
        case 'ArrowRight':
          if (direction.x === 0) nextDirection.current = { x: 1, y: 0 };
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    if (!gameStarted || gameOver) return;

    const moveSnake = () => {
      setSnake(prevSnake => {
        const head = prevSnake[0];
        const newHead = {
          x: (head.x + nextDirection.current.x + GRID_SIZE) % GRID_SIZE,
          y: (head.y + nextDirection.current.y + GRID_SIZE) % GRID_SIZE,
        };

        if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          setGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];
        setDirection(nextDirection.current);

        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => s + 10);
          generateFood(newSnake);
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    const interval = setInterval(moveSnake, GAME_SPEED);
    return () => clearInterval(interval);
  }, [gameStarted, gameOver, food, generateFood]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = canvas.width / GRID_SIZE;

    // Clear background
    ctx.fillStyle = '#0a0a0c';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 0.5;
    for (let i = 0; i < GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * size, 0);
      ctx.lineTo(i * size, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * size);
      ctx.lineTo(canvas.width, i * size);
      ctx.stroke();
    }

    // Draw Food
    ctx.fillStyle = '#ff00ff'; // Neon Magenta
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#ff00ff';
    ctx.beginPath();
    ctx.roundRect(food.x * size + 2, food.y * size + 2, size - 4, size - 4, 4);
    ctx.fill();
    ctx.shadowBlur = 0;

    // Draw Snake
    snake.forEach((segment, i) => {
      const isHead = i === 0;
      ctx.fillStyle = isHead ? '#00f2ff' : 'rgba(0, 242, 255, 0.6)'; // Neon Cyan
      if (isHead) {
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#00f2ff';
      }
      ctx.beginPath();
      ctx.roundRect(segment.x * size + 1, segment.y * size + 1, size - 2, size - 2, 4);
      ctx.fill();
      ctx.shadowBlur = 0;
    });
  }, [snake, food]);

  return (
    <div className="flex flex-col items-center gap-6 p-8 glass-surface rounded-3xl neon-border">
      <div className="flex justify-between w-full items-center px-2">
        <div className="flex items-center gap-3">
          <Zap className="text-neon-cyan/80" size={20} />
          <h2 className="text-xl font-bold tracking-tight uppercase">Cyber Snake</h2>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex flex-col items-end">
            <span className="text-[10px] font-mono uppercase text-white/40 tracking-widest leading-none">Score</span>
            <span className="text-3xl font-mono font-bold text-neon-cyan tabular-nums leading-none">
              {score.toString().padStart(4, '0')}
            </span>
          </div>
          <Trophy className="text-neon-cyan/40" size={24} />
        </div>
      </div>

      <div className="relative group">
        <canvas
          ref={canvasRef}
          width={400}
          height={400}
          className="rounded-xl border border-white/5 overflow-hidden bg-cyber-dark"
        />

        <AnimatePresence>
          {(!gameStarted || gameOver) && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm rounded-xl p-6 text-center"
            >
              <h3 className="text-4xl font-bold capitalize tracking-tighter mb-2">
                {gameOver ? 'Neural Failure' : 'Ready to Run?'}
              </h3>
              <p className="text-white/60 mb-8 text-sm max-w-[240px] leading-relaxed">
                {gameOver 
                  ? `Your memory stream collapsed at ${score} points.` 
                  : 'Jack into the grid. Use Arrow Keys to navigate the digital waste.'}
              </p>
              <button
                onClick={resetGame}
                className="flex items-center gap-3 bg-neon-cyan text-black px-10 py-4 rounded-full font-bold uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-[0_0_30px_rgba(0,242,255,0.4)]"
              >
                <RefreshCw size={22} className={gameStarted ? 'animate-spin' : ''} />
                <span className="text-lg tracking-tighter">{gameOver ? 'Reboot' : 'Initiate'}</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="w-full px-2">
        <div className="text-[11px] font-bold font-mono text-white/80 uppercase tracking-widest mb-2 border-b border-white/5 pb-1 w-fit">
          Snake Game
        </div>
        <div className="flex justify-between text-[10px] font-mono text-white/40 uppercase tracking-[0.2em]">
          <span>Grid: 20x20</span>
          <span>Speed: {GAME_SPEED}ms</span>
          <span>Status: {gameOver ? 'Disconnected' : gameStarted ? 'Linked' : 'Standby'}</span>
        </div>
      </div>
    </div>
  );
}
