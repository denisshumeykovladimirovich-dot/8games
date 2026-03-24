import { useState, useRef, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { getNextTask, checkAnswer, recordAnswer, recordGame, loadPlayerData, savePlayerData, type Task } from '@/lib/edu-platform';
import { Home, RotateCcw, Trophy, Sparkles, ArrowLeft, Swords, Shield, Zap } from 'lucide-react';

type Screen = 'menu' | 'game' | 'win' | 'lose';

const CHARACTERS = [
    { id: 'warrior', name: 'Воин', emoji: '⚔️', color: '#f97316' },
    { id: 'mage', name: 'Маг', emoji: '🧙', color: '#8b5cf6' },
    { id: 'ninja', name: 'Ниндзя', emoji: '🥷', color: '#10b981' },
    { id: 'knight', name: 'Рыцарь', emoji: '🛡️', color: '#3b82f6' },
];

const CANVAS_W = 800;
const CANVAS_H = 350;

export default function MathFighterGame() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [screen, setScreen] = useState<Screen>('menu');
    const [charIdx, setCharIdx] = useState(0);
    const [playerHP, setPlayerHP] = useState(100);
    const [enemyHP, setEnemyHP] = useState(100);
    const [round, setRound] = useState(1);
    const [task, setTask] = useState<Task | null>(null);
    const [combo, setCombo] = useState(0);
    const [score, setScore] = useState(0);
    const [effect, setEffect] = useState<'hit' | 'miss' | 'enemy-hit' | null>(null);
    const [timeLeft, setTimeLeft] = useState(10);

    const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

    const spawnTask = useCallback(() => {
        const level = 5 + round * 5;
        const modes = ['addition', 'subtraction', 'multiplication'];
        const mode = modes[Math.min(round - 1, modes.length - 1)];
        const t = getNextTask({ subject: 'math', mode, level });
        setTask(t);
        setTimeLeft(10);
    }, [round]);

    const startGame = useCallback(() => {
        setScreen('game');
        setPlayerHP(100);
        setEnemyHP(100);
        setRound(1);
        setCombo(0);
        setScore(0);
        spawnTask();
    }, [spawnTask]);

    // Timer
    useEffect(() => {
        if (screen !== 'game') return;
        timerRef.current = setInterval(() => {
            setTimeLeft(prev => {
                if (prev <= 1) {
                    setPlayerHP(hp => {
                        const newHP = hp - 15;
                        if (newHP <= 0) setScreen('lose');
                        return Math.max(0, newHP);
                    });
                    setEffect('enemy-hit');
                    setTimeout(() => setEffect(null), 500);
                    setCombo(0);
                    spawnTask();
                    return 10;
                }
                return prev - 1;
            });
        }, 1000);
        return () => { if (timerRef.current) clearInterval(timerRef.current); };
    }, [screen, spawnTask]);

    const handleAnswer = useCallback((answer: number | string) => {
        if (!task || screen !== 'game') return;
        const result = checkAnswer(answer, task);

        let pd = loadPlayerData();
        pd = recordAnswer(pd, 'math', task.meta.mode, result.correct);
        savePlayerData(pd);

        if (result.correct) {
            const dmg = 15 + combo * 5;
            setCombo(prev => prev + 1);
            setScore(prev => prev + 10 + combo * 5);
            setEnemyHP(prev => {
                const newHP = Math.max(0, prev - dmg);
                if (newHP <= 0) {
                    if (round >= 3) {
                        setTimeout(() => {
                            setScreen('win');
                            let pd2 = loadPlayerData();
                            pd2 = recordGame(pd2, 'math-fighter', score + dmg, combo);
                            savePlayerData(pd2);
                        }, 500);
                    } else {
                        setTimeout(() => {
                            setRound(r => r + 1);
                            setEnemyHP(100);
                            setPlayerHP(prev2 => Math.min(100, prev2 + 20));
                            spawnTask();
                        }, 800);
                    }
                }
                return newHP;
            });
            setEffect('hit');
        } else {
            setCombo(0);
            setPlayerHP(prev => {
                const newHP = Math.max(0, prev - 10);
                if (newHP <= 0) setScreen('lose');
                return newHP;
            });
            setEffect('miss');
        }
        setTimeout(() => setEffect(null), 500);
        if (enemyHP > 0) spawnTask();
    }, [task, combo, round, score, screen, enemyHP, spawnTask]);

    // Canvas rendering
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        const char = CHARACTERS[charIdx];

        const draw = () => {
            ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);

            // Arena background
            const grad = ctx.createLinearGradient(0, 0, 0, CANVAS_H);
            grad.addColorStop(0, '#f8fafc');
            grad.addColorStop(1, '#f1f5f9');
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

            // Floor
            ctx.fillStyle = '#e2e8f0';
            ctx.fillRect(0, CANVAS_H - 60, CANVAS_W, 60);

            // Player
            const px = 150, py = CANVAS_H - 140;
            ctx.save();
            if (effect === 'hit') { ctx.shadowColor = '#f97316'; ctx.shadowBlur = 30; }
            ctx.fillStyle = char.color;
            ctx.fillRect(px, py, 60, 80);
            ctx.fillStyle = '#fff';
            ctx.font = '36px sans-serif';
            ctx.fillText(char.emoji, px + 12, py + 50);
            ctx.restore();

            // Enemy
            const ex = CANVAS_W - 210, ey = CANVAS_H - 140;
            ctx.save();
            if (effect === 'enemy-hit') { ctx.shadowColor = '#ef4444'; ctx.shadowBlur = 30; }
            ctx.fillStyle = '#ef4444';
            ctx.fillRect(ex, ey, 60, 80);
            ctx.fillStyle = '#fff';
            ctx.font = '36px sans-serif';
            ctx.fillText('👹', ex + 12, ey + 50);
            ctx.restore();

            // Damage effects
            if (effect === 'hit') {
                ctx.fillStyle = '#f97316';
                ctx.font = 'black 28px sans-serif';
                ctx.fillText('💥 УДАР!', CANVAS_W / 2 - 50, CANVAS_H / 2);
            }
            if (effect === 'miss') {
                ctx.fillStyle = '#ef4444';
                ctx.font = 'black 24px sans-serif';
                ctx.fillText('❌ ПРОМАХ', CANVAS_W / 2 - 55, CANVAS_H / 2);
            }
            if (effect === 'enemy-hit') {
                ctx.fillStyle = '#ef4444';
                ctx.font = 'black 24px sans-serif';
                ctx.fillText('💀 ВРАЖЕСКИЙ УДАР', CANVAS_W / 2 - 100, CANVAS_H / 2);
            }

            // HP bars
            ctx.fillStyle = '#f1f5f9'; ctx.fillRect(60, 20, 200, 20);
            ctx.fillStyle = playerHP > 30 ? '#10b981' : '#ef4444';
            ctx.fillRect(60, 20, playerHP * 2, 20);
            ctx.fillStyle = '#475569'; ctx.font = 'bold 12px sans-serif';
            ctx.fillText(`${char.name} HP: ${playerHP}`, 65, 35);

            ctx.fillStyle = '#f1f5f9'; ctx.fillRect(CANVAS_W - 260, 20, 200, 20);
            ctx.fillStyle = '#ef4444';
            ctx.fillRect(CANVAS_W - 260, 20, enemyHP * 2, 20);
            ctx.fillStyle = '#475569';
            ctx.fillText(`Враг HP: ${enemyHP}`, CANVAS_W - 255, 35);

            requestAnimationFrame(draw);
        };
        requestAnimationFrame(draw);
    }, [charIdx, playerHP, enemyHP, effect]);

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
                        <span className="text-6xl">⚔️</span>
                    </div>
                    <h1 className="text-4xl font-black text-stone-900 uppercase tracking-tight mb-4">Math Fighter</h1>
                    <p className="text-stone-500 font-bold mb-8">Файтинг! Реши пример — нанеси удар. Победи врага за 3 раунда!</p>
                    
                    <div className="grid grid-cols-2 gap-3 mb-8">
                        {CHARACTERS.map((c, i) => (
                            <button key={c.id} onClick={() => setCharIdx(i)}
                                className={`p-4 rounded-2xl font-black text-sm transition-all border-2 ${charIdx === i ? 'bg-orange-50 border-orange-500 text-orange-600 shadow-lg shadow-orange-100' : 'bg-white border-stone-100 text-stone-400 hover:border-orange-200'}`}>
                                <span className="text-3xl block mb-1">{c.emoji}</span>
                                {c.name}
                            </button>
                        ))}
                    </div>

                    <button onClick={startGame} className="w-full bg-gradient-to-r from-orange-500 to-amber-600 text-white py-5 rounded-2xl font-black text-xl shadow-lg shadow-orange-200 transition-all transform hover:scale-[1.02] active:scale-95">
                        В БОЙ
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
                        {screen === 'win' ? <Trophy size={48} /> : <Swords size={48} />}
                    </div>
                    <h1 className="text-4xl font-black text-stone-900 mb-2 uppercase tracking-tight">
                        {screen === 'win' ? 'Победа!' : 'Поражение'}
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
                    <p className="text-[10px] uppercase font-black text-amber-600 leading-none tracking-widest mb-1">Раунд</p>
                    <p className="text-3xl font-black text-stone-900 leading-none">{round}/3</p>
                </div>

                <div className="text-right">
                    <p className="text-[10px] uppercase font-black text-stone-400 leading-none tracking-widest mb-1">Время</p>
                    <p className={`text-3xl font-black leading-none ${timeLeft < 4 ? 'text-red-500 animate-pulse' : 'text-emerald-600'}`}>{timeLeft}с</p>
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
