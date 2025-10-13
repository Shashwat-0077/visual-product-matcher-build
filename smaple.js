import tf from '@tensorflow/tfjs';
import * as mobilenet from '@tensorflow-models/mobilenet';
import fs from 'fs';

// We load the model once and reuse it to avoid reloading on every call.
let model;

/**
 * Takes an image path and returns its numerical embedding.
 * @param {string} imagePath - The file path to the image.
 * @returns {Promise<number[]|null>} A promise that resolves to the embedding array or null on error.
 */
async function getImageEmbedding(imagePath) {
    // 1. Load the MobileNet model if it hasn't been loaded yet.
    if (!model) {
        console.log('Loading MobileNet model...');
        model = await mobilenet.load();
        console.log('Model loaded.');
    }

    try {
        // 2. Read the image file from disk and decode it into a tensor.
        const imageBuffer = fs.readFileSync(imagePath);
        const imageTensor = tf.decodeImage(imageBuffer, 3);

        // 3. Get the embedding (feature vector) from the model.
        // The `infer` method with `embedding: true` gives us the feature vector directly.
        const embedding = model.infer(imageTensor, { embedding: true });

        // 4. Normalize the vector (good practice for similarity comparison).
        const normalizedEmbedding = embedding.div(embedding.norm());

        // 5. Convert the tensor to a standard JavaScript array.
        const embeddingArray = await normalizedEmbedding.array();

        // 6. Clean up memory by disposing of tensors.
        tf.dispose([imageTensor, embedding, normalizedEmbedding]);

        // The result is a batch of one, so we return the first (and only) item.
        return embeddingArray[0];
    } catch (error) {
        console.error(`Error processing image ${imagePath}:`, error);
        return null;
    }
}

// --- Example Usage ---
async function main() {
    // Replace 'path/to/your/image.jpg' with an actual image file path.
    const imageFile = './shoe.jpg';

    const embedding = await getImageEmbedding(imageFile);

    if (embedding) {
        console.log('\n✅ Successfully generated embedding.');
        console.log(`Embedding length: ${embedding.length}`); // Should be 1024 for MobileNet
        console.log('First 10 values of the embedding:');
        console.log(embedding.slice(0, 10));
    }
}

// Run the example.
main();
