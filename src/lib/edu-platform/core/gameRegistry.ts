/**
 * EduPlatform — Реестр игр
 * Единый источник правды для всех игр на платформе
 */

import type { GameInfo, GameReadinessStatus, SubjectId } from './types';

const PILOT_READY_ROUTES = new Set([
    '/games/airplane-alphabet',
    '/games/math-racer',
    '/games/math-warriors',
    '/games/math-snake',
    '/games/math-tetris',
    '/games/math-archery',
    '/games/catch-the-gopher',
]);

const BASE_GAME_REGISTRY: Omit<GameInfo, 'status'>[] = [
    {
        id: 'airplane-alphabet',
        name: 'Самолётик алфавит',
        icon: '✈️',
        genre: 'flight',
        subjects: ['math', 'letters', 'words'],
        description: 'Пиксельная игра: управляй самолётиком, набирай буквы и собирай слова.',
        route: '/games/airplane-alphabet',
    },
    {
        id: 'math-racer',
        name: 'Math Racer',
        icon: '🏁',
        genre: 'racing',
        subjects: ['math', 'letters', 'words'],
        description: 'Гонки на знаниях: 6 сезонов, боссы, улучшения.',
        route: '/games/math-racer',
    },
    {
        id: 'math-warriors',
        name: 'Math Warriors',
        icon: '⚔️',
        genre: 'fighter',
        subjects: ['math', 'letters', 'words'],
        description: 'RPG с картой мира, 24 воинами, 6 стихиями и PvP!',
        route: '/games/math-warriors',
    },
    {
        id: 'math-snake',
        name: 'Math Snake',
        icon: '🐍',
        genre: 'puzzle',
        subjects: ['math', 'letters', 'words'],
        description: 'Змейка + математика! Съешь правильный ответ — расти. Ошибся — потеряй хвост.',
        route: '/games/math-snake',
    },
    {
        id: 'math-tetris',
        name: 'Math Tetris',
        icon: '🧱',
        genre: 'puzzle',
        subjects: ['math', 'letters', 'words'],
        description: 'Тетрис с примерами: заполни ряд — реши пример.',
        route: '/games/math-tetris',
    },
    {
        id: 'math-archery',
        name: 'Math Archery',
        icon: '🎯',
        genre: 'shooter',
        subjects: ['math', 'letters', 'words'],
        description: 'Стрельба из лука! Попади в правильный ответ.',
        route: '/games/math-archery',
    },
    {
        id: 'catch-the-gopher',
        name: 'Поймай суслика',
        icon: '🐹',
        genre: 'puzzle',
        subjects: ['math', 'multiplication'],
        description: 'Найди ответ на таблице умножения быстрее, чем суслик убежит!',
        route: '/games/catch-the-gopher',
    },
];

export const GAME_REGISTRY: GameInfo[] = BASE_GAME_REGISTRY.map((game) => ({
    ...game,
    status: PILOT_READY_ROUTES.has(game.route) ? 'pilot_ready' : 'experimental',
}));

export function getGameById(id: string): GameInfo | undefined {
    return GAME_REGISTRY.find(g => g.id === id);
}

export function getGamesByGenre(genre: string): GameInfo[] {
    return GAME_REGISTRY.filter(g => g.genre === genre);
}

export function getGamesBySubject(subject: SubjectId): GameInfo[] {
    return GAME_REGISTRY.filter((g) => g.subjects.includes(subject));
}

export function getGamesByStatus(status: GameReadinessStatus): GameInfo[] {
    return GAME_REGISTRY.filter((g) => g.status === status);
}
