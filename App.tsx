
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { HammerCursor } from './components/HammerCursor';
import { GameCell } from './components/GameCell';
import { BackgroundDecorations } from './components/BackgroundDecorations';
import { GAME_CONFIG, ASSETS } from './constants';
import { EntityType, GridCell } from './types';
import { playSound, initAudio } from './utils/audio';

const getHighScore = () => {
  const stored = localStorage.getItem('krol_highscore');
  return stored ? parseInt(stored, 10) : 0;
};

type GamePhase = 'MENU' | 'PLAYING' | 'GAMEOVER';

const App: React.FC = () => {
  // Game State
  const [phase, setPhase] = useState<GamePhase>('MENU');
  const [grid, setGrid] = useState<GridCell[]>(
    Array.from({ length: GAME_CONFIG.GRID_SIZE }, (_, i) => ({
      id: i,
      type: EntityType.EMPTY,
      isVisible: false,
      spawnTime: 0,
      key: 0
    }))
  );
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_CONFIG.GAME_DURATION);
  const [highScore, setHighScore] = useState(getHighScore());
  const [isClicking, setIsClicking] = useState(false);
  const [screenShake, setScreenShake] = useState(false);

  // Refs for loop
  const lastSpawnTime = useRef<number>(0);
  const requestRef = useRef<number>();

  // Handle High Score
  useEffect(() => {
    if (score > highScore) {
      setHighScore(score);
      localStorage.setItem('krol_highscore', score.toString());
    }
  }, [score, highScore]);

  // Start Game
  const startGame = () => {
    initAudio(); // Initialize audio context on user gesture
    playSound('start');
    setScore(0);
    setTimeLeft(GAME_CONFIG.GAME_DURATION);
    setPhase('PLAYING');
    setGrid(prev => prev.map(cell => ({ ...cell, type: EntityType.EMPTY, isVisible: false })));
    lastSpawnTime.current = performance.now();
  };

  const returnToMenu = () => {
    setPhase('MENU');
    playSound('start');
  };

  // Main Game Loop
  const gameLoop = useCallback((time: number) => {
    if (phase !== 'PLAYING') return;

    // Difficulty Calculation
    // Progress: 0 (start) to 1 (end)
    const progress = Math.min(1, 1 - (timeLeft / GAME_CONFIG.GAME_DURATION));
    
    // Spawn Interval decreases (More frequent)
    const currentSpawnInterval = Math.max(
      GAME_CONFIG.MIN_SPAWN_INTERVAL, 
      GAME_CONFIG.INITIAL_SPAWN_INTERVAL - (progress * (GAME_CONFIG.INITIAL_SPAWN_INTERVAL - GAME_CONFIG.MIN_SPAWN_INTERVAL))
    );

    // Stay Duration decreases (Faster disappearance)
    const currentStayDuration = Math.max(
      GAME_CONFIG.MIN_STAY_DURATION, 
      GAME_CONFIG.INITIAL_STAY_DURATION - (progress * (GAME_CONFIG.INITIAL_STAY_DURATION - GAME_CONFIG.MIN_STAY_DURATION))
    );

    // Max active moles increases with difficulty
    const maxActive = 1 + Math.floor(progress * 3); // 1 -> 4

    setGrid(prevGrid => {
      const activeCount = prevGrid.filter(c => c.isVisible).length;
      const now = performance.now();
      let newGrid = [...prevGrid];

      // 1. Hide expired entities
      newGrid = newGrid.map(cell => {
        if (cell.isVisible && now - cell.spawnTime > currentStayDuration) {
          return { ...cell, isVisible: false, type: EntityType.EMPTY };
        }
        return cell;
      });

      // 2. Spawn new entities
      if (activeCount < maxActive && now - lastSpawnTime.current > currentSpawnInterval) {
        const emptyIndices = newGrid
          .map((c, i) => (!c.isVisible ? i : -1))
          .filter(i => i !== -1);

        if (emptyIndices.length > 0) {
          const randomIndex = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
          
          // Pill probability increases slightly over time, but capped
          const pillChance = Math.min(0.4, 0.15 + (progress * 0.2)); 
          const type = Math.random() < pillChance ? EntityType.PILL : EntityType.KROL;

          newGrid[randomIndex] = {
            ...newGrid[randomIndex],
            type,
            isVisible: true,
            spawnTime: now,
            key: now
          };
          playSound('spawn'); // Sound effect
          lastSpawnTime.current = now;
        }
      }
      return newGrid;
    });

    requestRef.current = requestAnimationFrame(gameLoop);
  }, [phase, timeLeft]);

  // Timer Effect
  useEffect(() => {
    if (phase !== 'PLAYING') return;
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          setPhase('GAMEOVER');
          playSound('gameover');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [phase]);

  // Loop management
  useEffect(() => {
    if (phase === 'PLAYING') {
      requestRef.current = requestAnimationFrame(gameLoop);
    }
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [phase, gameLoop]);

  // Mouse Listeners
  useEffect(() => {
    const handleDown = () => setIsClicking(true);
    const handleUp = () => setIsClicking(false);
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);
    return () => {
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
    };
  }, []);

  const handleWhack = (id: number) => {
    if (phase !== 'PLAYING') return;

    setGrid(prev => {
      const cell = prev[id];
      if (!cell.isVisible) return prev;

      let scoreDelta = 0;
      if (cell.type === EntityType.KROL) {
        scoreDelta = GAME_CONFIG.POINTS_KROL;
        playSound('hit');
      } else if (cell.type === EntityType.PILL) {
        scoreDelta = GAME_CONFIG.POINTS_PILL;
        triggerShake();
        playSound('damage');
      }

      if (scoreDelta !== 0) {
        setScore(s => Math.max(0, s + scoreDelta));
      }

      // Hide immediately on whack
      const newGrid = [...prev];
      newGrid[id] = { ...cell, isVisible: false, type: EntityType.EMPTY };
      return newGrid;
    });
  };

  const triggerShake = () => {
    setScreenShake(true);
    setTimeout(() => setScreenShake(false), 300);
  };

  return (
    <div className={`min-h-screen flex flex-col items-center justify-center bg-[#8cc63f] relative overflow-hidden ${screenShake ? 'animate-shake' : ''}`}>
      <BackgroundDecorations />
      <HammerCursor isClicking={isClicking} />

      {/* Main Game Interface - Always rendered but conditionally interactive/visible */}
      <div className={`transition-all duration-500 ${phase === 'MENU' ? 'scale-90 opacity-0 blur-sm absolute' : 'scale-100 opacity-100'}`}>
        {/* Title & HUD */}
        <div className="z-10 w-full max-w-lg px-4 flex justify-between items-end mb-8 text-white drop-shadow-lg select-none">
          <div className="flex flex-col">
            <span className="text-sm font-bold opacity-80">BEST: {highScore}</span>
            <span className="text-6xl font-black tracking-tighter" style={{ textShadow: '4px 4px 0px rgba(0,0,0,0.2)' }}>{score}</span>
          </div>
          
          <div className="flex flex-col items-end">
            <span className="text-sm font-bold opacity-80">TIME</span>
            <span className={`text-6xl font-black tracking-tighter ${timeLeft <= 10 ? 'text-red-500 animate-pulse' : ''}`} style={{ textShadow: '4px 4px 0px rgba(0,0,0,0.2)' }}>
              {timeLeft}
            </span>
          </div>
        </div>

        {/* Game Board Surface */}
        <div className="z-10 relative bg-[#77b036] p-4 sm:p-6 rounded-[30px] shadow-[0_20px_0_rgba(0,0,0,0.15)] border-4 border-[#6a9e2d]">
          {/* Subtle noise/texture for the grass field */}
          <div className="absolute inset-0 rounded-[26px] opacity-20 pointer-events-none" style={{ backgroundImage: `url(${ASSETS.DECO.GRASS})`, backgroundSize: '100px' }}></div>
          
          <div className="grid grid-cols-3 gap-3 sm:gap-6 w-[300px] h-[300px] sm:w-[450px] sm:h-[450px] relative z-10">
            {grid.map((cell) => (
              <GameCell key={cell.id} cell={cell} onWhack={handleWhack} />
            ))}
          </div>
        </div>
      </div>

      {/* MENU SCREEN */}
      {phase === 'MENU' && (
         <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm animate-pop">
           <div className="flex flex-col items-center">
              <h1 className="text-6xl sm:text-8xl font-black text-white drop-shadow-[0_8px_0_rgba(0,0,0,0.2)] tracking-widest -rotate-3 mb-8 text-center leading-tight stroke-black">
                KROL<br/>
                <span className="text-[#3e2723] text-5xl sm:text-7xl">KASTRULYA_</span>
              </h1>
              
              <div className="bg-white p-8 rounded-[40px] shadow-2xl text-center border-8 border-[#77b036] max-w-md mx-4 transform transition-all">
                <div className="flex justify-center gap-6 mb-6">
                  <div className="flex flex-col items-center">
                    <img src={ASSETS.KROL} className="w-16 h-16 object-contain mb-2" />
                    <span className="font-bold text-[#77b036] text-xl">+10</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <img src={ASSETS.PILL} className="w-16 h-16 object-contain mb-2" />
                    <span className="font-bold text-red-500 text-xl">-20</span>
                  </div>
                </div>

                <p className="text-gray-500 mb-6 font-bold">Whack Artur. Avoid Pills.</p>
                
                <button 
                  onClick={startGame}
                  className="bg-[#8cc63f] hover:bg-[#7db536] hover:scale-105 active:scale-95 text-white text-4xl font-black py-4 px-12 rounded-full shadow-[0_6px_0_#6a9e2d] active:shadow-[0_2px_0_#6a9e2d] active:translate-y-2 transition-all cursor-none w-full"
                >
                  PLAY
                </button>
              </div>
              <div className="mt-8 text-white font-bold opacity-80 text-lg">BEST SCORE: {highScore}</div>
           </div>
         </div>
      )}

      {/* GAME OVER SCREEN */}
      {phase === 'GAMEOVER' && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-md animate-pop">
          <div className="bg-white p-8 rounded-[40px] shadow-2xl text-center border-8 border-[#77b036] max-w-sm mx-4 transform transition-all scale-100">
              <h2 className="text-5xl font-black text-gray-800 mb-2">TIME UP!</h2>
              <div className="text-xl text-gray-600 mb-8 font-bold">
                SCORE: <span className="text-6xl text-[#77b036] block mt-2">{score}</span>
              </div>
            
            <div className="flex flex-col gap-4">
              <button 
                onClick={startGame}
                className="bg-[#8cc63f] hover:bg-[#7db536] text-white text-3xl font-black py-4 px-12 rounded-full shadow-[0_6px_0_#6a9e2d] active:shadow-[0_2px_0_#6a9e2d] active:translate-y-2 transition-all cursor-none"
              >
                REPLAY
              </button>
              <button 
                onClick={returnToMenu}
                className="bg-gray-200 hover:bg-gray-300 text-gray-600 text-xl font-bold py-3 px-8 rounded-full cursor-none"
              >
                MENU
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Version */}
      <div className="fixed bottom-4 right-4 text-white/50 font-bold text-xs z-0 pointer-events-none">
        v4.0 MENU + DECO
      </div>
    </div>
  );
};

export default App;
