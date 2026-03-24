import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { GAME_REGISTRY, getGamesByStatus, type GameInfo, type GameGenre } from '@/lib/edu-platform';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Sparkles, Gamepad2, Trophy, Star, Filter, ArrowRight } from 'lucide-react';

const GENRE_LABELS: Record<GameGenre, string> = {
    racing: 'Гонки',
    fighter: 'Бой',
    shooter: 'Стрельба',
    flight: 'Полет',
    puzzle: 'Пазл',
    card: 'Карты',
};

const GENRE_COLORS: Record<GameGenre, string> = {
    racing: 'from-orange-400 to-red-500',
    fighter: 'from-red-400 to-rose-600',
    shooter: 'from-emerald-400 to-teal-600',
    flight: 'from-sky-400 to-blue-600',
    puzzle: 'from-violet-400 to-indigo-600',
    card: 'from-amber-400 to-yellow-600',
};

export default function GamesPage() {
    const [filter, setFilter] = useState<string>('all');

    const pilotMode = true;
    const demoMode = true;

    const catalogGames = (pilotMode || demoMode)
        ? getGamesByStatus('pilot_ready')
        : GAME_REGISTRY;

    const genres = [...new Set(catalogGames.map(g => g.genre))];
    const filtered = filter === 'all'
        ? catalogGames
        : catalogGames.filter(g => g.genre === filter);

    return (
        <div className="min-h-screen bg-[#FFFDF7] text-stone-800 overflow-hidden font-sans">
            <Header />
            
            {/* Background Decorations */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
                <div className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-amber-200/20 rounded-full blur-[120px]" />
                <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-orange-200/10 rounded-full blur-[100px]" />
            </div>

            <header className="relative pt-28 pb-12 md:pt-40 md:pb-20 px-6 z-10">
                <div className="max-w-7xl mx-auto text-center">
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-full px-4 py-1.5 text-sm text-amber-700 mb-6 font-bold"
                    >
                        <Gamepad2 className="w-4 h-4" />
                        Образовательная платформа
                    </motion.div>
                    
                    <motion.h1 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-6xl font-black text-stone-900 mb-6 tracking-tight"
                    >
                        Каталог <span className="bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-500 bg-clip-text text-transparent">Игр</span>
                    </motion.h1>
                    
                    <motion.p 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-stone-500 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-medium"
                    >
                        Выбрано 8 лучших образовательных игр, которые превратят обучение в захватывающее приключение.
                    </motion.p>

                    {/* Filters */}
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="flex flex-wrap justify-center gap-2 md:gap-3"
                    >
                        <button
                            onClick={() => setFilter('all')}
                            className={`px-6 py-2.5 rounded-full text-sm font-black transition-all duration-300 border-2 ${
                                filter === 'all'
                                ? 'bg-orange-500 border-orange-500 text-white shadow-lg shadow-orange-200 scale-105'
                                : 'bg-white border-stone-100 text-stone-500 hover:border-orange-200 hover:text-orange-500'
                            }`}
                        >
                            Все ({catalogGames.length})
                        </button>
                        {genres.map(g => (
                            <button
                                key={g}
                                onClick={() => setFilter(g)}
                                className={`px-6 py-2.5 rounded-full text-sm font-black transition-all duration-300 border-2 ${
                                    filter === g
                                    ? 'bg-orange-500 border-orange-500 text-white shadow-lg shadow-orange-200 scale-105'
                                    : 'bg-white border-stone-100 text-stone-500 hover:border-orange-200 hover:text-orange-500'
                                }`}
                            >
                                {GENRE_LABELS[g as GameGenre] || g}
                            </button>
                        ))}
                    </motion.div>
                </div>
            </header>

            <main className="relative max-w-7xl mx-auto px-6 pb-32 z-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    <AnimatePresence mode="popLayout">
                        {filtered.map((game, index) => (
                            <GameCard key={game.id} game={game} index={index} />
                        ))}
                    </AnimatePresence>
                </div>

                {filtered.length === 0 && (
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-32"
                    >
                        <div className="w-24 h-24 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Filter className="w-10 h-10 text-stone-300" />
                        </div>
                        <h3 className="text-2xl font-bold text-stone-400">Ничего не найдено</h3>
                        <p className="text-stone-400 mt-2">Попробуйте выбрать другую категорию</p>
                    </motion.div>
                )}
            </main>
            <Footer />
        </div>
    );
}

function GameCard({ game, index }: { game: GameInfo, index: number }) {
    const gradientClass = GENRE_COLORS[game.genre] || 'from-stone-400 to-stone-600';

    return (
        <motion.div
            layout
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
        >
            <Link
                to={game.route}
                className="group block relative rounded-[2.5rem] overflow-hidden bg-white border border-amber-100/50 shadow-xl shadow-amber-900/5 hover:shadow-2xl hover:shadow-orange-500/10 transition-all duration-500 hover:-translate-y-2"
            >
                {/* Game Icon/Header */}
                <div className={`h-48 bg-gradient-to-br ${gradientClass} flex items-center justify-center relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
                    <span className="text-7xl relative z-10 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500 drop-shadow-xl">
                        {game.icon}
                    </span>
                    
                    {/* Badge */}
                    <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md border border-white/30 rounded-full px-3 py-1 flex items-center gap-1.5">
                        <Star className="w-3 h-3 text-yellow-300 fill-yellow-300" />
                        <span className="text-[10px] font-black text-white uppercase tracking-wider">Ready</span>
                    </div>
                </div>

                {/* Content */}
                <div className="p-7">
                    <div className="flex items-center justify-between mb-3">
                        <span className="text-[10px] font-black text-orange-500 uppercase tracking-[0.2em]">
                            {GENRE_LABELS[game.genre]}
                        </span>
                    </div>
                    <h3 className="font-black text-stone-900 text-xl mb-3 group-hover:text-orange-600 transition-colors">
                        {game.name}
                    </h3>
                    <p className="text-stone-500 text-sm leading-relaxed line-clamp-2 font-medium mb-6">
                        {game.description}
                    </p>
                    
                    <div className="flex items-center justify-between pt-4 border-t border-stone-50">
                        <div className="flex -space-x-2">
                            {game.subjects.map((s, i) => (
                                <div key={s} className={`w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-[10px] font-bold text-white shadow-sm ${
                                    i % 2 === 0 ? 'bg-amber-400' : 'bg-orange-500'
                                }`}>
                                    {s.charAt(0).toUpperCase()}
                                </div>
                            ))}
                        </div>
                        <div className="flex items-center gap-1 text-orange-500 font-black text-xs uppercase tracking-wider group-hover:gap-2 transition-all">
                            Играть <ArrowRight className="w-4 h-4" />
                        </div>
                    </div>
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-orange-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </Link>
        </motion.div>
    );
}
