export interface PilotGameDefinition {
  id: string;
  title: string;
  route: string;
  focus: string;
}

export interface PilotSessionRecord {
  id: string;
  createdAt: string;
  childAlias: string;
  gameId: string;
  durationMinutes: number;
  engagementLevel: 1 | 2 | 3 | 4 | 5;
  notes: string;
}

export interface PilotReportSummary {
  periodStart: string | null;
  periodEnd: string | null;
  totalSessions: number;
  totalMinutes: number;
  uniqueChildren: number;
  avgEngagement: number;
  sessionsByGame: Record<string, number>;
}

export interface PilotReportPayload {
  generatedAt: string;
  summary: PilotReportSummary;
  sessions: PilotSessionRecord[];
  eduPlatformProgress: unknown;
  familyProgress: unknown;
}

export const PILOT_SESSION_STORAGE_KEY = 'pilot-mode-session-log';
export const EDU_PROGRESS_STORAGE_KEY = 'edu-platform-player';
export const FAMILY_PROGRESS_STORAGE_KEY = 'family-system-progress';

export const PILOT_GAMES: PilotGameDefinition[] = [
  {
    id: 'math-tank',
    title: 'Math Tank',
    route: '/games/math-tank',
    focus: 'Fast arithmetic and focus under time pressure'
  },
  {
    id: 'airplane-alphabet',
    title: 'Airplane Alphabet',
    route: '/games/airplane-alphabet',
    focus: 'Letter/word recognition and typing'
  },
  {
    id: 'word-trainer',
    title: 'Word Trainer',
    route: '/games/word-trainer',
    focus: 'Vocabulary, reading, and response accuracy'
  },
  {
    id: 'fun-count',
    title: 'Fun Count',
    route: '/games/fun-count',
    focus: 'Early counting confidence through short repeatable rounds'
  },
  {
    id: 'more-less',
    title: 'More Less',
    route: '/games/more-less',
    focus: 'Comparative reasoning with clear visual quantity choices'
  },
  {
    id: 'english-animals',
    title: 'English Animals',
    route: '/games/english-animals',
    focus: 'Vocabulary recognition through playful matching'
  },
  {
    id: 'word-builder',
    title: 'Word Builder',
    route: '/games/word-builder',
    focus: 'Letter sequencing and spelling pattern reinforcement'
  },
  {
    id: 'animal-voices',
    title: 'Animal Voices',
    route: '/games/animal-voices',
    focus: 'Listening-based recognition and recall practice'
  }
];

function safeParse(raw: string | null): unknown {
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function loadPilotSessions(): PilotSessionRecord[] {
  if (typeof window === 'undefined') return [];
  const data = safeParse(window.localStorage.getItem(PILOT_SESSION_STORAGE_KEY));
  if (!Array.isArray(data)) return [];
  return data as PilotSessionRecord[];
}

export function savePilotSessions(records: PilotSessionRecord[]): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(PILOT_SESSION_STORAGE_KEY, JSON.stringify(records));
}

export function appendPilotSession(record: Omit<PilotSessionRecord, 'id' | 'createdAt'>): PilotSessionRecord {
  const normalized: PilotSessionRecord = {
    ...record,
    id: `pilot-session-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    createdAt: new Date().toISOString()
  };
  const existing = loadPilotSessions();
  const updated = [...existing, normalized];
  savePilotSessions(updated);
  return normalized;
}

export function clearPilotSessions(): void {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(PILOT_SESSION_STORAGE_KEY);
}

export function loadEduPlatformProgress(): unknown {
  if (typeof window === 'undefined') return null;
  return safeParse(window.localStorage.getItem(EDU_PROGRESS_STORAGE_KEY));
}

export function loadFamilyProgress(): unknown {
  if (typeof window === 'undefined') return null;
  return safeParse(window.localStorage.getItem(FAMILY_PROGRESS_STORAGE_KEY));
}

export function buildPilotReportPayload(sessions: PilotSessionRecord[]): PilotReportPayload {
  const sorted = [...sessions].sort((a, b) => a.createdAt.localeCompare(b.createdAt));
  const totalSessions = sorted.length;
  const totalMinutes = sorted.reduce((sum, item) => sum + (Number.isFinite(item.durationMinutes) ? item.durationMinutes : 0), 0);
  const avgEngagement = totalSessions === 0
    ? 0
    : Number((sorted.reduce((sum, item) => sum + item.engagementLevel, 0) / totalSessions).toFixed(2));
  const uniqueChildren = new Set(sorted.map(item => item.childAlias.trim().toLowerCase()).filter(Boolean)).size;

  const sessionsByGame: Record<string, number> = {};
  for (const session of sorted) {
    sessionsByGame[session.gameId] = (sessionsByGame[session.gameId] || 0) + 1;
  }

  return {
    generatedAt: new Date().toISOString(),
    summary: {
      periodStart: sorted[0]?.createdAt || null,
      periodEnd: sorted[sorted.length - 1]?.createdAt || null,
      totalSessions,
      totalMinutes,
      uniqueChildren,
      avgEngagement,
      sessionsByGame
    },
    sessions: sorted,
    eduPlatformProgress: loadEduPlatformProgress(),
    familyProgress: loadFamilyProgress()
  };
}

function csvEscape(value: unknown): string {
  const text = String(value ?? '');
  if (text.includes(',') || text.includes('"') || text.includes('\n')) {
    return `"${text.replace(/"/g, '""')}"`;
  }
  return text;
}

export function buildPilotSessionsCsv(sessions: PilotSessionRecord[]): string {
  const headers = ['createdAt', 'childAlias', 'gameId', 'durationMinutes', 'engagementLevel', 'notes'];
  const rows = sessions.map((record) => ([
    record.createdAt,
    record.childAlias,
    record.gameId,
    record.durationMinutes,
    record.engagementLevel,
    record.notes
  ]));

  return [headers.join(','), ...rows.map((row) => row.map(csvEscape).join(','))].join('\n');
}
