import { create } from 'zustand';

import { ALL, IMAGE_SEARCH } from '@/constants';

export type ViewMode = 'grid' | 'list';

interface ProductStore {
    viewMode: ViewMode;
    dataBy: typeof IMAGE_SEARCH | typeof ALL;
    isLoading: boolean;
    initialized: boolean;
    error: string | null;
    setViewMode: (mode: ViewMode) => void;
    setDataBy: (mode: typeof IMAGE_SEARCH | typeof ALL) => void;
    setIsLoading: (loading: boolean) => void;
    setInitialized: (init: boolean) => void;
    setError: (error: string | null) => void;
}

export const useProductStore = create<ProductStore>((set) => ({
    viewMode: 'grid',
    dataBy: ALL,
    isLoading: false,
    initialized: false,
    error: null,
    setViewMode: (mode) => set({ viewMode: mode }),
    setDataBy: (mode) => set({ dataBy: mode }),
    setIsLoading: (loading) => set({ isLoading: loading }),
    setInitialized: (init) => set({ initialized: init }),
    setError: (error) => set({ error }),
}));
