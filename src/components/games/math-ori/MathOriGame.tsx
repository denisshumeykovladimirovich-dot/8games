import { useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { getNextTask, checkAnswer, recordAnswer, recordGame, loadPlayerData, savePlayerData, type Task } from '@/lib/edu-platform';
import { Home, RotateCcw, Trophy, Sparkles, ArrowLeft, Heart, Zap, CheckCircle2, XCircle } from 'lucide-react';

export default function MathOriGame() {
    const [started, setStarted] = useState(false);
    const [task, setTask] = useState<Task | null>(null);
    const [score, setScore] = useState(0);
    const [combo, setCombo] = useState(0);
    const [lives, setLives] = useState(5);
    const [totalAnswered, setTotalAnswered] = useState(0);
    const [mode, setMode] = useState<'addition' | 'subtraction' | 'multiplication'>('addition');
    const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);

    const spawnTask = useCallback(() => {
        const t = getNextTask({ subject: 'math', mode, level: 15 });
        setTask(t);
        setFeedback(null);
    }, [mode]);

    const start = useCallback(() => {
        setStarted(true);
        setScore(0); setCombo(0); setLives(5); setTotalAnswered(0);
        spawnTask();
    }, [spawnTask]);

    const handleAnswer = useCallback((answer: number | string) => {
        if (!task) return;
        const result = checkAnswer(answer, task);
        let pd = loadPlayerData();
        pd = recordAnswer(pd, 'math', mode, result.correct);
        savePlayerData(pd);

        setTotalAnswered(prev => prev + 1);
        if (result.correct) {
            setCombo(prev => prev + 1);
            setScore(prev => prev + 10 + combo * 5);
            setFeedback('correct');
        } else {
            setCombo(0);
            setFeedback('wrong');
            setLives(prev => {
                if (prev <= 1) {
                    setStarted(false);
                    let pd2 = loadPlayerData();
                    pd2 = recordGame(pd2, 'math-ori', score, combo);
                    savePlayerData(pd2);
                    return 0;
                }
                return prev - 1;
            });
        }
        setTimeout(() => spawnTask(), 800);
    }, [task, combo, mode, score, spawnTask]);

    if (!started) {
        return (
            <div className="min-h-screen bg-[#FFFDF7] flex flex-col items-center justify-center p-6 font-sans overflow-hidden relative">
                <div className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-amber-200/20 rounded-full blur-[120px] pointer-events-none" />
                <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-orange-200/10 rounded-full blur-[100px] pointer-events-none" />
                
                <Link to="/" className="absolute top-8 left-8 flex items-center gap-2 text-stone-400 font-bold hover:text-stone-600 transition-colors">
                    <ArrowLeft size={20} /> Назад
                </Link>

                <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white rounded-[3rem] p-12 max-w-md w-full shadow-2xl shadow-amber-900/10 border border-amber-100 text-center relative z-10">
                    <div className="w-28 h-28 bg-gradient-to-br from-amber-100 to-orange-100 rounded-full flex items-center justify-center mx-auto mb-8 border-4 border-white shadow-lg">
                        <span className="text-6xl">🎯</span>
                    </div>
                    <h1 className="text-4xl font-black text-stone-900 uppercase tracking-tight mb-4">MathOri</h1>
                    <p className="text-stone-500 font-bold mb-8">Карточная математика! Выбери правильный ответ и не теряй жизни.</p>
                    
                    <div className="flex flex-wrap gap-2 mb-8 justify-center">
                        {(['addition', 'subtraction', 'multiplication'] as const).map(m => (
                            <button key={m} onClick={() => setMode(m)}
                                className={`px-4 py-2 rounded-xl font-black text-xs transition-all border-2 ${mode === m ? 'bg-orange-500 border-orange-500 text-white shadow-lg shadow-orange-100' : 'bg-white border-stone-100 text-stone-400 hover:border-orange-200'}`}>
                                {m === 'addition' ? 'СЛОЖЕНИЕ' : m === 'subtraction' ? 'ВЫЧИТАНИЕ' : 'УМНОЖЕНИЕ'}
                            </button>
                        ))}
                    </div>

                    <button onClick={start} className="w-full bg-gradient-to-r from-orange-500 to-amber-600 text-white py-5 rounded-2xl font-black text-xl shadow-lg shadow-orange-200 transition-all transform hover:scale-[1.02] active:scale-95">
                        ИГРАТЬ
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
                    <p className="text-[10px] uppercase font-black text-amber-600 leading-none tracking-widest mb-1">Жизни</p>
                    <div className="flex gap-1 justify-center">
                        {Array.from({ length: 5 }).map((_, i) => (
                            <Heart key={i} size={16} fill={i < lives ? "#ef4444" : "transparent"} className={i < lives ? "text-red-500" : "text-stone-200"} />
                        ))}
                    </div>
                </div>

                <div className="text-right">
                    <p className="text-[10px] uppercase font-black text-stone-400 leading-none tracking-widest mb-1">Комбо</p>
                    <p className="text-3xl font-black text-emerald-600 leading-none">x{combo}</p>
                </div>
            </div>

            <div className="relative z-10 max-w-lg w-full">
                <motion.div 
                    animate={feedback === 'wrong' ? { x: [-10, 10, -10, 10, 0] } : {}}
                    className={`bg-white rounded-[3rem] p-12 text-center shadow-2xl border-4 transition-all duration-300 ${
                        feedback === 'correct' ? 'border-emerald-400 shadow-emerald-100' :
                        feedback === 'wrong' ? 'border-red-400 shadow-red-100' :
                        'border-amber-100'
                    }`}
                >
                    <AnimatePresence mode="wait">
                        {feedback ? (
                            <motion.div key="feedback" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }} className="py-10">
                                {feedback === 'correct' ? (
                                    <div className="flex flex-col items-center">
                                        <CheckCircle2 size={80} className="text-emerald-500 mb-4" />
                                        <p className="text-emerald-600 text-3xl font-black uppercase tracking-tight">Верно!</p>
                                    </div>
                                ) : (
                                    <div className="flex flex-col items-center">
                                        <XCircle size={80} className="text-red-500 mb-4" />
                                        <p className="text-red-600 text-3xl font-black uppercase tracking-tight">Ошибка!</p>
                                        <p className="text-stone-400 font-bold mt-2">Правильный ответ: {task?.correctAnswer}</p>
                                    </div>
                                )}
                            </motion.div>
                        ) : task && (
                            <motion.div key="task" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }}>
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
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>
            </div>
        </div>
    );
}
