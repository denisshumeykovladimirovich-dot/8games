/**
 * Предмет: Перевод слов
 * Режимы: ru_en, en_ru, ru_uz, uz_ru, en_uz, uz_en
 */

import type { Subject, Task, EduConfig, ValidatorOptions, TaskMeta } from '../types';

// ─── База слов (сокращённая, расширяется) ───

interface WordEntry {
    ru: string;
    en: string;
    uz: string;
    theme: string;
}

const WORDS_DATA: WordEntry[] = [
    // Животные
    { ru: 'кот', en: 'cat', uz: 'mushuk', theme: 'animals' },
    { ru: 'собака', en: 'dog', uz: 'it', theme: 'animals' },
    { ru: 'рыба', en: 'fish', uz: 'baliq', theme: 'animals' },
    { ru: 'птица', en: 'bird', uz: 'qush', theme: 'animals' },
    { ru: 'лошадь', en: 'horse', uz: 'ot', theme: 'animals' },
    { ru: 'корова', en: 'cow', uz: 'sigir', theme: 'animals' },
    { ru: 'мышь', en: 'mouse', uz: 'sichqon', theme: 'animals' },
    { ru: 'лев', en: 'lion', uz: 'sher', theme: 'animals' },
    { ru: 'медведь', en: 'bear', uz: 'ayiq', theme: 'animals' },
    { ru: 'слон', en: 'elephant', uz: 'fil', theme: 'animals' },
    // Семья
    { ru: 'мама', en: 'mom', uz: 'ona', theme: 'family' },
    { ru: 'папа', en: 'dad', uz: 'ota', theme: 'family' },
    { ru: 'брат', en: 'brother', uz: 'aka', theme: 'family' },
    { ru: 'сестра', en: 'sister', uz: 'opa', theme: 'family' },
    { ru: 'бабушка', en: 'grandma', uz: 'buvi', theme: 'family' },
    { ru: 'дедушка', en: 'grandpa', uz: 'bobo', theme: 'family' },
    // Цвета
    { ru: 'красный', en: 'red', uz: 'qizil', theme: 'colors' },
    { ru: 'синий', en: 'blue', uz: "ko'k", theme: 'colors' },
    { ru: 'зелёный', en: 'green', uz: 'yashil', theme: 'colors' },
    { ru: 'жёлтый', en: 'yellow', uz: 'sariq', theme: 'colors' },
    { ru: 'белый', en: 'white', uz: 'oq', theme: 'colors' },
    { ru: 'чёрный', en: 'black', uz: 'qora', theme: 'colors' },
    // Еда
    { ru: 'хлеб', en: 'bread', uz: 'non', theme: 'food' },
    { ru: 'вода', en: 'water', uz: 'suv', theme: 'food' },
    { ru: 'молоко', en: 'milk', uz: 'sut', theme: 'food' },
    { ru: 'яблоко', en: 'apple', uz: 'olma', theme: 'food' },
    { ru: 'чай', en: 'tea', uz: 'choy', theme: 'food' },
    { ru: 'рис', en: 'rice', uz: 'guruch', theme: 'food' },
    // Числа
    { ru: 'один', en: 'one', uz: 'bir', theme: 'numbers' },
    { ru: 'два', en: 'two', uz: 'ikki', theme: 'numbers' },
    { ru: 'три', en: 'three', uz: 'uch', theme: 'numbers' },
    { ru: 'четыре', en: 'four', uz: "to'rt", theme: 'numbers' },
    { ru: 'пять', en: 'five', uz: 'besh', theme: 'numbers' },
    { ru: 'десять', en: 'ten', uz: "o'n", theme: 'numbers' },
    // Природа
    { ru: 'солнце', en: 'sun', uz: 'quyosh', theme: 'nature' },
    { ru: 'луна', en: 'moon', uz: 'oy', theme: 'nature' },
    { ru: 'звезда', en: 'star', uz: 'yulduz', theme: 'nature' },
    { ru: 'дерево', en: 'tree', uz: 'daraxt', theme: 'nature' },
    { ru: 'цветок', en: 'flower', uz: 'gul', theme: 'nature' },
    { ru: 'река', en: 'river', uz: "daryo", theme: 'nature' },
    // Дом
    { ru: 'дом', en: 'house', uz: 'uy', theme: 'home' },
    { ru: 'окно', en: 'window', uz: 'deraza', theme: 'home' },
    { ru: 'дверь', en: 'door', uz: 'eshik', theme: 'home' },
    { ru: 'стол', en: 'table', uz: 'stol', theme: 'home' },
    { ru: 'стул', en: 'chair', uz: "stul", theme: 'home' },
    { ru: 'книга', en: 'book', uz: 'kitob', theme: 'home' },
    // Школа
    { ru: 'школа', en: 'school', uz: 'maktab', theme: 'school' },
    { ru: 'учитель', en: 'teacher', uz: "o'qituvchi", theme: 'school' },
    { ru: 'ученик', en: 'student', uz: "o'quvchi", theme: 'school' },
    { ru: 'ручка', en: 'pen', uz: 'ruchka', theme: 'school' },
    { ru: 'тетрадь', en: 'notebook', uz: 'daftar', theme: 'school' },
    // Тело
    { ru: 'голова', en: 'head', uz: 'bosh', theme: 'body' },
    { ru: 'рука', en: 'hand', uz: "qo'l", theme: 'body' },
    { ru: 'нога', en: 'leg', uz: 'oyoq', theme: 'body' },
    { ru: 'глаз', en: 'eye', uz: "ko'z", theme: 'body' },
    { ru: 'нос', en: 'nose', uz: 'burun', theme: 'body' },
    { ru: 'рот', en: 'mouth', uz: "og'iz", theme: 'body' },
];

