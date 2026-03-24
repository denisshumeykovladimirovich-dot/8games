import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ChildProfile } from '@/lib/family-system/types';

interface ProfileSetupProps {
    onSave: (profile: ChildProfile) => void;
}

const AVATARS = [
    "🐱", "🐶", "🦊", "🦁", "🐰", "🐻", "🐼"
];

export const ProfileSetup: React.FC<ProfileSetupProps> = ({ onSave }) => {
    const [name, setName] = useState('');
    const [age, setAge] = useState(3);
    const [avatarId, setAvatarId] = useState(0);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim()) return;
        onSave({ name, age, avatarId });
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white p-10 rounded-[2.5rem] shadow-2xl border-4 border-blue-50 w-full max-w-lg mx-auto"
        >
            <h2 className="text-3xl font-bold text-slate-800 mb-8 text-center">Давай знакомиться! ✨</h2>

            <form onSubmit={handleSubmit} className="space-y-8">
                <div>
                    <label className="block text-sm font-bold text-slate-500 mb-2 ml-1">Как тебя зовут?</label>
                    <Input
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Введи имя"
                        className="rounded-full py-6 px-6 text-lg border-2 border-slate-100 focus:border-primary transition-all shadow-inner"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-bold text-slate-500 mb-2 ml-1">Сколько тебе лет?</label>
                    <div className="flex justify-between gap-4">
                        {[3, 4, 5].map((v) => (
                            <button
                                key={v}
                                type="button"
                                onClick={() => setAge(v)}
                                className={`flex-1 py-4 rounded-3xl font-bold text-xl transition-all ${age === v
                                        ? 'bg-primary text-white shadow-lg scale-105'
                                        : 'bg-slate-50 text-slate-400 hover:bg-slate-100'
                                    }`}
                            >
                                {v}
                            </button>
                        ))}
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-bold text-slate-500 mb-4 ml-1">Выбери аватара</label>
                    <div className="flex flex-wrap justify-center gap-4">
                        {AVATARS.map((emoji, idx) => (
                            <button
                                key={idx}
                                type="button"
                                onClick={() => setAvatarId(idx)}
                                className={`text-4xl p-4 rounded-3xl transition-all ${avatarId === idx
                                        ? 'bg-yellow-100 scale-125 shadow-md'
                                        : 'hover:bg-slate-50'
                                    }`}
                            >
                                {emoji}
                            </button>
                        ))}
                    </div>
                </div>

                <Button
                    type="submit"
                    className="w-full rounded-full py-8 text-2xl font-black bg-accent hover:bg-accent/90 shadow-lg hover:scale-[1.02] active:scale-95 transition-all mt-4"
                >
                    Готово! Поехали! 🚀
                </Button>
            </form>
        </motion.div>
    );
};
