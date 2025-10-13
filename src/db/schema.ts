import { sqliteTable, text } from 'drizzle-orm/sqlite-core';
import { v4 as uuid } from 'uuid';

export const PRODUCT_TABLE_NAME = 'products';
export const Products = sqliteTable(PRODUCT_TABLE_NAME, {
    chartId: text('chart_id')
        .primaryKey()
        .$defaultFn(() => uuid()),
    name: text('name').notNull(),
    price: text('price').notNull(),
    description: text('description').notNull(),
    imageUrl: text('image_url').notNull(),
    category: text('category'),
});