type LangKey = 'ru' | 'en' | 'uz';

function parseLangs(mode: string): { from: LangKey; to: LangKey } {
    const parts = mode.split('_') as LangKey[];
    if (parts.length === 2 && parts[0] && parts[1]) {
        return { from: parts[0], to: parts[1] };
    }
    return { from: 'ru', to: 'en' };
}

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
    const mode = params.mode || 'ru_en';
    const level = Math.max(1, params.level || 1);
    const { from, to } = parseLangs(mode);

    // Simple level scaling: more words available at higher levels
    const maxIdx = Math.min(WORDS_DATA.length, 10 + Math.floor(level / 2));
    const pool = WORDS_DATA.slice(0, maxIdx);
    const entry = pool[getRandomInt(0, pool.length - 1)];

    if (!entry) return null;

    const question = entry[from];
    const correctAnswer = entry[to];

    const langHints: Record<string, string> = {
        ru_en: 'Переведи на английский',
        en_ru: 'Переведи на русский',
        ru_uz: 'Переведи на узбекский',
        uz_ru: 'Переведи на русский',
        en_uz: 'Переведи на узбекский',
        uz_en: 'Переведи на английский',
    };

    return {
        question: String(question).trim(),
        options: null,
        correctAnswer: String(correctAnswer).trim(),
        meta: {
            subject: 'words',
            mode,
            level,
            fromLang: from,
            toLang: to,
            hint: langHints[mode] || 'Переведи слово',
        },
    };
}

function validateOptions(_meta: TaskMeta): ValidatorOptions {
    return { compare: 'canonical' };
}

export const wordsSubject: Subject = {
    id: 'words',
    name: 'Перевод слов',
    modes: [
        { id: 'ru_en', name: 'Русский → Английский' },
        { id: 'en_ru', name: 'Английский → Русский' },
        { id: 'ru_uz', name: 'Русский → Узбекский' },
        { id: 'uz_ru', name: 'Узбекский → Русский' },
        { id: 'en_uz', name: 'Английский → Узбекский' },
        { id: 'uz_en', name: 'Узбекский → Английский' },
    ],
    generateTask,
    validateOptions,
};

export { WORDS_DATA };
