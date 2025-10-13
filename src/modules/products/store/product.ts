import { create } from 'zustand';

import { client } from '@/lib/rpc';
import { Product } from '@/types';

interface ProductStore {
    products: Product[];
    isLoading: boolean;
    error: Error | null;
    initialized?: boolean;

    fetchAllProducts: () => Promise<void>;
    fetchProductById: (id: string) => Promise<void>;
    fetchProductsByIds: (ids: string[]) => Promise<void>;
    fetchProductsByImage: (photo: File, minSimilarityScore: number) => Promise<void>;
}

export const useProductStore = create<ProductStore>((set) => ({
    products: [],
    isLoading: false,
    error: null,
    initialized: false,

    fetchAllProducts: async () => {
        set({ isLoading: true, error: null });
        try {
            const response = await client.api.v1['products']['all'].$get();
            if (!response.ok) {
                set({ error: new Error('Failed to fetch products'), isLoading: false, initialized: true });
                return;
            }
            const data = await response.json();
            set({ products: data, isLoading: false, initialized: true });
        } catch (err) {
            set({
                error: err instanceof Error ? err : new Error('Unknown error'),
                isLoading: false,
                initialized: true,
            });
        }
    },

    fetchProductById: async (id) => {
        set({ isLoading: true, error: null });
        try {
            const response = await client.api.v1['products'][':id'].$get({
                param: { id },
            });
            if (!response.ok) {
                set({ error: new Error('Failed to fetch product'), isLoading: false });
                return;
            }
            const data = await response.json();
            set({ products: [data], isLoading: false });
        } catch (err) {
            set({ error: err instanceof Error ? err : new Error('Unknown error'), isLoading: false });
        }
    },

    fetchProductsByIds: async (ids) => {
        set({ isLoading: true, error: null });
        try {
            const response = await client.api.v1['products']['by-ids'].$post({
                json: { ids },
            });
            if (!response.ok) {
                set({ error: new Error('Failed to fetch products'), isLoading: false });
                return;
            }
            const data = await response.json();
            set({ products: data, isLoading: false });
        } catch (err) {
            set({ error: err instanceof Error ? err : new Error('Unknown error'), isLoading: false });
        }
    },

    fetchProductsByImage: async (photo, minSimilarityScore) => {
        set({ isLoading: true, error: null });
        try {
            const formData = new FormData();
            formData.append('photo', photo);
            formData.append('min_similarity_score', minSimilarityScore.toString());

            const response = await client.api.v1['products']['by-image'].$post({
                form: {
                    photo: photo,
                    min_similarity_score: minSimilarityScore.toString(),
                },
            });

            if (!response.ok) {
                set({ error: new Error('Failed to fetch products by image'), isLoading: false });
                return;
            }
            const data = await response.json();
            set({ products: data, isLoading: false });
        } catch (err) {
            set({ error: err instanceof Error ? err : new Error('Unknown error'), isLoading: false });
        }
    },
}));
