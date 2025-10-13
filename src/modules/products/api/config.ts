'products';
'hono-codegen';
'react-query-codegen';

import { fetchAllProducts, fetchProductById, fetchProductsByIds } from '@/modules/products/api/handlers/read';
import { defineRoute } from '@/utils';
import { z } from 'zod';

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
];

export default collectionRouteConfigs;
