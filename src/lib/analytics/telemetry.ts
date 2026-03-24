import { GAME_REGISTRY } from "@/lib/edu-platform";

const STORAGE_KEY = "game_academy_telemetry_events";
const MAX_EVENTS = 500;
const TELEMETRY_EXPORT_FILE_PREFIX = "pilot-telemetry";

export type TelemetryEventName =
  | "game_open"
  | "game_complete"
  | "game_restart"
  | "session_start";

export interface TelemetryEvent {
  event: TelemetryEventName;
  game_id: string;
  timestamp: string;
}

export interface TelemetrySummary {
  activation_count: number;
  completion_count: number;
  restart_count: number;
  replay_rate: number;
  per_game: Record<string, {
    activation_count: number;
    completion_count: number;
    restart_count: number;
    replay_rate: number;
  }>;
}

export function inferGameIdFromPath(pathname: string): string | null {
  const match = GAME_REGISTRY.find((g) => g.route === pathname);
  return match?.id ?? null;
}

export function trackTelemetry(event: TelemetryEventName, gameId: string): void {
  if (!gameId) return;

  const payload: TelemetryEvent = {
    event,
    game_id: gameId,
    timestamp: new Date().toISOString(),
  };

  // Lightweight local logging for pilot mode instrumentation.
  console.info("[telemetry]", payload);

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed: TelemetryEvent[] = raw ? JSON.parse(raw) : [];
    const next = [...parsed, payload].slice(-MAX_EVENTS);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage failures in constrained environments.
  }
}

export function getTelemetryBuffer(): TelemetryEvent[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function buildTelemetrySummary(events: TelemetryEvent[]): TelemetrySummary {
  const valid = Array.isArray(events) ? events : [];
  const byGame: Record<string, { activation_count: number; completion_count: number; restart_count: number; replay_rate: number }> = {};

  let activation = 0;
  let completion = 0;
  let restart = 0;

  for (const item of valid) {
    if (!item || !item.game_id) continue;
    if (!byGame[item.game_id]) {
      byGame[item.game_id] = {
        activation_count: 0,
        completion_count: 0,
        restart_count: 0,
        replay_rate: 0,
      };
    }

    if (item.event === "session_start") {
      activation += 1;
      byGame[item.game_id].activation_count += 1;
    }
    if (item.event === "game_complete") {
      completion += 1;
      byGame[item.game_id].completion_count += 1;
    }
    if (item.event === "game_restart") {
      restart += 1;
      byGame[item.game_id].restart_count += 1;
    }
  }

  for (const gameId of Object.keys(byGame)) {
    const row = byGame[gameId];
    row.replay_rate = row.activation_count > 0
      ? Number((row.restart_count / row.activation_count).toFixed(3))
      : 0;
  }

  return {
    activation_count: activation,
    completion_count: completion,
    restart_count: restart,
    replay_rate: activation > 0 ? Number((restart / activation).toFixed(3)) : 0,
    per_game: byGame,
  };
}

export function exportPilotTelemetry(): void {
  if (typeof document === "undefined") return;

  const events = getTelemetryBuffer();
  const payload = {
    exported_at: new Date().toISOString(),
    storage_key: STORAGE_KEY,
    events,
  };

  const fileName = `${TELEMETRY_EXPORT_FILE_PREFIX}-${new Date().toISOString().slice(0, 10)}.json`;
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = fileName;
  anchor.click();
  URL.revokeObjectURL(url);
}

declare global {
  interface Window {
    exportPilotTelemetry?: () => void;
  }
}

if (typeof window !== "undefined") {
  window.exportPilotTelemetry = exportPilotTelemetry;
}
