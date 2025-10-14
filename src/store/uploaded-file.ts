import { create } from 'zustand';

interface FileStore {
    file: File | null;
    minSimilarityScore: number;
    setFile: (file: File | null) => void;
    setMinSimilarityScore: (score: number) => void;
}

export const useFileStore = create<FileStore>((set) => ({
    file: null,
    minSimilarityScore: 75,
    setFile: (file) => set({ file }),
    setMinSimilarityScore: (score) => set({ minSimilarityScore: score }),
}));
