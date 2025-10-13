import { z } from 'zod';
import { Hono } from 'hono';
import { zValidator } from '@hono/zod-validator';

import {
    fetchAllProducts,
    fetchProductById,
    fetchProductsByCosineSimilarity,
    fetchProductsByIds,
} from '@/modules/products/api/handlers/read';

const app = new Hono()
    .get('/all', async (c) => {
        const response = await fetchAllProducts();
        if (!response.ok) {
            return c.json(response.error, 500);
        }
        return c.json(response.products, 200);
    })
    .get(
        '/:id',
        zValidator(
            'param',
            z.object({
                id: z.string().min(1),
            }),
        ),
        async (c) => {
            const { id } = c.req.valid('param');
            const response = await fetchProductById(id);

            if (!response.ok) {
                return c.json(response.error, 500);
            }

            return c.json(response.product, 200);
        },
    )
    .post(
        '/by-ids',
        zValidator(
            'json',
            z.object({
                ids: z.array(z.string().min(1)).min(1),
            }),
        ),
        async (c) => {
            const { ids } = c.req.valid('json');
            const response = await fetchProductsByIds(ids);

            if (!response.ok) {
                return c.json(response.error, 500);
            }

            return c.json(response.products, 200);
        },
    )
    .post(
        '/by-image',
        zValidator(
            'form',
            z.object({
                photo: z.instanceof(File),
                min_similarity_score: z.coerce.number().min(0).max(1).optional(),
            }),
        ),
        async (c) => {
            const { photo, min_similarity_score } = c.req.valid('form');

            const response = await fetchProductsByCosineSimilarity(photo, min_similarity_score ?? 0.8);

            if (!response.ok) {
                return c.json(response.error, 500);
            }

            return c.json(response.products, 200);
        },
    );

export default app;
