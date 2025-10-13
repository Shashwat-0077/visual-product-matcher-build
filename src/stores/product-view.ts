import { create } from 'zustand';

export type ViewMode = 'grid' | 'list';

interface ViewStore {
    viewMode: ViewMode;
    setViewMode: (mode: ViewMode) => void;
}

export const useViewStore = create<ViewStore>((set) => ({
    viewMode: 'grid',
    setViewMode: (mode) => set({ viewMode: mode }),
}));
