import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, Home, Trophy, RotateCcw, Search, Sparkles, Gamepad2, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Header from '@/components/Header';

type WindowWithWebkitAudio = Window & {
  webkitAudioContext?: typeof AudioContext;
};

interface GameState {
  level: number;
  score: number;
  combo: number;
  timeLeft: number;
  currentProblem: { a: number; b: number; answer: number };
  gameActive: boolean;
  mode: 'training' | 'action' | 'multiplayer';
  soundEnabled: boolean;
  selectedCell: number | null;
  gopherCell: number; // Клетка, где реально спрятался суслик
  gameOver: boolean;
  correctCount: number;
  totalCount: number;
  message: string;
  messageType: 'success' | 'error' | 'timeout' | 'found' | '';
}

const LEVELS = {
  1: { numbers: [1, 2, 5, 10], time: 15, hints: true },
  2: { numbers: [3, 4, 6], time: 12, hints: true },
  3: { numbers: [7, 8, 9], time: 10, hints: false },
  4: { numbers: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], time: 8, hints: false },
} as const;

const CatchTheGopher: React.FC = () => {
  const navigate = useNavigate();
  const [gameState, setGameState] = useState<GameState>({
    level: 1,
    score: 0,
    combo: 0,
    timeLeft: 12,
    currentProblem: { a: 2, b: 5, answer: 10 },
    gameActive: false,
    mode: 'training',
    soundEnabled: true,
    selectedCell: null,
    gopherCell: -1,
    gameOver: false,
    correctCount: 0,
    totalCount: 0,
    message: '',
    messageType: '',
  });

  const [showModeSelect, setShowModeSelect] = useState(true);
  const [gopherVisible, setGopherVisible] = useState(false);


  // Генерация игрового поля (таблица умножения 1-10 × 1-10)
  const gameBoard = Array.from({ length: 100 }, (_, i) => {
    const row = Math.floor(i / 10) + 1;
    const col = (i % 10) + 1;
    return row * col;
  });

  // Генерация нового примера
  const generateProblem = useCallback(() => {
    const levelConfig = LEVELS[gameState.level as keyof typeof LEVELS] || LEVELS[1];
    const a = levelConfig.numbers[Math.floor(Math.random() * levelConfig.numbers.length)];
    const b = Math.floor(Math.random() * 10) + 1;
    const answer = a * b;
    
    // Находим все клетки с правильным ответом
    const correctCells: number[] = [];
    gameBoard.forEach((val, idx) => {
      if (val === answer) correctCells.push(idx);
    });

    // Прячем суслика в одну из правильных клеток
    const gopherPos = correctCells[Math.floor(Math.random() * correctCells.length)];

    setGameState((prev) => ({
      ...prev,
      currentProblem: { a, b, answer },
      gopherCell: gopherPos,
      timeLeft: levelConfig.time,
      selectedCell: null,
      message: 'Где спрятался суслик?',
      messageType: '',
      gameActive: true,
    }));

    setGopherVisible(false);
  }, [gameState.level, gameBoard]);

  // Инициализация игры
  useEffect(() => {
    if (!showModeSelect && !gameState.gameOver && !gameState.gameActive && gameState.messageType === '') {
      generateProblem();
    }
  }, [showModeSelect, gameState.gameOver, gameState.gameActive, gameState.messageType, generateProblem]);

  const playSound = useCallback((type: 'success' | 'error' | 'timeout' | 'found') => {
    if (!gameState.soundEnabled) return;
    const AudioContextCtor = window.AudioContext ?? (window as WindowWithWebkitAudio).webkitAudioContext;
    if (!AudioContextCtor) return;

    const audioContext = new AudioContextCtor();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    if (type === 'success' || type === 'found') {
      oscillator.frequency.setValueAtTime(type === 'found' ? 1200 : 800, audioContext.currentTime);
      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
      oscillator.start();
      oscillator.stop(audioContext.currentTime + 0.3);
    } else {
      oscillator.frequency.setValueAtTime(400, audioContext.currentTime);
      gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
      oscillator.start();
      oscillator.stop(audioContext.currentTime + 0.2);
    }
  }, [gameState.soundEnabled]);

  // Таймер
  useEffect(() => {
    if (!gameState.gameActive || gameState.gameOver || showModeSelect) return;

    const timer = setInterval(() => {
      setGameState((prev) => {
        if (prev.timeLeft <= 1) {
          setGopherVisible(true);
          playSound('timeout');
          return {
            ...prev,
            timeLeft: 0,
            message: `Суслик убежал! Он был за числом ${prev.currentProblem.answer}`,
            messageType: 'timeout',
            gameActive: false,
            totalCount: prev.totalCount + 1,
          };
        }
        return { ...prev, timeLeft: prev.timeLeft - 1 };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [gameState.gameActive, gameState.gameOver, showModeSelect, playSound]);

  const handleCellClick = (cellIndex: number) => {
    if (!gameState.gameActive || gameState.selectedCell !== null) return;

    const clickedValue = gameBoard[cellIndex];
    const isCorrectValue = clickedValue === gameState.currentProblem.answer;
    const isGopherFound = cellIndex === gameState.gopherCell;

    setGameState((prev) => ({ ...prev, selectedCell: cellIndex }));

    if (isGopherFound) {
      playSound('found');
      setGopherVisible(true);
      setGameState((prev) => ({
        ...prev,
        message: 'УРА! Ты нашел суслика! +2 очка!',
        messageType: 'found',
        score: prev.score + 2,
        combo: prev.combo + 1,
        correctCount: prev.correctCount + 1,
        totalCount: prev.totalCount + 1,
        gameActive: false,
      }));
    } else if (isCorrectValue) {
      playSound('success');
      setGameState((prev) => ({
        ...prev,
        message: 'Правильно! Но суслик в другой норке...',
        messageType: 'success',
        score: prev.score + 1,
        combo: prev.combo + 1,
        correctCount: prev.correctCount + 1,
        totalCount: prev.totalCount + 1,
        gameActive: false,
      }));
    } else {
      playSound('error');
      setGameState((prev) => ({
        ...prev,
        message: `Мимо! Это число ${clickedValue}, а нужно ${prev.currentProblem.answer}`,
        messageType: 'error',
        combo: 0,
        totalCount: prev.totalCount + 1,
        gameActive: false,
      }));
    }
  };

  const handleNextRound = () => {
    if (gameState.gameOver) {
        setShowModeSelect(true);
        setGameState(prev => ({...prev, gameOver: false}));
        return;
    }
    generateProblem();
  };

  const handleModeSelect = (mode: 'training' | 'action' | 'multiplayer') => {
    setGameState((prev) => ({
      ...prev,
      mode,
      level: 1,
      score: 0,
      combo: 0,
      correctCount: 0,
      totalCount: 0,
      gameActive: false,
      messageType: '',
    }));
    setShowModeSelect(false);
  };

  if (showModeSelect) {
    return (
      <div className="min-h-screen bg-[#FFFDF7] flex items-center justify-center p-4 font-sans overflow-hidden">
        <div className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-amber-200/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-orange-200/10 rounded-full blur-[100px] pointer-events-none" />
        
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white rounded-[3rem] p-10 max-w-md w-full shadow-2xl shadow-amber-900/10 border border-amber-100 relative z-10">
          <div className="text-center mb-8">
            <div className="w-28 h-28 bg-gradient-to-br from-amber-100 to-orange-100 rounded-full flex items-center justify-center mx-auto mb-6 border-4 border-white shadow-lg">
                <span className="text-6xl drop-shadow-md">🐹</span>
            </div>
            <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-full px-4 py-1 text-xs text-amber-700 mb-4 font-black uppercase tracking-widest">
              <Sparkles className="w-3 h-3" />
              Новая игра
            </div>
            <h1 className="text-4xl font-black text-stone-900 uppercase tracking-tight leading-none mb-2">Математические Прятки</h1>
            <p className="text-stone-500 font-bold">Найди ответ — найдешь суслика!</p>
          </div>

          <div className="space-y-4">
            <button onClick={() => handleModeSelect('training')} className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white py-5 rounded-2xl font-black text-xl shadow-lg shadow-emerald-200 transition-all transform hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-3">
              🌳 Лесная прогулка
            </button>
            <button onClick={() => handleModeSelect('action')} className="w-full bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white py-5 rounded-2xl font-black text-xl shadow-lg shadow-orange-200 transition-all transform hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-3">
              ⚡ Быстрый поиск
            </button>
          </div>

          <button onClick={() => navigate('/')} className="w-full mt-8 text-stone-400 font-black text-sm uppercase tracking-widest hover:text-stone-600 flex items-center justify-center gap-2 transition-colors">
            <Home size={18} /> В каталог игр
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFFDF7] p-2 sm:p-4 font-sans select-none overflow-hidden">
      <Header />
      
      <div className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-amber-200/10 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-4xl mx-auto pt-24 md:pt-32 relative z-10">
        {/* Header Stats */}
        <div className="bg-white/80 backdrop-blur-xl rounded-[2rem] p-4 mb-6 shadow-xl shadow-amber-900/5 flex justify-between items-center border border-amber-100">
          <div className="flex items-center gap-4">
            <button onClick={() => setShowModeSelect(true)} className="w-12 h-12 flex items-center justify-center bg-stone-50 hover:bg-stone-100 rounded-2xl transition-colors border border-stone-100"><Home className="text-stone-600" size={20} /></button>
            <div>
                <p className="text-[10px] uppercase font-black text-stone-400 leading-none tracking-widest mb-1">Очки</p>
                <p className="text-3xl font-black text-orange-600 leading-none">{gameState.score}</p>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-amber-50 to-orange-50 px-8 py-2 rounded-3xl border-2 border-amber-100 text-center shadow-inner">
            <p className="text-[10px] uppercase font-black text-amber-600 leading-none tracking-widest mb-1">Пример</p>
            <p className="text-4xl font-black text-stone-900 leading-none">{gameState.currentProblem.a} × {gameState.currentProblem.b}</p>
          </div>

          <div className="text-right">
            <p className="text-[10px] uppercase font-black text-stone-400 leading-none tracking-widest mb-1">Время</p>
            <p className={`text-3xl font-black leading-none ${gameState.timeLeft < 4 ? 'text-red-500 animate-pulse' : 'text-emerald-600'}`}>{gameState.timeLeft}с</p>
          </div>
        </div>

        {/* Game Board */}
        <div className="bg-white/40 p-3 rounded-[2.5rem] shadow-2xl backdrop-blur-sm border border-white/60">
          <div className="grid grid-cols-10 gap-1.5 sm:gap-3 aspect-square">
            {gameBoard.map((value, index) => {
              const isSelected = gameState.selectedCell === index;
              const isCorrect = value === gameState.currentProblem.answer;
              const isGopher = index === gameState.gopherCell;
              const showResult = gameState.selectedCell !== null || !gameState.gameActive;

              let bgColor = "bg-white/90 hover:bg-white hover:scale-105 hover:shadow-lg hover:z-10";
              let textColor = "text-stone-400";
              let borderColor = "border-stone-100";

              if (showResult) {
                if (isGopher && (isSelected || !gameState.gameActive)) {
                    bgColor = "bg-gradient-to-br from-yellow-300 to-orange-400 scale-110 z-20 shadow-xl";
                    textColor = "text-white";
                    borderColor = "border-yellow-500";
                }
                else if (isSelected && isCorrect) {
                    bgColor = "bg-gradient-to-br from-emerald-400 to-teal-500 scale-105 z-10 shadow-lg";
                    textColor = "text-white";
                    borderColor = "border-emerald-600";
                }
                else if (isSelected && !isCorrect) {
                    bgColor = "bg-gradient-to-br from-red-400 to-rose-500 scale-105 z-10 shadow-lg";
                    textColor = "text-white";
                    borderColor = "border-red-600";
                }
                else if (!gameState.gameActive && isCorrect) {
                    bgColor = "bg-emerald-50";
                    textColor = "text-emerald-600";
                    borderColor = "border-emerald-100";
                }
              }

              return (
                <motion.button
                  key={index}
                  whileTap={gameState.gameActive ? { scale: 0.9 } : {}}
                  onClick={() => handleCellClick(index)}
                  className={`relative rounded-xl sm:rounded-2xl border-b-4 flex items-center justify-center text-[10px] sm:text-xl font-black transition-all duration-300 ${bgColor} ${textColor} ${borderColor} ${!gameState.gameActive ? 'cursor-default' : 'cursor-pointer shadow-sm'}`}
                >
                  {value}
                  {showResult && isGopher && (
                    <motion.span initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="absolute inset-0 flex items-center justify-center text-2xl sm:text-5xl z-30 drop-shadow-lg">
                      🐹
                    </motion.span>
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Message Overlay */}
        <AnimatePresence>
          {!gameState.gameActive && gameState.message && (
            <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 50, opacity: 0 }} className="fixed bottom-10 left-4 right-4 z-50">
              <div className={`max-w-md mx-auto p-8 rounded-[2.5rem] shadow-2xl border-4 flex flex-col items-center text-center ${
                gameState.messageType === 'found' ? 'bg-white border-yellow-400' :
                gameState.messageType === 'success' ? 'bg-white border-emerald-400' :
                'bg-white border-red-400'
              }`}>
                <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 ${
                    gameState.messageType === 'found' ? 'bg-yellow-100 text-yellow-600' :
                    gameState.messageType === 'success' ? 'bg-emerald-100 text-emerald-600' :
                    'bg-red-100 text-red-600'
                }`}>
                    {gameState.messageType === 'found' ? <Trophy size={32} /> : 
                     gameState.messageType === 'success' ? <Sparkles size={32} /> : 
                     <RotateCcw size={32} />}
                </div>
                <p className="text-stone-900 text-2xl font-black mb-6 leading-tight">{gameState.message}</p>
                <button onClick={handleNextRound} className="bg-gradient-to-r from-orange-500 to-amber-500 text-white px-10 py-4 rounded-2xl font-black text-xl shadow-lg shadow-orange-200 hover:scale-105 active:scale-95 transition-transform flex items-center gap-2">
                  ДАЛЬШЕ <ArrowRight size={24} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default CatchTheGopher;
