import { FamilyProgress } from './types';

const STORAGE_KEY = 'family-system-progress';

const INITIAL_PROGRESS: FamilyProgress = {
    profile: null,
    currentDay: 1,
    world: {
        unlockedObjects: [],
    },
    history: [],
};

export const storage = {
    save: (progress: FamilyProgress) => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    },

    load: (): FamilyProgress => {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return INITIAL_PROGRESS;
        try {
            return JSON.parse(raw);
        } catch (e) {
            console.error('Failed to parse family progress', e);
            return INITIAL_PROGRESS;
        }
    },

    updateDay: (day: number) => {
        const progress = storage.load();
        progress.currentDay = day;
        storage.save(progress);
    },

    unlockObject: (objectId: string) => {
        const progress = storage.load();
        if (!progress.world.unlockedObjects.includes(objectId)) {
            progress.world.unlockedObjects.push(objectId);
            storage.save(progress);
        }
    },

    saveProfile: (profile: FamilyProgress['profile']) => {
        const progress = storage.load();
        progress.profile = profile;
        storage.save(progress);
    }
};
