import { useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { getNextTask, checkAnswer, recordAnswer, loadPlayerData, savePlayerData, type Task } from '@/lib/edu-platform';
import { Home, RotateCcw, Trophy, Sparkles, ArrowLeft, Swords, Shield, Zap, Heart } from 'lucide-react';

const WARRIORS = [
    { name: 'Самурай', emoji: '🗡️' },
    { name: 'Лучник', emoji: '🏹' },
    { name: 'Рыцарь', emoji: '⚔️' },
    { name: 'Гладиатор', emoji: '🔱' }
];

export default function MathWarriorsGame() {
    const [started, setStarted] = useState(false);
    const [task, setTask] = useState<Task | null>(null);
    const [playerHP, setPlayerHP] = useState(100);
    const [enemyHP, setEnemyHP] = useState(100);
    const [score, setScore] = useState(0);
    const [combo, setCombo] = useState(0);
    const [level, setLevel] = useState(1);
    const [warriorIdx, setWarriorIdx] = useState(0);
    const [feedback, setFeedback] = useState<string | null>(null);

    const spawnTask = useCallback(() => {
        const modes = ['addition', 'subtraction', 'multiplication'];
        const t = getNextTask({ subject: 'math', mode: modes[level % 3], level: 10 + level * 5 });
        setTask(t);
        setFeedback(null);
    }, [level]);

    const start = useCallback(() => {
        setStarted(true);
        setPlayerHP(100); setEnemyHP(100);
        setScore(0); setCombo(0); setLevel(1);
        spawnTask();
    }, [spawnTask]);

    const handleAnswer = useCallback((answer: number | string) => {
        if (!task) return;
        const result = checkAnswer(answer, task);
        let pd = loadPlayerData();
        pd = recordAnswer(pd, 'math', task.meta.mode, result.correct);
        savePlayerData(pd);

        if (result.correct) {
            const dmg = 20 + combo * 5;
            setCombo(prev => prev + 1);
            setScore(prev => prev + 10 + combo * 5);
            setFeedback(`⚔️ -${dmg} HP!`);
            setEnemyHP(prev => {
                const hp = Math.max(0, prev - dmg);
                if (hp <= 0) { 
                    setLevel(l => l + 1); 
                    setEnemyHP(100 + level * 10); 
                    setFeedback('🎉 Уровень пройден!'); 
                }
                return hp <= 0 ? 100 + level * 10 : hp;
            });
        } else {
            setCombo(0);
            setPlayerHP(prev => { 
                if (prev <= 15) { 
                    setStarted(false); 
                    return 0; 
                } 
                return prev - 15; 
            });
            setFeedback(`💀 -15 HP!`);
        }
        setTimeout(() => spawnTask(), 600);
    }, [task, combo, level, spawnTask]);

    if (!started) {
        return (
            <div className="min-h-screen bg-[#FFFDF7] flex flex-col items-center justify-center p-6 font-sans overflow-hidden relative">
                <div className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-amber-200/20 rounded-full blur-[120px] pointer-events-none" />
                <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-orange-200/10 rounded-full blur-[100px] pointer-events-none" />
                
                <Link to="/" className="absolute top-8 left-8 flex items-center gap-2 text-stone-400 font-bold hover:text-stone-600 transition-colors">
                    <ArrowLeft size={20} /> Назад
                </Link>

                <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white rounded-[3rem] p-12 max-w-md w-full shadow-2xl shadow-amber-900/10 border border-amber-100 text-center relative z-10">
                    <div className="w-28 h-28 bg-gradient-to-br from-red-100 to-orange-100 rounded-full flex items-center justify-center mx-auto mb-8 border-4 border-white shadow-lg">
                        <span className="text-6xl">⚔️</span>
                    </div>
                    <h1 className="text-4xl font-black text-stone-900 uppercase tracking-tight mb-4">Math Warriors</h1>
                    <p className="text-stone-500 font-bold mb-8">Бесконечное сражение! Побеждай врагов, повышай уровень и становись сильнее.</p>
                    
                    <div className="grid grid-cols-2 gap-3 mb-8">
                        {WARRIORS.map((w, i) => (
                            <button key={i} onClick={() => setWarriorIdx(i)}
                                className={`p-4 rounded-2xl font-black text-sm transition-all border-2 ${warriorIdx === i ? 'bg-orange-50 border-orange-500 text-orange-600 shadow-lg shadow-orange-100' : 'bg-white border-stone-100 text-stone-400 hover:border-orange-200'}`}>
                                <span className="text-3xl block mb-1">{w.emoji}</span>
                                {w.name}
                            </button>
                        ))}
                    </div>

                    <button onClick={start} className="w-full bg-gradient-to-r from-orange-500 to-amber-600 text-white py-5 rounded-2xl font-black text-xl shadow-lg shadow-orange-200 transition-all transform hover:scale-[1.02] active:scale-95">
                        В БОЙ
                    </button>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#FFFDF7] flex flex-col items-center p-6 font-sans relative overflow-hidden">
            <div className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-amber-200/10 rounded-full blur-[120px] pointer-events-none" />
            
            {/* Header Stats */}
            <div className="w-full max-w-2xl bg-white/80 backdrop-blur-xl rounded-[2rem] p-4 mb-10 shadow-xl shadow-amber-900/5 flex justify-between items-center border border-amber-100 relative z-10 mt-4">
                <div className="flex items-center gap-4">
                    <Link to="/" className="w-12 h-12 flex items-center justify-center bg-stone-50 hover:bg-stone-100 rounded-2xl transition-colors border border-stone-100"><Home className="text-stone-600" size={20} /></Link>
                    <div>
                        <p className="text-[10px] uppercase font-black text-stone-400 leading-none tracking-widest mb-1">Счёт</p>
                        <p className="text-3xl font-black text-orange-600 leading-none">{score}</p>
                    </div>
                </div>
                
                <div className="bg-gradient-to-br from-amber-50 to-orange-50 px-8 py-2 rounded-3xl border-2 border-amber-100 text-center shadow-inner">
                    <p className="text-[10px] uppercase font-black text-amber-600 leading-none tracking-widest mb-1">Уровень</p>
                    <p className="text-3xl font-black text-stone-900 leading-none">{level}</p>
                </div>

                <div className="text-right">
                    <p className="text-[10px] uppercase font-black text-stone-400 leading-none tracking-widest mb-1">Комбо</p>
                    <p className="text-3xl font-black text-emerald-600 leading-none">x{combo}</p>
                </div>
            </div>

            <div className="relative z-10 max-w-lg w-full">
                {/* HP Bars */}
                <div className="grid grid-cols-2 gap-6 mb-8">
                    <div className="bg-white p-4 rounded-2xl shadow-sm border border-stone-100">
                        <div className="flex justify-between items-center mb-2">
                            <span className="font-black text-stone-600 text-xs uppercase">{WARRIORS[warriorIdx].name}</span>
                            <span className="font-black text-emerald-600 text-xs">{playerHP}%</span>
                        </div>
                        <div className="h-3 bg-stone-100 rounded-full overflow-hidden">
                            <motion.div initial={{ width: 0 }} animate={{ width: `${playerHP}%` }} className="h-full bg-emerald-500" />
                        </div>
                    </div>
                    <div className="bg-white p-4 rounded-2xl shadow-sm border border-stone-100">
                        <div className="flex justify-between items-center mb-2">
                            <span className="font-black text-stone-600 text-xs uppercase">Враг Lv.{level}</span>
                            <span className="font-black text-red-600 text-xs">{Math.round(Math.min(100, enemyHP / (100 + (level - 1) * 10) * 100))}%</span>
                        </div>
                        <div className="h-3 bg-stone-100 rounded-full overflow-hidden">
                            <motion.div initial={{ width: 0 }} animate={{ width: `${Math.min(100, enemyHP / (100 + (level - 1) * 10) * 100)}%` }} className="h-full bg-red-500" />
                        </div>
                    </div>
                </div>

                {/* Feedback */}
                <AnimatePresence>
                    {feedback && (
                        <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }} className="text-center text-2xl font-black text-orange-500 mb-6 uppercase tracking-tight">
                            {feedback}
                        </motion.p>
                    )}
                </AnimatePresence>

                {/* Question */}
                {task && (
                    <div className="bg-white rounded-[3rem] p-10 text-center shadow-2xl border border-amber-100">
                        <div className="flex items-center justify-center gap-3 mb-8">
                            <Zap size={24} className="text-orange-500" fill="currentColor" />
                            <p className="text-stone-900 text-5xl font-black">{task.question}</p>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            {(task.options as number[])?.map((opt, i) => (
                                <button key={i} onClick={() => handleAnswer(opt)}
                                    className="px-6 py-5 bg-white border-2 border-stone-100 hover:border-orange-400 hover:bg-orange-50 text-stone-900 font-black text-2xl rounded-2xl shadow-sm transition-all transform hover:scale-105 active:scale-95">
                                    {opt}
                                </button>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
