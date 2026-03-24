import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Info, X, Check, RotateCcw, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ParentOverlayProps {
    instruction: string;
    teachingTip?: string;
    isMessageStep?: boolean;
    onDismiss: () => void;
    onValidate?: (success: boolean) => void;
}

export const ParentOverlay: React.FC<ParentOverlayProps> = ({
    instruction,
    teachingTip,
    isMessageStep,
    onDismiss,
    onValidate
}) => {
    const [isVisible, setIsVisible] = useState(true);

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="fixed top-24 left-1/2 -translate-x-1/2 z-[100] w-full max-w-2xl px-4"
                >
                    <div className="bg-slate-900/95 backdrop-blur-xl text-white p-5 rounded-[2rem] shadow-2xl border border-white/10 flex flex-col gap-4">
                        <div className="flex items-start gap-4">
                            <div className="bg-orange-500 p-2.5 rounded-2xl mt-1 shrink-0">
                                <Info size={24} className="text-white" />
                            </div>
                            <div className="flex-1">
                                <span className="text-[10px] uppercase tracking-widest font-black text-orange-400 block mb-1">
                                    Подсказка для взрослого
                                </span>
                                <p className="text-xl font-bold leading-tight">
                                    {instruction}
                                </p>

                                {teachingTip && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        className="mt-3 p-3 bg-blue-500/20 rounded-xl border border-blue-400/30 text-blue-200 text-sm italic"
                                    >
                                        💡 Совет: {teachingTip}
                                    </motion.div>
                                )}
                            </div>
                            <button
                                onClick={() => {
                                    setIsVisible(false);
                                    onDismiss();
                                }}
                                className="p-2 hover:bg-white/10 rounded-full transition-colors"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {isMessageStep && onValidate && (
                            <div className="flex gap-3 pt-2 border-t border-white/10">
                                <Button
                                    onClick={() => onValidate(true)}
                                    className="flex-1 bg-green-600 hover:bg-green-700 rounded-full py-6 text-lg font-bold gap-2"
                                >
                                    <Check size={20} /> Ребенок сказал верно
                                </Button>
                                <Button
                                    variant="outline"
                                    onClick={() => onValidate(false)}
                                    className="flex-1 border-white/20 hover:bg-white/10 rounded-full py-6 text-lg font-bold gap-2"
                                >
                                    <RotateCcw size={20} /> Попробуем еще
                                </Button>
                            </div>
                        )}
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
