/**
 * EduPlatform Core — Движок
 * Единый API для получения заданий и проверки ответов
 */

import type { EduConfig, Task, Subject, SubjectId, ValidationResult } from './types';
import { validate } from './validator';
import { mathSubject } from './subjects/math';
import { lettersSubject } from './subjects/letters';
import { wordsSubject } from './subjects/words';

// ─── Реестр предметов ───

const subjects: Record<SubjectId, Subject> = {
    math: mathSubject,
    letters: lettersSubject,
    words: wordsSubject,
};

/**
 * Получить следующее задание по конфигурации
 */
export function getNextTask(config: EduConfig): Task | null {
    const subject = subjects[config.subject];
    if (!subject) {
        console.warn(`[EduPlatform] Неизвестный предмет: ${config.subject}`);
        return null;
    }
    return subject.generateTask(config);
}

/**
 * Проверить ответ пользователя
 */
export function checkAnswer(
    userAnswer: unknown,
    task: Task
): ValidationResult {
    const subject = subjects[task.meta.subject];
    const options = subject?.validateOptions?.(task.meta);
    return validate(userAnswer, task.correctAnswer, options);
}

/**
 * Получить список предметов
 */
export function getSubjects(): Subject[] {
    return Object.values(subjects);
}

/**
 * Получить конкретный предмет
 */
export function getSubject(id: SubjectId): Subject | undefined {
    return subjects[id];
}

export const engine = {
    getNextTask,
    checkAnswer,
    getSubjects,
    getSubject,
};
