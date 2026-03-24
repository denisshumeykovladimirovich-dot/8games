import { useState, useRef, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { getNextTask, checkAnswer, recordAnswer, recordGame, loadPlayerData, savePlayerData, type Task } from '@/lib/edu-platform';
import { Home, RotateCcw, Trophy, Sparkles, ArrowLeft, Zap, Flag } from 'lucide-react';

type Screen = 'menu' | 'game' | 'win' | 'lose';
type Difficulty = 'easy' | 'medium' | 'hard';

const CANVAS_W = 800;
const CANVAS_H = 400;
const ROAD_Y = 280;
const CAR_W = 80;
const CAR_H = 40;

const DIFFICULTY_CONFIG: Record<Difficulty, { mode: string; level: number; aiSpeed: number; label: string }> = {
    easy: { mode: 'addition', level: 10, aiSpeed: 0.6, label: 'Сложение (легко)' },
    medium: { mode: 'subtraction', level: 20, aiSpeed: 0.9, label: 'Вычитание (средне)' },
    hard: { mode: 'multiplication', level: 10, aiSpeed: 1.3, label: 'Умножение (сложно)' },
};

const FINISH_LINE = 5000;

export default function MathBurnoutGame() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [screen, setScreen] = useState<Screen>('menu');
    const [difficulty, setDifficulty] = useState<Difficulty>('easy');
    const [task, setTask] = useState<Task | null>(null);
    const [playerX, setPlayerX] = useState(0);
    const [aiX, setAiX] = useState(0);
    const [score, setScore] = useState(0);
    const [combo, setCombo] = useState(0);
    const [nitro, setNitro] = useState(0);
    const [answeredCount, setAnsweredCount] = useState(0);

    const playerXRef = useRef(0);
    const aiXRef = useRef(0);
    const nitroRef = useRef(0);
    const screenRef = useRef<Screen>('menu');
    const speedRef = useRef(0);
    const rafRef = useRef(0);

    useEffect(() => { screenRef.current = screen; }, [screen]);

    const spawnTask = useCallback(() => {
        const cfg = DIFFICULTY_CONFIG[difficulty];
        const t = getNextTask({ subject: 'math', mode: cfg.mode, level: cfg.level });
        setTask(t);
    }, [difficulty]);

    const startGame = useCallback(() => {
        setScreen('game');
        setPlayerX(0); playerXRef.current = 0;
        setAiX(0); aiXRef.current = 0;
        setScore(0);
        setCombo(0);
        setNitro(0); nitroRef.current = 0;
        setAnsweredCount(0);
        speedRef.current = 1;
        spawnTask();
    }, [spawnTask]);

    const handleAnswer = useCallback((answer: number | string) => {
        if (!task) return;
        const result = checkAnswer(answer, task);

        let pd = loadPlayerData();
        const cfg = DIFFICULTY_CONFIG[difficulty];
        pd = recordAnswer(pd, 'math', cfg.mode, result.correct);
        savePlayerData(pd);

        if (result.correct) {
            setCombo(prev => prev + 1);
            setScore(prev => prev + 10 + combo * 5);
            setAnsweredCount(prev => prev + 1);
            const boost = 120 + combo * 30;
            playerXRef.current += boost;
            setPlayerX(playerXRef.current);
            setNitro(100);
            nitroRef.current = 100;
        } else {
            setCombo(0);
        }
        spawnTask();
    }, [task, combo, difficulty, spawnTask]);

    // Game loop
    useEffect(() => {
        if (screen !== 'game') return;
        const cfg = DIFFICULTY_CONFIG[difficulty];

        const loop = () => {
            if (screenRef.current !== 'game') return;

            aiXRef.current += cfg.aiSpeed;
            setAiX(aiXRef.current);

            if (nitroRef.current > 0) {
                nitroRef.current = Math.max(0, nitroRef.current - 2);
                setNitro(nitroRef.current);
            }

            if (playerXRef.current >= FINISH_LINE) {
                setScreen('win');
                let pd = loadPlayerData();
                pd = recordGame(pd, 'math-burnout', playerXRef.current, combo);
                savePlayerData(pd);
                return;
            }
            if (aiXRef.current >= FINISH_LINE) {
                setScreen('lose');
                return;
            }

            rafRef.current = requestAnimationFrame(loop);
        };
        rafRef.current = requestAnimationFrame(loop);
        return () => cancelAnimationFrame(rafRef.current);
    }, [screen, difficulty, combo]);

    // Canvas rendering
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const draw = () => {
            ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);

            // Sky gradient
            const skyGrad = ctx.createLinearGradient(0, 0, 0, ROAD_Y);
            skyGrad.addColorStop(0, '#e0f2fe');
            skyGrad.addColorStop(1, '#f0f9ff');
            ctx.fillStyle = skyGrad;
            ctx.fillRect(0, 0, CANVAS_W, ROAD_Y);

            // Road
            ctx.fillStyle = '#f1f5f9';
            ctx.fillRect(0, ROAD_Y, CANVAS_W, CANVAS_H - ROAD_Y);
            // Road lines
            const offset = (-playerXRef.current * 0.5) % 60;
            ctx.setLineDash([30, 30]);
            ctx.strokeStyle = '#cbd5e1';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(offset, ROAD_Y + 40);
            ctx.lineTo(CANVAS_W + 60, ROAD_Y + 40);
            ctx.stroke();
            ctx.setLineDash([]);

            // Progress bar
            const progress = Math.min(1, playerXRef.current / FINISH_LINE);
            const aiProgress = Math.min(1, aiXRef.current / FINISH_LINE);
            ctx.fillStyle = '#f1f5f9';
            ctx.fillRect(20, 15, CANVAS_W - 40, 12);
            ctx.fillStyle = '#10b981';
            ctx.fillRect(20, 15, (CANVAS_W - 40) * progress, 12);
            ctx.fillStyle = '#ef4444';
            ctx.fillRect(20 + (CANVAS_W - 40) * aiProgress - 4, 13, 8, 16);
            ctx.fillStyle = '#f97316';
            ctx.fillRect(20 + (CANVAS_W - 40) * progress - 4, 13, 8, 16);

            // AI car
            const aiScreenX = 500;
            ctx.fillStyle = '#94a3b8';
            ctx.fillRect(aiScreenX, ROAD_Y + 55, CAR_W, CAR_H);
            ctx.fillStyle = '#64748b';
            ctx.fillRect(aiScreenX + 10, ROAD_Y + 50, 25, 10);
            ctx.fillStyle = '#333';
            ctx.beginPath(); ctx.arc(aiScreenX + 15, ROAD_Y + 95, 8, 0, Math.PI * 2); ctx.fill();
            ctx.beginPath(); ctx.arc(aiScreenX + 65, ROAD_Y + 95, 8, 0, Math.PI * 2); ctx.fill();

            // Player car
            const playerScreenX = 120;
            if (nitroRef.current > 20) {
                ctx.shadowColor = '#f97316';
                ctx.shadowBlur = nitroRef.current * 0.3;
            }
            ctx.fillStyle = '#f97316';
            ctx.fillRect(playerScreenX, ROAD_Y + 10, CAR_W, CAR_H);
            ctx.fillStyle = '#ea580c';
            ctx.fillRect(playerScreenX + 10, ROAD_Y + 5, 25, 10);
            ctx.shadowBlur = 0;
            ctx.fillStyle = '#333';
            ctx.beginPath(); ctx.arc(playerScreenX + 15, ROAD_Y + 50, 8, 0, Math.PI * 2); ctx.fill();
            ctx.beginPath(); ctx.arc(playerScreenX + 65, ROAD_Y + 50, 8, 0, Math.PI * 2); ctx.fill();

            requestAnimationFrame(draw);
        };
        const id = requestAnimationFrame(draw);
        return () => cancelAnimationFrame(id);
    }, []);

    // MENU
    if (screen === 'menu') {
        return (
            <div className="min-h-screen bg-[#FFFDF7] flex flex-col items-center justify-center p-6 font-sans overflow-hidden relative">
                <div className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-amber-200/20 rounded-full blur-[120px] pointer-events-none" />
                <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-orange-200/10 rounded-full blur-[100px] pointer-events-none" />
                
                <Link to="/" className="absolute top-8 left-8 flex items-center gap-2 text-stone-400 font-bold hover:text-stone-600 transition-colors">
                    <ArrowLeft size={20} /> Назад
                </Link>

                <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white rounded-[3rem] p-12 max-w-md w-full shadow-2xl shadow-amber-900/10 border border-amber-100 text-center relative z-10">
                    <div className="w-28 h-28 bg-gradient-to-br from-orange-100 to-amber-100 rounded-full flex items-center justify-center mx-auto mb-8 border-4 border-white shadow-lg">
                        <span className="text-6xl">🏎️</span>
                    </div>
                    <h1 className="text-4xl font-black text-stone-900 uppercase tracking-tight mb-4">Math Burnout</h1>
                    <p className="text-stone-500 font-bold mb-8">Аркадные гонки! Реши пример — получи нитро-ускорение. Обгони соперника!</p>
                    
                    <div className="flex flex-col gap-2 mb-8 w-full">
                        {Object.entries(DIFFICULTY_CONFIG).map(([key, cfg]) => (
                            <button key={key} onClick={() => setDifficulty(key as Difficulty)}
                                className={`py-3 rounded-xl font-black text-sm transition-all border-2 ${difficulty === key ? 'bg-orange-500 border-orange-500 text-white shadow-lg shadow-orange-100' : 'bg-white border-stone-100 text-stone-400 hover:border-orange-200'}`}>
                                {cfg.label.toUpperCase()}
                            </button>
                        ))}
                    </div>

                    <button onClick={startGame} className="w-full bg-gradient-to-r from-orange-500 to-amber-600 text-white py-5 rounded-2xl font-black text-xl shadow-lg shadow-orange-200 transition-all transform hover:scale-[1.02] active:scale-95">
                        СТАРТ
                    </button>
                </motion.div>
            </div>
        );
    }

    // WIN / LOSE
    if (screen === 'win' || screen === 'lose') {
        return (
            <div className="min-h-screen bg-[#FFFDF7] flex flex-col items-center justify-center p-6 font-sans relative overflow-hidden">
                <div className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-amber-200/10 rounded-full blur-[120px] pointer-events-none" />
                
                <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="bg-white p-12 rounded-[3rem] shadow-2xl border-4 border-amber-100 flex flex-col items-center text-center max-w-md w-full relative z-10">
                    <div className={`w-24 h-24 rounded-full flex items-center justify-center mb-6 ${screen === 'win' ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'}`}>
                        {screen === 'win' ? <Trophy size={48} /> : <Flag size={48} />}
                    </div>
                    <h1 className="text-4xl font-black text-stone-900 mb-2 uppercase tracking-tight">
                        {screen === 'win' ? 'Победа!' : 'Почти!'}
                    </h1>
                    <p className="text-stone-500 font-bold mb-8">Счёт: {score} | Комбо: {combo}</p>
                    <div className="flex flex-col w-full gap-3">
                        <button onClick={startGame} className="w-full bg-gradient-to-r from-orange-500 to-amber-500 text-white py-4 rounded-2xl font-black text-xl shadow-lg shadow-orange-200 hover:scale-105 active:scale-95 transition-transform flex items-center justify-center gap-2">
                            ЕЩЁ РАЗ <RotateCcw size={24} />
                        </button>
                        <Link to="/" className="w-full bg-stone-100 text-stone-600 py-4 rounded-2xl font-black text-xl hover:bg-stone-200 transition-colors">
                            В КАТАЛОГ
                        </Link>
                    </div>
                </motion.div>
            </div>
        );
    }

    // GAME
    return (
        <div className="min-h-screen bg-[#FFFDF7] flex flex-col items-center p-4 font-sans relative overflow-hidden">
            <div className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-amber-200/10 rounded-full blur-[120px] pointer-events-none" />
            
            {/* Header Stats */}
            <div className="w-full max-w-4xl bg-white/80 backdrop-blur-xl rounded-[2rem] p-4 mb-6 shadow-xl shadow-amber-900/5 flex justify-between items-center border border-amber-100 relative z-10 mt-4">
                <div className="flex items-center gap-4">
                    <Link to="/" className="w-12 h-12 flex items-center justify-center bg-stone-50 hover:bg-stone-100 rounded-2xl transition-colors border border-stone-100"><Home className="text-stone-600" size={20} /></Link>
                    <div>
                        <p className="text-[10px] uppercase font-black text-stone-400 leading-none tracking-widest mb-1">Счёт</p>
                        <p className="text-3xl font-black text-orange-600 leading-none">{score}</p>
                    </div>
                </div>
                
                <div className="bg-gradient-to-br from-amber-50 to-orange-50 px-8 py-2 rounded-3xl border-2 border-amber-100 text-center shadow-inner">
                    <p className="text-[10px] uppercase font-black text-amber-600 leading-none tracking-widest mb-1">Прогресс</p>
                    <p className="text-3xl font-black text-stone-900 leading-none">{Math.round((playerX / FINISH_LINE) * 100)}%</p>
                </div>

                <div className="text-right">
                    <p className="text-[10px] uppercase font-black text-stone-400 leading-none tracking-widest mb-1">Комбо</p>
                    <p className="text-3xl font-black text-emerald-600 leading-none">x{combo}</p>
                </div>
            </div>

            <div className="relative z-10 w-full max-w-4xl">
                <canvas ref={canvasRef} width={CANVAS_W} height={CANVAS_H}
                    className="rounded-[2.5rem] border-4 border-white shadow-2xl mb-8 w-full bg-white" />

                {task && (
                    <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="bg-white/80 backdrop-blur-xl border border-amber-100 rounded-[2.5rem] p-8 shadow-xl">
                        <div className="flex items-center justify-center gap-4 mb-6">
                            <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center text-orange-600">
                                <Zap size={24} fill="currentColor" />
                            </div>
                            <p className="text-stone-900 text-4xl font-black">{task.question}</p>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {(task.options as number[])?.map((opt, i) => (
                                <button key={i} onClick={() => handleAnswer(opt)}
                                    className="px-6 py-4 bg-white border-2 border-stone-100 hover:border-orange-400 hover:bg-orange-50 text-stone-900 font-black text-2xl rounded-2xl shadow-sm transition-all transform hover:scale-105 active:scale-95">
                                    {opt}
                                </button>
                            ))}
                        </div>
                    </motion.div>
                )}
            </div>
        </div>
    );
}
