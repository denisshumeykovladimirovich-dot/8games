/**
 * Предмет: Математика
 * Режимы: addition, subtraction, multiplication, division, compare
 */

import type { Subject, Task, EduConfig, ValidatorOptions, TaskMeta } from '../types';

function getRandomInt(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle<T>(arr: T[]): T[] {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

function generateTask(params: EduConfig): Task | null {
    const level = Math.max(1, Math.min(100, params.level || 10));
    const mode = params.mode || 'addition';
    const max = level;

    let a: number, b: number, correctAnswer: number;
    let question: string;

    if (mode === 'addition') {
        a = getRandomInt(0, max);
        b = getRandomInt(0, max - a);
        correctAnswer = a + b;
        question = `${a} + ${b} =`;
    } else if (mode === 'subtraction') {
        a = getRandomInt(0, max);
        b = getRandomInt(0, a);
        correctAnswer = a - b;
        question = `${a} − ${b} =`;
    } else if (mode === 'multiplication') {
        const sqrt = Math.floor(Math.sqrt(max)) || 1;
        a = getRandomInt(1, sqrt);
        b = getRandomInt(1, sqrt);
        correctAnswer = a * b;
        if (correctAnswer > max) return generateTask(params);
        question = `${a} × ${b} =`;
    } else if (mode === 'division') {
        b = getRandomInt(1, max);
        correctAnswer = getRandomInt(1, Math.max(1, Math.floor(max / b)));
        a = correctAnswer * b;
        if (a > max * max) return generateTask(params);
        question = `${a} ÷ ${b} =`;
    } else if (mode === 'compare') {
        a = getRandomInt(0, max);
        b = getRandomInt(0, max);
        if (a === b) b = (b + 1) % (max + 1);
        const correctSign = a > b ? '>' : '<';
        question = `${a} ? ${b}  (введите > или <)`;
        return {
            question,
            options: null,
            correctAnswer: correctSign,
            meta: { subject: 'math', mode, level, compare: true },
        };
    } else {
        return generateTask({ ...params, mode: 'addition' });
    }

    // Generate 4 options
    const options = new Set<number>([correctAnswer]);
    while (options.size < 4) {
        const fake = getRandomInt(0, Math.max(max, correctAnswer + 5));
        if (!options.has(fake)) options.add(fake);
    }

    return {
        question,
        options: shuffle([...options]),
        correctAnswer,
        meta: { subject: 'math', mode, level },
    };
}

function validateOptions(meta: TaskMeta): ValidatorOptions {
    return meta.compare ? { compare: 'canonical' } : { compare: 'number' };
}

export const mathSubject: Subject = {
    id: 'math',
    name: 'Математика',
    modes: [
        { id: 'addition', name: 'Сложение' },
        { id: 'subtraction', name: 'Вычитание' },
        { id: 'multiplication', name: 'Умножение' },
        { id: 'division', name: 'Деление' },
        { id: 'compare', name: 'Сравнение' },
    ],
    generateTask,
    validateOptions,
};
