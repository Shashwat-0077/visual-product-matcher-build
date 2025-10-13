import { defineConfig } from 'drizzle-kit';
import 'dotenv/config';

export default defineConfig({
    dialect: 'turso',
    schema: './src/db/schema.ts',
    out: './drizzle/migrations',
    dbCredentials: {
        url: process.env.TURSO_DEV_CONNECTION_URL!,
        // authToken: process.env.TURSO_AUTH_TOKEN!, // TODO : Uncomment this line if you are pushing it to production
    },
});
