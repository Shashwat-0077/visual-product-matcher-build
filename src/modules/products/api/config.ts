'products';
'hono-codegen';
'react-query-codegen';

import { z } from 'zod';

import {
    fetchAllProducts,
    fetchProductById,
    fetchProductsByCosineSimilarity,
    fetchProductsByIds,
} from '@/modules/products/api/handlers/read';
import { defineRoute } from '@/utils';

const collectionRouteConfigs = [
    defineRoute({
        path: '/all',
        method: 'GET',
        middlewares: [],
        validators: {},
        handler: async (c) => {
            const response = await fetchAllProducts();
            if (!response.ok) {
                return c.json(response.error, 500);
            }
            return c.json(response.products, 200);
        },
        includeOnError: () => {},
        includeOnSuccess: () => {},
    }),

    defineRoute({
        path: '/:id',
        method: 'GET',
        queryHookName: 'useGetProductById',
        middlewares: [],
        validators: {
            params: z.object({
                id: z.string().min(1),
            }),
        },
        handler: async (c) => {
            const { id } = c.req.valid('param');
            const response = await fetchProductById(id);

            if (!response.ok) {
                return c.json(response.error, 500);
            }

            return c.json(response.product, 200);
        },
        includeOnError: () => {},
        includeOnSuccess: () => {},
    }),

    defineRoute({
        path: '/by-ids',
        method: 'POST',
        middlewares: [],
        queryHookName: 'useProductsByIds',
        validators: {
            json: z.object({
                ids: z.array(z.string().min(1)).min(1),
            }),
        },
        handler: async (c) => {
            const { ids } = c.req.valid('json');
            const response = await fetchProductsByIds(ids);

            if (!response.ok) {
                return c.json(response.error, 500);
            }

            return c.json(response.products, 200);
        },
        includeOnError: () => {},
        includeOnSuccess: () => {},
    }),

    defineRoute({
        path: '/by-image',
        method: 'POST',
        middlewares: [],
        queryHookName: 'useProductsByImage',
        validators: {
            form: z.object({
                photo: z.instanceof(File),
                min_similarity_score: z.coerce.number().min(0).max(1).optional(),
            }),
        },
        handler: async (c) => {
            const { photo, min_similarity_score } = c.req.valid('form');

            const response = await fetchProductsByCosineSimilarity(photo, min_similarity_score ?? 0.8);

            if (!response.ok) {
                return c.json(response.error, 500);
            }

            return c.json(response.products, 200);
        },
        includeOnError: () => {},
        includeOnSuccess: () => {},
    }),
];

export default collectionRouteConfigs;
