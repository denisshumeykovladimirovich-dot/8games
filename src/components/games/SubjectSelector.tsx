import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Calculator,
    Type,
    BookOpen,
    Gamepad2,
    Settings2,
    CheckCircle2,
    ChevronRight,
    Globe
} from 'lucide-react';
import {
    getSubject,
    getSubjects,
    type SubjectId,
    type EduConfig,
    type GameInfo
} from '@/lib/edu-platform';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { trackTelemetry } from '@/lib/analytics/telemetry';

interface SubjectSelectorProps {
    game: GameInfo;
    onStart: (config: EduConfig) => void;
}

const SubjectSelector: React.FC<SubjectSelectorProps> = ({ game, onStart }) => {
    const [selectedSubjectId, setSelectedSubjectId] = useState<SubjectId>(
        (game.subjects[0] as SubjectId) || 'math'
    );
    const [selectedMode, setSelectedMode] = useState<string>('');
    const [level, setLevel] = useState(1);

    const subjects = useMemo(() => {
        return getSubjects().filter(s => game.subjects.includes(s.id));
    }, [game.subjects]);

    const currentSubject = useMemo(() => {
        return getSubject(selectedSubjectId);
    }, [selectedSubjectId]);

    useEffect(() => {
        if (currentSubject && !selectedMode) {
            setSelectedMode(currentSubject.modes[0].id);
        }
    }, [currentSubject, selectedMode]);

    // При смене предмета сбрасываем режим на первый доступный
    const handleSubjectChange = (id: SubjectId) => {
        setSelectedSubjectId(id);
        const s = getSubject(id);
        if (s) {
            setSelectedMode(s.modes[0].id);
        }
    };

    const subjectIcons: Record<SubjectId, React.ReactNode> = {
        math: <Calculator className="w-5 h-5" />,
        letters: <Type className="w-5 h-5" />,
        words: <BookOpen className="w-5 h-5" />,
    };

    const handleStart = () => {
        trackTelemetry('session_start', game.id);
        onStart({
            subject: selectedSubjectId,
            mode: selectedMode,
            level: level,
        });
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-[500px] p-6">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-xl w-full"
            >
                <Card className="p-8 bg-card/50 backdrop-blur-xl border-border shadow-2xl rounded-3xl overflow-hidden relative">
                    {/* Декор */}
                    <div className="absolute -top-24 -right-24 w-48 h-48 bg-accent/10 rounded-full blur-3xl" />
                    <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-primary/10 rounded-full blur-3xl" />

                    <div className="relative z-10">
                        <div className="flex items-center gap-3 mb-8">
                            <div className="p-3 bg-accent/20 rounded-2xl text-accent">
                                <Gamepad2 size={28} />
                            </div>
                            <div>
                                <h2 className="text-3xl font-bold text-foreground">{game.name}</h2>
                                <p className="text-muted-foreground text-sm">Настройте параметры обучения</p>
                            </div>
                        </div>

                        {/* Выбор предмета */}
                        <div className="mb-8">
                            <label className="text-xs uppercase tracking-widest font-bold text-muted-foreground mb-4 block">
                                1. Выберите предмет
                            </label>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                {subjects.map((s) => (
                                    <button
                                        key={s.id}
                                        onClick={() => handleSubjectChange(s.id)}
                                        className={`flex items-center gap-3 p-4 rounded-2xl border-2 transition-all text-left ${selectedSubjectId === s.id
                                                ? 'border-accent bg-accent/5 shadow-[0_0_20px_rgba(var(--accent),0.1)]'
                                                : 'border-border bg-background hover:border-accent/50'
                                            }`}
                                    >
                                        <div className={`p-2 rounded-xl ${selectedSubjectId === s.id ? 'bg-accent text-accent-foreground' : 'bg-muted text-muted-foreground'}`}>
                                            {subjectIcons[s.id]}
                                        </div>
                                        <span className="font-semibold text-sm">{s.name}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Выбор режима */}
                        <AnimatePresence mode="wait">
                            {currentSubject && (
                                <motion.div
                                    key={selectedSubjectId}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="mb-8"
                                >
                                    <label className="text-xs uppercase tracking-widest font-bold text-muted-foreground mb-4 block">
                                        2. Режим обучения
                                    </label>
                                    <div className="flex flex-wrap gap-2">
                                        {currentSubject.modes.map((m) => (
                                            <button
                                                key={m.id}
                                                onClick={() => setSelectedMode(m.id)}
                                                className={`px-4 py-2.5 rounded-xl border transition-all text-sm font-medium ${selectedMode === m.id
                                                        ? 'bg-foreground text-background border-foreground shadow-lg'
                                                        : 'bg-background text-foreground border-border hover:bg-muted'
                                                    }`}
                                            >
                                                {m.name}
                                            </button>
                                        ))}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Выбор сложности */}
                        <div className="mb-10">
                            <div className="flex items-center justify-between mb-4">
                                <label className="text-xs uppercase tracking-widest font-bold text-muted-foreground">
                                    3. Сложность
                                </label>
                                <span className="text-xs font-bold bg-accent/20 text-accent px-2 py-1 rounded">
                                    Уровень {level}
                                </span>
                            </div>
                            <input
                                type="range"
                                min="1"
                                max="10"
                                value={level}
                                onChange={(e) => setLevel(parseInt(e.target.value))}
                                className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-accent"
                            />
                            <div className="flex justify-between mt-2 text-[10px] text-muted-foreground font-bold uppercase">
                                <span>Новичок</span>
                                <span>Профи</span>
                            </div>
                        </div>

                        <Button
                            onClick={handleStart}
                            data-testid="start-session-btn"
                            className="w-full h-14 rounded-2xl bg-accent hover:bg-accent/90 text-accent-foreground text-lg font-bold shadow-xl shadow-accent/20 group overflow-hidden relative"
                        >
                            <span className="relative z-10 flex items-center justify-center gap-2">
                                НАЧАТЬ ИГРУ
                                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </span>
                            <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                        </Button>
                    </div>
                </Card>
            </motion.div>
        </div>
    );
};

export default SubjectSelector;
