import { useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { getNextTask, checkAnswer, recordAnswer, loadPlayerData, savePlayerData, type Task } from '@/lib/edu-platform';
import { Home, RotateCcw, Trophy, Sparkles, ArrowLeft, Settings, Zap, CheckCircle2 } from 'lucide-react';

interface Bolt { id: number; task: Task; solved: boolean; rotation: number; }

function createBolts(count: number): Bolt[] {
    const bolts: Bolt[] = [];
    for (let i = 0; i < count; i++) {
        const task = getNextTask({ subject: 'math', mode: 'addition', level: 15 });
        if (task) bolts.push({ id: i, task, solved: false, rotation: Math.random() * 360 });
    }
    return bolts;
}

export default function ScrewOutGame() {
    const [started, setStarted] = useState(false);
    const [bolts, setBolts] = useState<Bolt[]>([]);
    const [selectedBolt, setSelectedBolt] = useState<number | null>(null);
    const [score, setScore] = useState(0);
    const [combo, setCombo] = useState(0);
    const [level, setLevel] = useState(1);

    const start = useCallback(() => {
        setBolts(createBolts(4 + level));
        setSelectedBolt(null);
        setScore(0);
        setCombo(0);
        setStarted(true);
    }, [level]);

    const handleAnswer = useCallback((answer: number | string) => {
        if (selectedBolt === null) return;
        const bolt = bolts.find(b => b.id === selectedBolt);
        if (!bolt) return;
        const result = checkAnswer(answer, bolt.task);

        let pd = loadPlayerData();
        pd = recordAnswer(pd, 'math', bolt.task.meta.mode, result.correct);
        savePlayerData(pd);

        if (result.correct) {
            setCombo(prev => prev + 1);
            setScore(prev => prev + 10 + combo * 5);
            setBolts(prev => prev.map(b => b.id === selectedBolt ? { ...b, solved: true } : b));
            setSelectedBolt(null);

            const remaining = bolts.filter(b => !b.solved && b.id !== selectedBolt).length;
            if (remaining === 0) {
                setLevel(prev => prev + 1);
                setTimeout(() => setBolts(createBolts(4 + level + 1)), 500);
            }
        } else {
            setCombo(0);
        }
    }, [selectedBolt, bolts, combo, level]);

    const currentTask = selectedBolt !== null ? bolts.find(b => b.id === selectedBolt)?.task : null;

    if (!started) {
        return (
            <div className="min-h-screen bg-[#FFFDF7] flex flex-col items-center justify-center p-6 font-sans overflow-hidden relative">
                <div className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-amber-200/20 rounded-full blur-[120px] pointer-events-none" />
                <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-orange-200/10 rounded-full blur-[100px] pointer-events-none" />
                
                <Link to="/" className="absolute top-8 left-8 flex items-center gap-2 text-stone-400 font-bold hover:text-stone-600 transition-colors">
                    <ArrowLeft size={20} /> Назад
                </Link>

                <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white rounded-[3rem] p-12 max-w-md w-full shadow-2xl shadow-amber-900/10 border border-amber-100 text-center relative z-10">
                    <div className="w-28 h-28 bg-gradient-to-br from-amber-100 to-yellow-100 rounded-full flex items-center justify-center mx-auto mb-8 border-4 border-white shadow-lg">
                        <span className="text-6xl">🔩</span>
                    </div>
                    <h1 className="text-4xl font-black text-stone-900 uppercase tracking-tight mb-4">ScrewOut</h1>
                    <p className="text-stone-500 font-bold mb-8">Выкрути все болты! Каждый болт — это математический пример, который нужно решить.</p>
                    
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
                    <p className="text-[10px] uppercase font-black text-amber-600 leading-none tracking-widest mb-1">Уровень</p>
                    <p className="text-3xl font-black text-stone-900 leading-none">{level}</p>
                </div>

                <div className="text-right">
                    <p className="text-[10px] uppercase font-black text-stone-400 leading-none tracking-widest mb-1">Комбо</p>
                    <p className="text-3xl font-black text-emerald-600 leading-none">x{combo}</p>
                </div>
            </div>

            <div className="relative z-10 flex flex-col items-center w-full max-w-2xl">
                {/* Bolts plate */}
                <div className="bg-white border-4 border-amber-100 rounded-[3rem] p-12 mb-10 shadow-2xl relative" style={{ width: 360, height: 360 }}>
                    {bolts.map(bolt => {
                        const angle = (bolt.id / bolts.length) * Math.PI * 2;
                        const cx = 150 + Math.cos(angle) * 110;
                        const cy = 150 + Math.sin(angle) * 110;
                        return (
                            <motion.button
                                key={bolt.id}
                                initial={false}
                                animate={{ 
                                    scale: bolt.solved ? 0.8 : selectedBolt === bolt.id ? 1.2 : 1,
                                    rotate: selectedBolt === bolt.id ? 360 : 0
                                }}
                                transition={{ duration: 0.5 }}
                                onClick={() => !bolt.solved && setSelectedBolt(bolt.id)}
                                disabled={bolt.solved}
                                className={`absolute w-16 h-16 rounded-full font-black text-2xl flex items-center justify-center transition-all ${
                                    bolt.solved ? 'bg-emerald-100 text-emerald-500 opacity-50' :
                                    selectedBolt === bolt.id ? 'bg-orange-500 text-white shadow-xl shadow-orange-200' :
                                    'bg-stone-100 text-stone-400 hover:bg-orange-100 hover:text-orange-500 border-2 border-stone-200'
                                }`}
                                style={{ left: cx, top: cy }}
                            >
                                {bolt.solved ? <CheckCircle2 size={32} /> : '🔩'}
                            </motion.button>
                        );
                    })}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="w-24 h-24 rounded-3xl bg-amber-50 border-2 border-amber-100 flex items-center justify-center">
                            <Settings className="text-amber-200 animate-spin-slow" size={48} />
                        </div>
                    </div>
                </div>

                {/* Question panel */}
                <AnimatePresence mode="wait">
                    {currentTask ? (
                        <motion.div key="task" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }} className="bg-white rounded-[2.5rem] p-8 w-full max-w-md text-center shadow-xl border border-amber-100">
                            <div className="flex items-center justify-center gap-3 mb-6">
                                <Zap size={24} className="text-orange-500" fill="currentColor" />
                                <p className="text-stone-900 text-4xl font-black">{currentTask.question}</p>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                {(currentTask.options as number[])?.map((opt, i) => (
                                    <button key={i} onClick={() => handleAnswer(opt)}
                                        className="px-6 py-4 bg-white border-2 border-stone-100 hover:border-orange-400 hover:bg-orange-50 text-stone-900 font-black text-2xl rounded-2xl shadow-sm transition-all transform hover:scale-105 active:scale-95">
                                        {opt}
                                    </button>
                                ))}
                            </div>
                        </motion.div>
                    ) : (
                        <motion.p key="hint" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-stone-400 font-bold text-lg bg-white/50 px-6 py-3 rounded-full border border-stone-100">
                            Нажми на 🔩 чтобы начать откручивать
                        </motion.p>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
