import { useState, useCallback, useEffect } from 'react';
import { FamilyProgress, ChildProfile, DayCurriculum } from './types';
import { storage } from './storage';

export function useFamilySystem() {
    const [progress, setProgress] = useState<FamilyProgress>(storage.load());
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentDayCurriculum, setCurrentDayCurriculum] = useState<DayCurriculum | null>(null);

    // Load progress on mount
    useEffect(() => {
        setProgress(storage.load());
    }, []);

    const saveProfile = useCallback((profile: ChildProfile) => {
        storage.saveProfile(profile);
        setProgress(prev => ({ ...prev, profile }));
    }, []);

    const unlockObject = useCallback((objectId: string) => {
        storage.unlockObject(objectId);
        setProgress(storage.load());
    }, []);

    const completeDay = useCallback((day: number) => {
        const nextDay = day + 1;
        storage.updateDay(nextDay);
        setProgress(prev => ({ ...prev, currentDay: nextDay }));
    }, []);

    const resetAllProgress = useCallback(() => {
        const fresh: FamilyProgress = {
            profile: null,
            currentDay: 1,
            world: { unlockedObjects: [] },
            history: [],
        };
        storage.save(fresh);
        setProgress(fresh);
    }, []);

    return {
        progress,
        saveProfile,
        unlockObject,
        completeDay,
        resetAllProgress,
        isPlaying,
        setIsPlaying,
    };
}
