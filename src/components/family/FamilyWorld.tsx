import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WorldState } from '../../lib/family-system/types';

interface FamilyWorldProps {
    world: WorldState;
    isFinale?: boolean;
    previewDay?: number | null;
}

interface WorldObjectConfig {
    x: number;
    y: number;
    w: number;
    src: string;
    zIndex: number;
}

export const FamilyWorld: React.FC<FamilyWorldProps> = ({ world, isFinale, previewDay }) => {
    const isUnlocked = (id: string) => world.unlockedObjects.includes(id);

    const ASSET_PATH = '/assets/family-world/';

    // Refined coordinates based on the "Goal" illustration to prevent clutter
    const OBJECT_CONFIGS: Record<string, WorldObjectConfig> = {
        // Stage 1: Nature
        'tree_1': { x: 5, y: 34, w: 18, zIndex: 10, src: 'tree_left.png' },
        'bush': { x: 14, y: 74, w: 14, zIndex: 35, src: 'bush_left.png' },
        'flower': { x: 22, y: 66, w: 7, zIndex: 35, src: 'flowers.png' },
        'path': { x: 25, y: 65, w: 25, zIndex: 5, src: 'ChatGPT-Image-3-мар.-2026-г_76.gif' }, // Curved path
        'bench': { x: 34, y: 55, w: 10, zIndex: 15, src: 'bench.png' },
        'lamp': { x: 41, y: 46, w: 3.5, zIndex: 20, src: 'lamp.png' },
        'pond': { x: 62, y: 58, w: 28, zIndex: 8, src: 'pond.png' },

        // Stage 2: Buildings
        'swings': { x: 15, y: 50, w: 12, zIndex: 15, src: 'swing.png' },
        'slide': { x: 75, y: 55, w: 11, zIndex: 12, src: 'slide.png' },
        'sandbox': { x: 78, y: 70, w: 4, zIndex: 30, src: 'ChatGPT-Image-3-мар.-2026-г_62.gif' }, // Using pinwheel as sandbox decoration
        'house': { x: 25, y: 48, w: 12, zIndex: 12, src: 'house.png' },
        'bridge': { x: 41, y: 62, w: 10, zIndex: 20, src: 'bridge.png' },
        'fence': { x: 0, y: 0, w: 0, zIndex: 0, src: '' }, // REMOVED

        // Stage 3: Dynamic Elements
        'fountain': { x: 65, y: 50, w: 12, zIndex: 15, src: 'fountain.png' },
        'balloons': { x: 55, y: 25, w: 7, zIndex: 5, src: 'balloons.png' },
        'butterfly': { x: 38, y: 20, w: 3, zIndex: 5, src: 'ChatGPT-Image-3-мар.-2026-г_10.gif' }, // kite as butterfly mix
        'bird': { x: 20, y: 20, w: 2.5, zIndex: 5, src: 'bird.png' },
        'sun_rays': { x: 86, y: 5, w: 11, zIndex: 1, src: 'ChatGPT-Image-3-мар.-2026-г_07.gif' },
        'rainbow': { x: 43, y: 12, w: 28, zIndex: 0, src: 'ChatGPT-Image-3-мар.-2026-г_07.gif' },
        'pinwheel': { x: 75, y: 68, w: 4, zIndex: 40, src: 'ChatGPT-Image-3-мар.-2026-г_62.gif' },

        // Stage 4: Life
        'cat': { x: 31, y: 75, w: 6, zIndex: 50, src: 'cat.png' },
        'bunny': { x: 68, y: 72, w: 6, zIndex: 50, src: 'rabbit.png' },
        'puppy': { x: 38, y: 78, w: 7, zIndex: 55, src: 'dog.png' },
        'squirrel': { x: 12, y: 28, w: 4, zIndex: 25, src: 'squirrel.png' },
        'ducks': { x: 55, y: 65, w: 10, zIndex: 30, src: 'ducks.png' },
        'robot': { x: 92, y: 78, w: 5, zIndex: 60, src: 'robot.png' },
        'tent': { x: 80, y: 68, w: 13, zIndex: 20, src: 'tent.png' },
        'kite': { x: 62, y: 12, w: 5, zIndex: 5, src: 'kite.png' },
        'friendship_tree': { x: 45, y: 35, w: 20, zIndex: 15, src: 'tree_heart.png' }
    };

    return (
        <div className="relative w-full aspect-[3/2] rounded-[3rem] overflow-hidden shadow-2xl border-[12px] border-white bg-[#eef6ff]">
            {/* Background Layer (Cleaned of artifacts) */}
            <div
                className="absolute inset-0 bg-center bg-cover no-repeat"
                style={{ backgroundImage: `url(${ASSET_PATH}bg.png)` }}
            />

            {/* Garland (Only shows when advanced) */}
            {(isUnlocked('friendship_tree') || world.unlockedObjects.length > 25) && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute"
                    style={{ left: '28%', top: '35%', width: '45%', zIndex: 12 }}
                >
                    <img src={`${ASSET_PATH}garland.png`} className="w-full h-auto" alt="Garland" />
                </motion.div>
            )}

            {/* Objects Container */}
            <div className="absolute inset-0">
                <AnimatePresence>
                    {Object.entries(OBJECT_CONFIGS).map(([id, config]) => {
                        if (id === 'fence' || !config.src) return null;

                        const isShown = isUnlocked(id) || (previewDay !== null && Object.keys(OBJECT_CONFIGS)[(previewDay || 1) - 1] === id);

                        if (!isShown) return null;

                        return (
                            <motion.div
                                key={id}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0 }}
                                className="absolute transform-origin-center"
                                style={{
                                    left: `${config.x}%`,
                                    top: `${config.y}%`,
                                    width: `${config.w}%`,
                                    zIndex: config.zIndex
                                }}
                            >
                                <img
                                    src={`${ASSET_PATH}${config.src}`}
                                    alt={id}
                                    className="w-full h-auto block pointer-events-none drop-shadow-sm"
                                    onError={(e) => (e.currentTarget.style.display = 'none')}
                                />
                            </motion.div>
                        );
                    })}
                </AnimatePresence>
            </div>

            {/* Finale Effects */}
            <AnimatePresence>
                {isFinale && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="absolute inset-0 z-[100] flex items-center justify-center bg-white/5 backdrop-blur-md pointer-events-none"
                    >
                        <div className="text-center p-12 bg-white/95 rounded-[4rem] shadow-2xl border-4 border-white transform-gpu">
                            <motion.h1
                                animate={{ scale: [1, 1.05, 1] }}
                                transition={{ repeat: Infinity, duration: 3 }}
                                className="text-5xl font-black text-orange-600 drop-shadow-lg"
                            >
                                НАШ МИР ГОТОВ! 🌍✨
                            </motion.h1>
                            <p className="text-xl font-bold text-slate-700 mt-6 leading-relaxed">
                                Это был чудесный путь! <br />
                                Теперь вы настоящая команда мечтателей.
                            </p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {world.unlockedObjects.length === 0 && !previewDay && (
                <div className="absolute inset-0 flex items-center justify-center z-[110] bg-white/10 backdrop-blur-[2px]">
                    <p className="text-blue-900/40 text-2xl font-black uppercase tracking-widest text-center px-10">
                        Здесь будет ваш семейный парк!
                    </p>
                </div>
            )}
        </div>
    );
};
