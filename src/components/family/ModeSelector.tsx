import React from 'react';
import { motion } from 'framer-motion';
import { User, Users, Palette } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ModeSelectorProps {
    onSelect: (mode: 'alone' | 'together' | 'free') => void;
}

export const ModeSelector: React.FC<ModeSelectorProps> = ({ onSelect }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl mx-auto p-4">
            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onSelect('alone')}
                className="bg-white p-8 rounded-[2.5rem] shadow-xl border-4 border-blue-100 flex flex-col items-center gap-4 hover:border-primary transition-colors group"
            >
                <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <User size={40} />
                </div>
                <h3 className="text-2xl font-bold text-slate-800">Играть самому</h3>
                <p className="text-slate-500 text-center text-sm">Ребенок играет самостоятельно</p>
            </motion.button>

            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onSelect('together')}
                className="bg-white p-8 rounded-[2.5rem] shadow-xl border-4 border-orange-100 flex flex-col items-center gap-4 hover:border-orange-400 transition-colors group relative overflow-hidden"
            >
                <div className="absolute top-4 right-4 bg-orange-500 text-white text-[10px] font-bold px-2 py-1 rounded-full animate-pulse">
                    РЕКОМЕНДУЕМ
                </div>
                <div className="w-20 h-20 bg-orange-50 rounded-full flex items-center justify-center text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                    <Users size={40} />
                </div>
                <h3 className="text-2xl font-bold text-slate-800">Играть вместе</h3>
                <p className="text-slate-500 text-center text-sm">Командная игра ребенка и взрослого</p>
            </motion.button>

            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onSelect('free')}
                className="bg-white p-8 rounded-[2.5rem] shadow-xl border-4 border-purple-100 flex flex-col items-center gap-4 hover:border-purple-400 transition-colors group"
            >
                <div className="w-20 h-20 bg-purple-50 rounded-full flex items-center justify-center text-purple-500 group-hover:bg-purple-500 group-hover:text-white transition-colors">
                    <Palette size={40} />
                </div>
                <h3 className="text-2xl font-bold text-slate-800">Свободная игра</h3>
                <p className="text-slate-500 text-center text-sm">Без правил и заданий</p>
            </motion.button>
        </div>
    );
};
