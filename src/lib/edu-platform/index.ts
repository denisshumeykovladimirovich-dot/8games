/**
 * EduPlatform — Barrel Export
 * Единая точка входа для всего ядра
 */

export { engine, getNextTask, checkAnswer, getSubjects, getSubject } from './core/engine';
export { validator, validate } from './core/validator';
export { progress, loadPlayerData, savePlayerData, recordAnswer, recordGame } from './core/progress';
export { GAME_REGISTRY, getGameById, getGamesByGenre, getGamesBySubject, getGamesByStatus } from './core/gameRegistry';

// Subjects
export { mathSubject } from './core/subjects/math';
export { lettersSubject } from './core/subjects/letters';
export { wordsSubject } from './core/subjects/words';

// Types
export type {
    Task,
    TaskMeta,
    EduConfig,
    ValidationResult,
    ValidatorOptions,
    Subject,
    SubjectId,
    GameInfo,
    GameGenre,
    GameReadinessStatus,
    PlayerData,
    PlayerProfile,
    GameProgress,
    SubjectStats,
} from './core/types';
