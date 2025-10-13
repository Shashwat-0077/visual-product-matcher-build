import { z } from 'zod';
import { createInsertSchema, createSelectSchema, createUpdateSchema } from 'drizzle-zod';

import { Products } from '@/db/schema';

// Create base schemas from the Drizzle table
const baseInsertSchema = createInsertSchema(Products);
const baseSelectSchema = createSelectSchema(Products);
const baseUpdateSchema = createUpdateSchema(Products);

export const ProductSchema = {
    Insert: baseInsertSchema.omit({
        pid: true,
    }),
    Select: baseSelectSchema,
    Update: baseUpdateSchema.omit({
        pid: true,
    }),
};

// Types for the schemas
export type ProductInsert = z.infer<typeof ProductSchema.Insert>;
export type ProductSelect = z.infer<typeof ProductSchema.Select>;
export type ProductUpdate = z.infer<typeof ProductSchema.Update>;
