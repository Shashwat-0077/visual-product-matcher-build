import { db } from '@/db';
import { Products } from '@/db/schema';
import { ProductSchema } from '@/modules/products/schema/types';
import { eq, inArray } from 'drizzle-orm';
import z from 'zod';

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
        // Use prepared statement for better security and performance
        const products = await db.select().from(Products).all();

        if (!products) {
            return {
                ok: false,
                error: 'Collection not found',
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
        // Use prepared statement for better security and performance
        const product = await db.select().from(Products).where(eq(Products.pid, pid.trim())).get();

        if (!product) {
            return {
                ok: false,
                error: 'Collection not found',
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
