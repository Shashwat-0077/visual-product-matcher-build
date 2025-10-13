import z from 'zod';
import { eq, inArray } from 'drizzle-orm';

import { db } from '@/db';
import { Products } from '@/db/schema';
import { ProductSchema } from '@/modules/products/schema/types';
import { getImageEmbeddingFromFile } from '@/lib/embeddings';
import { pineconeIndex } from '@/lib/pinecone';

export async function fetchAllProducts(): Promise<
    | {
          ok: true;
          products: z.infer<typeof ProductSchema.Select>[];
      }
    | {
          ok: false;
          error: string;
          details?: unknown;
      }
> {
    try {
        const products = await db.select().from(Products).all();

        if (!products || products.length === 0) {
            return {
                ok: false,
                error: 'No products found',
            };
        }

        return {
            ok: true,
            products,
        };
    } catch (error) {
        return {
            ok: false,
            error: error instanceof Error ? error.message : 'Unknown error occurred',
            details: error,
        };
    }
}

export async function fetchProductById(pid: string): Promise<
    | {
          ok: true;
          product: z.infer<typeof ProductSchema.Select>;
      }
    | {
          ok: false;
          error: string;
          details?: unknown;
      }
> {
    try {
        const product = await db.select().from(Products).where(eq(Products.pid, pid.trim())).get();

        if (!product) {
            return {
                ok: false,
                error: 'Product not found',
            };
        }

        return {
            ok: true,
            product,
        };
    } catch (error) {
        return {
            ok: false,
            error: error instanceof Error ? error.message : 'Unknown error occurred',
            details: error,
        };
    }
}

export async function fetchProductsByIds(pids: string[]): Promise<
    | {
          ok: true;
          products: z.infer<typeof ProductSchema.Select>[];
      }
    | {
          ok: false;
          error: string;
          details?: unknown;
      }
> {
    try {
        if (!pids.length) {
            return {
                ok: false,
                error: 'No product IDs provided',
            };
        }

        const products = await db.select().from(Products).where(inArray(Products.pid, pids)).all();

        if (!products?.length) {
            return {
                ok: false,
                error: 'No products found for the given IDs',
            };
        }

        return {
            ok: true,
            products,
        };
    } catch (error) {
        return {
            ok: false,
            error: error instanceof Error ? error.message : 'Unknown error occurred',
            details: error,
        };
    }
}

export async function fetchProductsByCosineSimilarity(
    photo: File,
    min_similarity_score: number,
): Promise<
    | {
          ok: true;
          products: z.infer<typeof ProductSchema.Select>[];
      }
    | {
          ok: false;
          error: string;
          details?: unknown;
      }
> {
    try {
        // Get embedding from image file
        const embedding = await getImageEmbeddingFromFile(photo);

        if (!embedding || embedding.length === 0) {
            return {
                ok: false,
                error: 'Failed to generate image embedding',
            };
        }

        // Query Pinecone for similar vectors
        const results = await pineconeIndex.query({
            vector: embedding,
            topK: 100,
            includeMetadata: false,
            includeValues: false,
        });

        // Filter by similarity score threshold
        const matchingIds = results.matches
            .filter((match) => (match.score || 0) >= min_similarity_score)
            .map((match) => match.id);

        // Fetch products from database using matching IDs
        const products = await db.select().from(Products).where(inArray(Products.pid, matchingIds)).all();

        return {
            ok: true,
            products,
        };
    } catch (error) {
        return {
            ok: false,
            error: error instanceof Error ? error.message : 'Unknown error occurred',
            details: error,
        };
    }
}
