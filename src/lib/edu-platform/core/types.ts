/**
 * EduPlatform Core — Типы данных
 * Единые интерфейсы для всей платформы
 */

// ─── Задание (Task) ───

export interface Task {
  question: string;
  options: string[] | number[] | null;
  correctAnswer: string | number;
  meta: TaskMeta;
}

export interface TaskMeta {
  subject: SubjectId;
  mode: string;
  level: number;
  hint?: string;
  [key: string]: unknown;
}

// ─── Конфигурация ───

export interface EduConfig {
  subject: SubjectId;
  mode: string;
  level: number;
  [key: string]: unknown;
}

// ─── Валидация ───

export type CompareMode = 'exact' | 'number' | 'canonical';

export interface ValidatorOptions {
  compare?: CompareMode;
}

export interface ValidationResult {
  correct: boolean;
  normalizedUser?: string | number;
}

// ─── Предмет (Subject) ───

export type SubjectId = 'math' | 'letters' | 'words';

export interface SubjectMode {
  id: string;
  name: string;
}

export interface Subject {
  id: SubjectId;
  name: string;
  modes: SubjectMode[];
  generateTask: (params: EduConfig) => Task | null;
  validateOptions?: (meta: TaskMeta) => ValidatorOptions;
}

// ─── Реестр игр ───

export type GameGenre = 'racing' | 'fighter' | 'shooter' | 'flight' | 'puzzle' | 'card' | 'strategy' | 'arcade';
export type GameReadinessStatus = 'pilot_ready' | 'experimental';

export interface GameInfo {
  id: string;
  name: string;
  icon: string;
  genre: GameGenre;
  subjects: SubjectId[];
  description: string;
  route: string;
  status: GameReadinessStatus;
  cover?: string;
}

// ─── Прогресс ───

export interface GameProgress {
  highScore: number;
  levelsCompleted: number;
  totalPlayed: number;
  customData?: Record<string, unknown>;
}

export interface SubjectStats {
  totalCorrect: number;
  totalWrong: number;
  byMode: Record<string, { correct: number; wrong: number }>;
}

export interface PlayerProfile {
  name: string;
  level: number;
  xp: number;
  coins: number;
  totalGames: number;
  totalCorrect: number;
  bestCombo: number;
}

export interface PlayerData {
  profile: PlayerProfile;
  games: Record<string, GameProgress>;
  subjects: Record<string, SubjectStats>;
  achievements: string[];
  version: number;
}
