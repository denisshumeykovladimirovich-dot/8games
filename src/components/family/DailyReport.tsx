import React from 'react';
import { motion } from 'framer-motion';
import { Star, Trophy, ArrowRight, Lightbulb } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface DailyReportProps {
    day: number;
    userName: string;
    stats: {
        correct: number;
        shapes: string[];
        colors: string[];
    };
    onContinue: () => void;
}

export const DailyReport: React.FC<DailyReportProps> = ({ day, userName, stats, onContinue }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-10 rounded-[3rem] shadow-2xl border-4 border-primary/20 w-full max-w-2xl mx-auto text-center"
        >
            <div className="w-24 h-24 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6 text-yellow-500">
                <Trophy size={48} />
            </div>

            <h2 className="text-3xl font-black text-slate-800 mb-2">Отличная работа! 🥳</h2>
            <p className="text-xl text-slate-500 mb-8">
                Вы с <span className="text-primary font-bold">{userName}</span> сегодня настоящая команда!
            </p>

            <div className="bg-slate-50 rounded-3xl p-6 mb-8 text-left space-y-4">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-green-100 rounded-lg text-green-600">
                        <Star size={20} />
                    </div>
                    <span className="text-lg font-medium text-slate-700">
                        Сегодня успешно выполнено: <span className="font-bold">{stats.correct} заданий</span>
                    </span>
                </div>

                <div className="space-y-2 pl-11">
                    <p className="text-sm text-slate-500">
                        ✨ Ребенок уверенно узнает <span className="font-bold text-slate-700">{stats.colors.join(', ')}</span>
                    </p>
                    <p className="text-sm text-slate-500">
                        ✨ Назвал формы: <span className="font-bold text-slate-700">{stats.shapes.join(', ')}</span>
                    </p>
                </div>
            </div>

            <div className="bg-blue-50 rounded-3xl p-6 mb-10 text-left border border-blue-100">
                <div className="flex items-start gap-4">
                    <div className="p-2 bg-blue-100 rounded-lg text-blue-600 mt-1">
                        <Lightbulb size={24} />
                    </div>
                    <div>
                        <h4 className="font-bold text-blue-900 mb-1">Совет на завтра</h4>
                        <p className="text-blue-800/70 text-sm">
                            Попробуйте во время игры не просто называть цвет, но и искать предметы такого же цвета в комнате!
                        </p>
                    </div>
                </div>
            </div>

            <Button
                onClick={onContinue}
                className="w-full rounded-full py-8 text-2xl font-black bg-primary hover:bg-primary/90 shadow-lg group"
            >
                Продолжить завтра <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" />
            </Button>
        </motion.div>
    );
};
