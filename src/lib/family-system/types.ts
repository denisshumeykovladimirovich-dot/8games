export type FamilyRole = 'child' | 'parent';

export type MissionType =
  | 'find_color'
  | 'find_shape'
  | 'combination'
  | 'logic_odd_one'
  | 'size_comparison'
  | 'memory_change'
  | 'collaborative_build';

export interface MissionStep {
  type: 'find' | 'voice' | 'turn' | 'build';
  instruction: string;
  targetType?: string;
  targetColor?: string;
  count?: number;
  targetLabel?: string;
  missionType?: MissionType;
  config?: Record<string, unknown>;
}

export interface DayCurriculum {
  day: number;
  title: string;
  goal: string;
  steps: MissionStep[];
  rewardObjectId: string; // ID of the object to unlock in the park
}

export interface ChildProfile {
  name: string;
  age: number;
  avatarId: number;
}

export interface DailyStats {
  date: string;
  correctCount: number;
  wrongCount: number;
  activeSpeech: boolean; // Did they use "Explain to me"
  learnedColors: string[];
  learnedShapes: string[];
}

export interface WorldState {
  unlockedObjects: string[];
}

export interface FamilyProgress {
  profile: ChildProfile | null;
  currentDay: number;
  world: WorldState;
  history: DailyStats[];
}
