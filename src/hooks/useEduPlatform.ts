/**
 * EduPlatform — React Hook
 * Подключает ядро к любому игровому компоненту
 */

import { useState, useCallback, useRef } from 'react';
import { engine } from '@/lib/edu-platform/core/engine';
import { progress } from '@/lib/edu-platform/core/progress';
import type { Task, EduConfig, PlayerData } from '@/lib/edu-platform/core/types';

interface UseEduPlatformOptions {
    gameId: string;
    config: EduConfig;
}

interface UseEduPlatformReturn {
    task: Task | null;
    score: number;
    combo: number;
    correct: number;
    wrong: number;
    lives: number;
    maxLives: number;
    playerData: PlayerData;
    getNextTask: () => Task | null;
    checkAnswer: (answer: unknown) => boolean;
    resetGame: () => void;
}

export function useEduPlatform({ gameId, config }: UseEduPlatformOptions): UseEduPlatformReturn {
    const [task, setTask] = useState<Task | null>(null);
    const [score, setScore] = useState(0);
    const [combo, setCombo] = useState(0);
    const [correctCount, setCorrectCount] = useState(0);
    const [wrongCount, setWrongCount] = useState(0);
    const [lives, setLives] = useState(3);
    const maxLives = 3;

    const playerDataRef = useRef<PlayerData>(progress.load());

    const getNextTask = useCallback(() => {
        const newTask = engine.getNextTask(config);
        setTask(newTask);
        return newTask;
    }, [config]);

    const checkAnswer = useCallback((answer: unknown): boolean => {
        if (!task) return false;
        const result = engine.checkAnswer(answer, task);

        let pd = playerDataRef.current;
        pd = progress.recordAnswer(pd, config.subject, config.mode, result.correct);

        if (result.correct) {
            setCombo(prev => prev + 1);
            setCorrectCount(prev => prev + 1);
            setScore(prev => prev + 10 + combo * 5);
        } else {
            setCombo(0);
            setWrongCount(prev => prev + 1);
            setLives(prev => Math.max(0, prev - 1));
        }

        playerDataRef.current = pd;
        progress.save(pd);

        return result.correct;
    }, [task, combo, config]);

    const resetGame = useCallback(() => {
        // Save final game result
        let pd = playerDataRef.current;
        pd = progress.recordGame(pd, gameId, score, combo);
        progress.save(pd);
        playerDataRef.current = pd;

        setTask(null);
        setScore(0);
        setCombo(0);
        setCorrectCount(0);
        setWrongCount(0);
        setLives(maxLives);
    }, [gameId, score, combo]);

    return {
        task,
        score,
        combo,
        correct: correctCount,
        wrong: wrongCount,
        lives,
        maxLives,
        playerData: playerDataRef.current,
        getNextTask,
        checkAnswer,
        resetGame,
    };
}
