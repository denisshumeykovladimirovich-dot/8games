/**
 * EduPlatform Core — Прогресс
 * Сохранение и загрузка прогресса игрока в localStorage
 */

import type { PlayerData, PlayerProfile, GameProgress, SubjectStats } from './types';

const STORAGE_KEY = 'edu-platform-player';
const CURRENT_VERSION = 1;

function defaultProfile(): PlayerProfile {
    return {
        name: 'Игрок',
        level: 1,
        xp: 0,
        coins: 0,
        totalGames: 0,
        totalCorrect: 0,
        bestCombo: 0,
    };
}

function defaultPlayerData(): PlayerData {
    return {
        profile: defaultProfile(),
        games: {},
        subjects: {},
        achievements: [],
        version: CURRENT_VERSION,
    };
}

function defaultSubjectStats(): SubjectStats {
    return { totalCorrect: 0, totalWrong: 0, byMode: {} };
}

function defaultGameProgress(): GameProgress {
    return { highScore: 0, levelsCompleted: 0, totalPlayed: 0 };
}

/**
 * Загрузить данные игрока из localStorage
 */
export function loadPlayerData(): PlayerData {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return defaultPlayerData();
        const data = JSON.parse(raw) as PlayerData;
        // Migrate if needed
        if (!data.version || data.version < CURRENT_VERSION) {
            return { ...defaultPlayerData(), ...data, version: CURRENT_VERSION };
        }
        return data;
    } catch {
        return defaultPlayerData();
    }
}

/**
 * Сохранить данные игрока в localStorage
 */
export function savePlayerData(data: PlayerData): void {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
        console.warn('[EduPlatform] Ошибка сохранения:', e);
    }
}

/**
 * Записать результат ответа
 */
export function recordAnswer(
    data: PlayerData,
    subjectId: string,
    mode: string,
    correct: boolean
): PlayerData {
    const updated = { ...data };
    // Subject stats
    if (!updated.subjects[subjectId]) {
        updated.subjects[subjectId] = defaultSubjectStats();
    }
    const ss = updated.subjects[subjectId];
    if (correct) {
        ss.totalCorrect++;
        updated.profile.totalCorrect++;
    } else {
        ss.totalWrong++;
    }
    if (!ss.byMode[mode]) {
        ss.byMode[mode] = { correct: 0, wrong: 0 };
    }
    if (correct) ss.byMode[mode].correct++;
    else ss.byMode[mode].wrong++;

    return updated;
}

/**
 * Записать результат игры
 */
export function recordGame(
    data: PlayerData,
    gameId: string,
    score: number,
    combo: number
): PlayerData {
    const updated = { ...data };
    if (!updated.games[gameId]) {
        updated.games[gameId] = defaultGameProgress();
    }
    const gp = updated.games[gameId];
    gp.totalPlayed++;
    if (score > gp.highScore) gp.highScore = score;

    updated.profile.totalGames++;
    if (combo > updated.profile.bestCombo) updated.profile.bestCombo = combo;

    // XP and coins
    updated.profile.xp += Math.floor(score / 10);
    updated.profile.coins += Math.floor(score / 5);

    // Level up every 500 xp
    updated.profile.level = Math.floor(updated.profile.xp / 500) + 1;

    return updated;
}

export const progress = {
    load: loadPlayerData,
    save: savePlayerData,
    recordAnswer,
    recordGame,
};
