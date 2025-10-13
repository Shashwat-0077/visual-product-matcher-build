import { z } from 'zod';
import 'dotenv/config';

// Define server-only environment variables
const serverEnvSchema = z.object({
    PINECONE_API_KEY: z.string(),
    PINECONE_INDEX_NAME: z.string(),
    TURSO_DEV_CONNECTION_URL: z.string(), // For local development, can be any string
    TURSO_CONNECTION_URL: z.string(),
    TURSO_AUTH_TOKEN: z.string().optional(),
});

// Parse and validate server environment variables
const parsedServerEnv = serverEnvSchema.safeParse(process.env);
// Handle validation errors with detailed messages
if (!parsedServerEnv.success) {
    const formattedErrors = parsedServerEnv.error.issues
        .map((err) => `${err.path.join('.')}: ${err.message}`)
        .join('\n\t');

    // eslint-disable-next-line no-console
    console.error(`Server environment variables validation failed: \n\t${formattedErrors}`);

    throw new Error(`Invalid server environment variables: \n\t${formattedErrors}`);
}

// Export validated server environment variables
export const env = parsedServerEnv.data;
