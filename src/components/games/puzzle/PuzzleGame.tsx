import { useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { getNextTask, recordAnswer, loadPlayerData, savePlayerData } from '@/lib/edu-platform';
import { Home, RotateCcw, Trophy, Sparkles, ArrowLeft } from 'lucide-react';

const GRID_SIZE = 4;
const TOTAL_PAIRS = (GRID_SIZE * GRID_SIZE) / 2;

interface PuzzleCard { id: number; value: string; matched: boolean; flipped: boolean; }

function generatePuzzleCards(): PuzzleCard[] {
    const tasks: { q: string; a: string }[] = [];
    for (let i = 0; i < TOTAL_PAIRS; i++) {
        const t = getNextTask({ subject: 'math', mode: 'addition', level: 10 });
        if (t) tasks.push({ q: t.question, a: String(t.correctAnswer) });
    }
    const cards: PuzzleCard[] = [];
    tasks.forEach((t, i) => {
        cards.push({ id: i * 2, value: t.q, matched: false, flipped: false });
        cards.push({ id: i * 2 + 1, value: t.a, matched: false, flipped: false });
    });
    // Shuffle
    for (let i = cards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cards[i], cards[j]] = [cards[j], cards[i]];
    }
    return cards;
}

export default function PuzzleGame() {
    const [started, setStarted] = useState(false);
    const [cards, setCards] = useState<PuzzleCard[]>([]);
    const [flippedIds, setFlippedIds] = useState<number[]>([]);
    const [moves, setMoves] = useState(0);
    const [matched, setMatched] = useState(0);
    const [score, setScore] = useState(0);

    const start = useCallback(() => {
        setCards(generatePuzzleCards());
        setFlippedIds([]);
        setMoves(0);
        setMatched(0);
        setScore(0);
        setStarted(true);
    }, []);

    const handleFlip = useCallback((id: number) => {
        if (flippedIds.length >= 2) return;
        const card = cards.find(c => c.id === id);
        if (!card || card.matched || card.flipped) return;

        const newCards = cards.map(c => c.id === id ? { ...c, flipped: true } : c);
        setCards(newCards);
        const newFlipped = [...flippedIds, id];
        setFlippedIds(newFlipped);

        if (newFlipped.length === 2) {
            setMoves(prev => prev + 1);
            const [a, b] = newFlipped.map(fid => newCards.find(c => c.id === fid)!);

            // Check if question matches answer
            const pairIdx = (cid: number) => Math.floor(cid / 2);
            const isMatch = pairIdx(a.id) === pairIdx(b.id);

            setTimeout(() => {
                if (isMatch) {
                    setCards(prev => prev.map(c => (c.id === a.id || c.id === b.id) ? { ...c, matched: true } : c));
                    setMatched(prev => prev + 1);
                    setScore(prev => prev + 20);
                    let pd = loadPlayerData();
                    pd = recordAnswer(pd, 'math', 'addition', true);
                    savePlayerData(pd);
                } else {
                    setCards(prev => prev.map(c => (c.id === a.id || c.id === b.id) ? { ...c, flipped: false } : c));
                }
                setFlippedIds([]);
            }, 800);
        }
    }, [cards, flippedIds]);

    const won = matched === TOTAL_PAIRS;

    if (!started) {
        return (
            <div className="min-h-screen bg-[#FFFDF7] flex flex-col items-center justify-center p-6 font-sans overflow-hidden relative">
                <div className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-amber-200/20 rounded-full blur-[120px] pointer-events-none" />
                <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-orange-200/10 rounded-full blur-[100px] pointer-events-none" />
                
                <Link to="/" className="absolute top-8 left-8 flex items-center gap-2 text-stone-400 font-bold hover:text-stone-600 transition-colors">
                    <ArrowLeft size={20} /> Назад
                </Link>

                <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white rounded-[3rem] p-12 max-w-md w-full shadow-2xl shadow-amber-900/10 border border-amber-100 text-center relative z-10">
                    <div className="w-28 h-28 bg-gradient-to-br from-violet-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-8 border-4 border-white shadow-lg">
                        <span className="text-6xl">🧩</span>
                    </div>
                    <h1 className="text-4xl font-black text-stone-900 uppercase tracking-tight mb-4">Математический Пазл</h1>
                    <p className="text-stone-500 font-bold mb-10">Найди пары! Соедини примеры с правильными ответами.</p>
                    <button onClick={start} className="w-full bg-gradient-to-r from-violet-500 to-purple-600 text-white py-5 rounded-2xl font-black text-xl shadow-lg shadow-purple-200 transition-all transform hover:scale-[1.02] active:scale-95">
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
                    <p className="text-[10px] uppercase font-black text-amber-600 leading-none tracking-widest mb-1">Пары</p>
                    <p className="text-3xl font-black text-stone-900 leading-none">{matched}/{TOTAL_PAIRS}</p>
                </div>

                <div className="text-right">
                    <p className="text-[10px] uppercase font-black text-stone-400 leading-none tracking-widest mb-1">Ходы</p>
                    <p className="text-3xl font-black text-emerald-600 leading-none">{moves}</p>
                </div>
            </div>

            <div className="relative z-10 max-w-md w-full">
                <div className="grid grid-cols-4 gap-4">
                    {cards.map(card => (
                        <motion.button
                            key={card.id}
                            whileHover={!card.matched && !card.flipped ? { scale: 1.05 } : {}}
                            whileTap={!card.matched && !card.flipped ? { scale: 0.95 } : {}}
                            onClick={() => handleCellClick(card.id)}
                            disabled={card.matched || card.flipped}
                            className={`aspect-square rounded-2xl font-black text-sm transition-all duration-300 border-b-4 ${
                                card.matched ? 'bg-emerald-50 border-emerald-200 text-emerald-600' :
                                card.flipped ? 'bg-gradient-to-br from-violet-400 to-purple-500 border-purple-700 text-white shadow-lg' :
                                'bg-white border-stone-100 text-transparent hover:border-amber-200 shadow-sm'
                            }`}
                        >
                            {card.flipped || card.matched ? card.value : '?'}
                        </motion.button>
                    ))}
                </div>
            </div>

            <AnimatePresence>
                {won && (
                    <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="fixed bottom-10 left-4 right-4 z-50">
                        <div className="max-w-md mx-auto bg-white p-8 rounded-[2.5rem] shadow-2xl border-4 border-emerald-400 flex flex-col items-center text-center">
                            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-4">
                                <Trophy size={32} />
                            </div>
                            <h2 className="text-stone-900 text-2xl font-black mb-2">Победа!</h2>
                            <p className="text-stone-500 font-bold mb-6">Все пары найдены за {moves} ходов!</p>
                            <button onClick={start} className="bg-gradient-to-r from-orange-500 to-amber-500 text-white px-10 py-4 rounded-2xl font-black text-xl shadow-lg shadow-orange-200 hover:scale-105 active:scale-95 transition-transform flex items-center gap-2">
                                ЕЩЁ РАЗ <RotateCcw size={24} />
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
