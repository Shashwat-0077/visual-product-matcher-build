import { Client } from '@gradio/client';
import fetch from 'node-fetch';

let client: any;

/** Initialize Gradio client once (lazy) */
async function getClient() {
    if (!client) {
        client = await Client.connect('shashwat0077/view-matcher-api');
    }
    return client;
}

/**
 * Get image embedding from a public URL
 */
export async function getImageEmbeddingFromUrl(imageUrl: string) {
    const client = await getClient();

    // Fetch image as blob
    const response = await fetch(imageUrl);
    const arrayBuffer = await response.arrayBuffer();
    const blob = new Blob([arrayBuffer]);

    // Call Gradio API
    const result = await client.predict('/predict', {
        input_image: blob,
    });

    // Return embedding array
    return result.data;
}

/**
 * Get image embedding from a File (e.g. user upload)
 */
export async function getImageEmbeddingFromFile(file: File | Blob) {
    const client = await getClient();

    // Call Gradio API
    const result = await client.predict('/predict', {
        input_image: file,
    });

    return result.data;
}
