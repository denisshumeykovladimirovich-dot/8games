import { useState, useRef, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { getNextTask, checkAnswer, recordAnswer, loadPlayerData, savePlayerData, type Task } from '@/lib/edu-platform';
import { Home, RotateCcw, Trophy, Sparkles, ArrowLeft, Plane, Zap, Heart, Cloud } from 'lucide-react';

type Screen = 'menu' | 'game' | 'win' | 'lose';
const CANVAS_W = 800;
const CANVAS_H = 400;

export default function MathWingsGame() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [screen, setScreen] = useState<Screen>('menu');
    const [task, setTask] = useState<Task | null>(null);
    const [score, setScore] = useState(0);
    const [combo, setCombo] = useState(0);
    const [altitude, setAltitude] = useState(200);
    const enemiesRef = useRef<{ id: number; x: number; y: number }[]>([]);
    const [lives, setLives] = useState(3);
    const [wave, setWave] = useState(1);

    const altRef = useRef(200);
    const rafRef = useRef(0);
    const screenRef = useRef<Screen>('menu');
    const nextId = useRef(0);
    const scoreRef = useRef(0);
    const waveRef = useRef(1);

    useEffect(() => { screenRef.current = screen; }, [screen]);

    const spawnTask = useCallback(() => {
        const t = getNextTask({ subject: 'math', mode: 'addition', level: 10 + wave * 5 });
        setTask(t);
    }, [wave]);

    const startGame = useCallback(() => {
        setScreen('game');
        setScore(0); scoreRef.current = 0;
        setCombo(0);
        setAltitude(200); altRef.current = 200;
        setLives(3);
        setWave(1); waveRef.current = 1;
        enemiesRef.current = [];
        spawnTask();
    }, [spawnTask]);

    const handleAnswer = useCallback((answer: number | string) => {
        if (!task) return;
        const result = checkAnswer(answer, task);
        let pd = loadPlayerData();
        pd = recordAnswer(pd, 'math', task.meta.mode, result.correct);
        savePlayerData(pd);

        if (result.correct) {
            setCombo(prev => prev + 1);
            setScore(prev => { scoreRef.current = prev + 10 + combo * 5; return scoreRef.current; });
            enemiesRef.current = enemiesRef.current.slice(1);
            altRef.current = Math.max(50, altRef.current - 30);
            setAltitude(altRef.current);
            if (scoreRef.current >= wave * 50) {
                waveRef.current++;
                setWave(waveRef.current);
                if (waveRef.current > 5) { setScreen('win'); return; }
            }
        } else {
            setCombo(0);
            altRef.current = Math.min(350, altRef.current + 40);
            setAltitude(altRef.current);
            setLives(prev => { if (prev <= 1) { setScreen('lose'); return 0; } return prev - 1; });
        }
        spawnTask();
    }, [task, combo, wave, spawnTask]);

    useEffect(() => {
        if (screen !== 'game') return;
        const interval = setInterval(() => {
            enemiesRef.current = [...enemiesRef.current, {
                id: nextId.current++,
                x: CANVAS_W,
                y: 80 + Math.random() * 200,
            }];
        }, 2000);
        return () => clearInterval(interval);
    }, [screen]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const draw = () => {
            ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);
            const grad = ctx.createLinearGradient(0, 0, 0, CANVAS_H);
            grad.addColorStop(0, '#e0f2fe');
            grad.addColorStop(1, '#f0f9ff');
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

            ctx.fillStyle = 'rgba(255,255,255,0.8)';
            for (let i = 0; i < 5; i++) {
                ctx.beginPath();
                ctx.arc((i * 180 + Date.now() * 0.01) % (CANVAS_W + 100) - 50, 60 + i * 50, 30 + i * 10, 0, Math.PI * 2);
                ctx.fill();
            }

            ctx.fillStyle = '#f97316';
            ctx.fillRect(80, altRef.current, 60, 20);
            ctx.fillStyle = '#ea580c';
            ctx.fillRect(70, altRef.current + 5, 15, 10);
            ctx.font = '20px sans-serif';
            ctx.fillText('✈️', 85, altRef.current + 17);

            enemiesRef.current = enemiesRef.current
                .map((enemy) => ({ ...enemy, x: enemy.x - 1.5 }))
                .filter((enemy) => enemy.x > -40);

            enemiesRef.current.forEach((enemy) => {
                ctx.fillStyle = '#94a3b8';
                ctx.font = '24px sans-serif';
                ctx.fillText('рџ›©пёЏ', enemy.x, enemy.y);
            });

            rafRef.current = requestAnimationFrame(draw);
        };

        rafRef.current = requestAnimationFrame(draw);

        return () => {
            cancelAnimationFrame(rafRef.current);
        };
    }, []);

    if (screen === 'menu') {
        return (
            <div className="min-h-screen bg-[#FFFDF7] flex flex-col items-center justify-center p-6 font-sans overflow-hidden relative">
                <div className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-amber-200/20 rounded-full blur-[120px] pointer-events-none" />
                <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-orange-200/10 rounded-full blur-[100px] pointer-events-none" />
                
                <Link to="/" className="absolute top-8 left-8 flex items-center gap-2 text-stone-400 font-bold hover:text-stone-600 transition-colors">
                    <ArrowLeft size={20} /> Назад
                </Link>

                <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white rounded-[3rem] p-12 max-w-md w-full shadow-2xl shadow-amber-900/10 border border-amber-100 text-center relative z-10">
                    <div className="w-28 h-28 bg-gradient-to-br from-sky-100 to-blue-100 rounded-full flex items-center justify-center mx-auto mb-8 border-4 border-white shadow-lg">
                        <span className="text-6xl">✈️</span>
                    </div>
                    <h1 className="text-4xl font-black text-stone-900 uppercase tracking-tight mb-4">MathWings</h1>
                    <p className="text-stone-500 font-bold mb-8">Воздушный бой! Решай примеры, сбивай вражеские самолёты и защищай небо.</p>
                    
                    <button onClick={startGame} className="w-full bg-gradient-to-r from-orange-500 to-amber-600 text-white py-5 rounded-2xl font-black text-xl shadow-lg shadow-orange-200 transition-all transform hover:scale-[1.02] active:scale-95">
                        ВЗЛЁТ
                    </button>
                </motion.div>
            </div>
        );
    }

    if (screen === 'win' || screen === 'lose') {
        return (
            <div className="min-h-screen bg-[#FFFDF7] flex flex-col items-center justify-center p-6 font-sans relative overflow-hidden">
                <div className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-amber-200/10 rounded-full blur-[120px] pointer-events-none" />
                
                <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="bg-white p-12 rounded-[3rem] shadow-2xl border-4 border-amber-100 flex flex-col items-center text-center max-w-md w-full relative z-10">
                    <div className={`w-24 h-24 rounded-full flex items-center justify-center mb-6 ${screen === 'win' ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'}`}>
                        {screen === 'win' ? <Trophy size={48} /> : <Cloud size={48} />}
                    </div>
                    <h1 className="text-4xl font-black text-stone-900 mb-2 uppercase tracking-tight">
                        {screen === 'win' ? 'Победа!' : 'Сбит!'}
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
                    <p className="text-[10px] uppercase font-black text-amber-600 leading-none tracking-widest mb-1">Жизни</p>
                    <div className="flex gap-1 justify-center">
                        {Array.from({ length: 3 }).map((_, i) => (
                            <Heart key={i} size={16} fill={i < lives ? "#ef4444" : "transparent"} className={i < lives ? "text-red-500" : "text-stone-200"} />
                        ))}
                    </div>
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
