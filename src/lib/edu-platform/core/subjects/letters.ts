/**
 * Предмет: Буквы и Слова
 * Режимы: type_word, first_letter, match_letter
 */

import type { Subject, Task, EduConfig, ValidatorOptions, TaskMeta } from '../types';

const WORDS: string[] = [
    'кот', 'дом', 'мяч', 'рот', 'нос',
    'лес', 'мир', 'сок', 'лук', 'мёд',
    'рука', 'нога', 'мама', 'папа', 'каша',
    'река', 'гора', 'небо', 'луна', 'рыба',
    'молоко', 'солнце', 'школа', 'книга', 'ручка',
    'дерево', 'машина', 'яблоко', 'собака', 'кошка',
    'красный', 'зелёный', 'большой', 'далёкий', 'весёлый',
    'бабочка', 'ромашка', 'звёздочка', 'радуга', 'подарок',
];

const ALPHABET = 'абвгдеёжзийклмнопрстуфхцчшщъыьэюя'.split('');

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

function getWord(level: number): string {
    // Higher level → longer words
    const maxLenForLevel = 3 + Math.floor(level / 20);
    const candidates = WORDS.filter(w => w.length <= Math.max(3, maxLenForLevel));
    return candidates[getRandomInt(0, candidates.length - 1)] || WORDS[0];
}

function generateTask(params: EduConfig): Task | null {
    const mode = params.mode || 'type_word';
    const level = Math.max(1, params.level || 1);
    const word = getWord(level);

    if (mode === 'type_word') {
        return {
            question: word.toUpperCase(),
            options: null,
            correctAnswer: word,
            meta: { subject: 'letters', mode, level, hint: 'Набери это слово' },
        };
    }

    if (mode === 'first_letter') {
        const correct = word[0];
        const fakes = shuffle(ALPHABET.filter(l => l !== correct)).slice(0, 3);
        return {
            question: `Первая буква слова «${word}»?`,
            options: shuffle([correct, ...fakes]),
            correctAnswer: correct,
            meta: { subject: 'letters', mode, level },
        };
    }

    if (mode === 'match_letter') {
        const idx = getRandomInt(0, word.length - 1);
        const letter = word[idx];
        return {
            question: `Есть ли буква «${letter}» в слове «${word}»?`,
            options: ['да', 'нет'],
            correctAnswer: 'да',
            meta: { subject: 'letters', mode, level },
        };
    }

    return generateTask({ ...params, mode: 'type_word' });
}

function validateOptions(meta: TaskMeta): ValidatorOptions {
    return { compare: meta.mode === 'type_word' ? 'canonical' : 'exact' };
}

export const lettersSubject: Subject = {
    id: 'letters',
    name: 'Буквы и Слова',
    modes: [
        { id: 'type_word', name: 'Набери слово' },
        { id: 'first_letter', name: 'Первая буква' },
        { id: 'match_letter', name: 'Буква в слове' },
    ],
    generateTask,
    validateOptions,
};
