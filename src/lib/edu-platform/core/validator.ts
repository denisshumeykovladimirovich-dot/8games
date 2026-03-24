/**
 * EduPlatform Core — Валидатор ответов
 * Проверяет ответ пользователя по правилам предмета
 */

import type { ValidatorOptions, ValidationResult } from './types';

function canonicalString(s: unknown): string {
    return (s == null ? '' : String(s)).toLowerCase().trim();
}

/**
 * Проверяет ответ пользователя против эталона.
 * @param userAnswer — ответ пользователя (строка или число)
 * @param correctAnswer — эталон из задания
 * @param options — опции от предмета (exact | number | canonical)
 */
export function validate(
    userAnswer: unknown,
    correctAnswer: unknown,
    options?: ValidatorOptions
): ValidationResult {
    const compare = options?.compare ?? 'exact';

    if (compare === 'number') {
        const numUser = Number(userAnswer);
        const numCorrect = Number(correctAnswer);
        return {
            correct: !Number.isNaN(numUser) && numUser === numCorrect,
            normalizedUser: numUser,
        };
    }

    if (compare === 'canonical') {
        const u = canonicalString(userAnswer);
        const c = canonicalString(correctAnswer);
        // Support multiple variants separated by " / " (e.g., "Hello / Hi")
        const variants = c.split(/\s*\/\s*/).map(v => v.trim()).filter(Boolean);
        const isCorrect = variants.length > 1
            ? variants.some(v => v === u)
            : u === c;
        return {
            correct: isCorrect,
            normalizedUser: u,
        };
    }

    // exact
    return {
        correct: userAnswer === correctAnswer,
        normalizedUser: userAnswer as string | number,
    };
}

export const validator = { validate };
