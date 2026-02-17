import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { MoodOption } from '@/lib/constants/moods';

interface MoodState {
    currentMood: MoodOption | null;
    setMood: (mood: MoodOption) => void;
    clearMood: () => void;
}

export const useMoodStore = create<MoodState>()(
    persist(
        (set) => ({
            currentMood: null,
            setMood: (mood) => set({ currentMood: mood }),
            clearMood: () => set({ currentMood: null }),
        }),
        {
            name: 'journal-mood-storage',
        }
    )
);
