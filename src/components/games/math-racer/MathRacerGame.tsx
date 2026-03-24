import { useState, useRef, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { getNextTask, checkAnswer, recordAnswer, recordGame, loadPlayerData, savePlayerData, type Task } from '@/lib/edu-platform';
import { Home, RotateCcw, Trophy, Sparkles, ArrowLeft, Flag, Zap } from 'lucide-react';

type Screen = 'menu' | 'game' | 'win' | 'lose';

const CANVAS_W = 800;
const CANVAS_H = 350;
const LAPS = 3;
const LAP_LENGTH = 3000;

export default function MathRacerGame() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [screen, setScreen] = useState<Screen>('menu');
    const [mode, setMode] = useState<'addition' | 'multiplication'>('addition');
    const [task, setTask] = useState<Task | null>(null);
    const [playerPos, setPlayerPos] = useState(0);
    const [aiPos, setAiPos] = useState(0);
    const [lap, setLap] = useState(1);
    const [aiLap, setAiLap] = useState(1);
    const [score, setScore] = useState(0);
    const [combo, setCombo] = useState(0);
    const [speed, setSpeed] = useState(0);

    const playerPosRef = useRef(0);
    const aiPosRef = useRef(0);
    const lapRef = useRef(1);
    const aiLapRef = useRef(1);
    const speedRef = useRef(0);
    const screenRef = useRef<Screen>('menu');
    const rafRef = useRef(0);

    useEffect(() => { screenRef.current = screen; }, [screen]);

    const spawnTask = useCallback(() => {
        const level = 10 + lap * 5;
        const t = getNextTask({ subject: 'math', mode, level });
        setTask(t);
    }, [mode, lap]);

    const startGame = useCallback(() => {
        setScreen('game');
        setPlayerPos(0); playerPosRef.current = 0;
        setAiPos(0); aiPosRef.current = 0;
        setLap(1); lapRef.current = 1;
        setAiLap(1); aiLapRef.current = 1;
        setScore(0);
        setCombo(0);
        setSpeed(0); speedRef.current = 0;
        spawnTask();
    }, [spawnTask]);

    const handleAnswer = useCallback((answer: number | string) => {
        if (!task || screen !== 'game') return;
        const result = checkAnswer(answer, task);

        let pd = loadPlayerData();
        pd = recordAnswer(pd, 'math', mode, result.correct);
        savePlayerData(pd);

        if (result.correct) {
            setCombo(prev => prev + 1);
            setScore(prev => prev + 10 + combo * 5);
            speedRef.current = 5 + combo * 2;
            setSpeed(speedRef.current);
        } else {
            setCombo(0);
            speedRef.current = Math.max(0, speedRef.current - 3);
            setSpeed(speedRef.current);
        }
        spawnTask();
    }, [task, combo, mode, screen, spawnTask]);

    // Game loop
    useEffect(() => {
        if (screen !== 'game') return;
        const loop = () => {
            if (screenRef.current !== 'game') return;

            // Player moves based on speed (decay over time)
            if (speedRef.current > 0) {
                playerPosRef.current += speedRef.current;
                speedRef.current = Math.max(0, speedRef.current - 0.05);
                setSpeed(speedRef.current);
                setPlayerPos(playerPosRef.current);
            }

            // AI moves
            aiPosRef.current += 1.5;
            setAiPos(aiPosRef.current);

            // Lap checking
            if (playerPosRef.current >= LAP_LENGTH) {
                playerPosRef.current = 0;
                setPlayerPos(0);
                lapRef.current++;
                setLap(lapRef.current);
                if (lapRef.current > LAPS) {
                    setScreen('win');
                    let pd = loadPlayerData();
                    pd = recordGame(pd, 'math-racer', score, combo);
                    savePlayerData(pd);
                    return;
                }
            }
            if (aiPosRef.current >= LAP_LENGTH) {
                aiPosRef.current = 0;
                aiLapRef.current++;
                setAiLap(aiLapRef.current);
                if (aiLapRef.current > LAPS) {
                    setScreen('lose');
                    return;
                }
            }

            rafRef.current = requestAnimationFrame(loop);
        };
        rafRef.current = requestAnimationFrame(loop);
        return () => cancelAnimationFrame(rafRef.current);
    }, [screen, score, combo]);

    // Canvas rendering
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const draw = () => {
            ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);

            // Sky
            const grad = ctx.createLinearGradient(0, 0, 0, 200);
            grad.addColorStop(0, '#e0f2fe');
            grad.addColorStop(1, '#f0f9ff');
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, CANVAS_W, 200);

            // Grass
            ctx.fillStyle = '#dcfce7';
            ctx.fillRect(0, 200, CANVAS_W, 50);

            // Track
            ctx.fillStyle = '#f1f5f9';
            ctx.fillRect(0, 250, CANVAS_W, 80);
            // Lane divider
            const offset = (-playerPosRef.current * 0.5) % 50;
            ctx.setLineDash([25, 25]);
            ctx.strokeStyle = '#cbd5e1';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(offset, 290);
            ctx.lineTo(CANVAS_W + 50, 290);
            ctx.stroke();
            ctx.setLineDash([]);

            // Mountains (Simplified & Stylized)
            ctx.fillStyle = '#e2e8f0';
            for (let i = 0; i < 5; i++) {
                const mx = i * 200 - 50;
                ctx.beginPath();
                ctx.moveTo(mx, 200);
                ctx.lineTo(mx + 100, 120 + (i % 2) * 20);
                ctx.lineTo(mx + 200, 200);
                ctx.fill();
            }

            // Player car (Stylized)
            const playerY = 255;
            ctx.fillStyle = '#f97316'; // Orange
            ctx.fillRect(100, playerY, 70, 30);
            ctx.fillStyle = '#ea580c';
            ctx.fillRect(110, playerY - 5, 20, 8);
            ctx.fillStyle = '#475569';
            ctx.beginPath(); ctx.arc(115, playerY + 30, 7, 0, Math.PI * 2); ctx.fill();
            ctx.beginPath(); ctx.arc(155, playerY + 30, 7, 0, Math.PI * 2); ctx.fill();

            // AI car (Stylized)
            const aiY = 295;
            ctx.fillStyle = '#94a3b8'; // Slate
            ctx.fillRect(300, aiY, 70, 30);
            ctx.fillStyle = '#64748b';
            ctx.fillRect(310, aiY - 5, 20, 8);
            ctx.fillStyle = '#475569';
            ctx.beginPath(); ctx.arc(315, aiY + 30, 7, 0, Math.PI * 2); ctx.fill();
            ctx.beginPath(); ctx.arc(355, aiY + 30, 7, 0, Math.PI * 2); ctx.fill();

            requestAnimationFrame(draw);
        };
        requestAnimationFrame(draw);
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
                        <span className="text-6xl">🏁</span>
                    </div>
                    <h1 className="text-4xl font-black text-stone-900 uppercase tracking-tight mb-4">Math Racer</h1>
                    <p className="text-stone-500 font-bold mb-8">Гонки на знаниях! Правильный ответ разгоняет машину. Финишируй первым!</p>
                    
                    <div className="flex gap-3 mb-8">
                        <button onClick={() => setMode('addition')}
                            className={`flex-1 py-3 rounded-xl font-black text-sm transition-all border-2 ${mode === 'addition' ? 'bg-orange-500 border-orange-500 text-white shadow-lg shadow-orange-200' : 'bg-white border-stone-100 text-stone-400 hover:border-orange-200'}`}>
                            СЛОЖЕНИЕ
                        </button>
                        <button onClick={() => setMode('multiplication')}
                            className={`flex-1 py-3 rounded-xl font-black text-sm transition-all border-2 ${mode === 'multiplication' ? 'bg-orange-500 border-orange-500 text-white shadow-lg shadow-orange-200' : 'bg-white border-stone-100 text-stone-400 hover:border-orange-200'}`}>
                            УМНОЖЕНИЕ
                        </button>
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
                    <p className="text-[10px] uppercase font-black text-amber-600 leading-none tracking-widest mb-1">Круг</p>
                    <p className="text-3xl font-black text-stone-900 leading-none">{Math.min(lap, LAPS)}/{LAPS}</p>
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
