import gradio as gr
import torch
from PIL import Image
from transformers import CLIPProcessor, CLIPModel
import numpy as np

# --- 1. Load Model and Processor (No changes here) ---
try:
    MODEL_NAME = "openai/clip-vit-base-patch32"
    model = CLIPModel.from_pretrained(MODEL_NAME)
    processor = CLIPProcessor.from_pretrained(MODEL_NAME)
    print("CLIP model and processor loaded successfully.")
except Exception as e:
    print(f"Error loading model: {e}")
    model = None
    processor = None

# --- 2. Helper and Logic Functions ---


def cosine_similarity(vec_a, vec_b):
    """Calculates cosine similarity between two vectors."""
    # Ensure vectors are numpy arrays
    vec_a = np.array(vec_a)
    vec_b = np.array(vec_b)

    # Calculate dot product and norms
    dot_product = np.dot(vec_a, vec_b)
    norm_a = np.linalg.norm(vec_a)
    norm_b = np.linalg.norm(vec_b)

    # Compute similarity, handle division by zero
    if norm_a == 0 or norm_b == 0:
        return 0.0
    return dot_product / (norm_a * norm_b)


def _get_embedding_vector(input_image: Image.Image):
    """Internal function to get a raw embedding vector for an image."""
    if not model or not processor:
        raise gr.Error("Model is not available. Please check the server logs.")
    try:
        inputs = processor(images=input_image, return_tensors="pt")
        with torch.no_grad():
            image_features = model.get_image_features(**inputs)
        image_features /= image_features.norm(p=2, dim=-1, keepdim=True)
        return image_features.squeeze().tolist()
    except Exception as e:
        raise gr.Error(f"An error occurred during processing: {str(e)}")


# --- Function for the FIRST tab/endpoint ---
def generate_embedding(input_image: Image.Image):
    """Generates and returns a CLIP embedding in a JSON object."""
    embedding_list = _get_embedding_vector(input_image)
    return {"embedding": embedding_list}


# --- Function for the SECOND tab/endpoint ---
def compare_images(image1: Image.Image, image2: Image.Image):
    """Generates embeddings for two images and returns their cosine similarity."""
    if image1 is None or image2 is None:
        raise gr.Error("Please upload two images to compare.")

    embedding1 = _get_embedding_vector(image1)
    embedding2 = _get_embedding_vector(image2)

    similarity_score = cosine_similarity(embedding1, embedding2)

    return {
        "cosine_similarity": float(similarity_score),
        "similarity_percentage": f"{similarity_score * 100:.2f}%",
    }


# --- 3. Create the Gradio Interfaces ---

# Interface for the first tab
embedding_interface = gr.Interface(
    fn=generate_embedding,
    inputs=gr.Image(type="pil", label="Upload an Image"),
    outputs=gr.JSON(label="CLIP Embedding"),
    title="Generate Image Embedding",
    description="Upload an image to generate its 512-dimensional embedding.",
)

# Interface for the second tab
similarity_interface = gr.Interface(
    fn=compare_images,
    inputs=[
        gr.Image(type="pil", label="Image 1"),
        gr.Image(type="pil", label="Image 2"),
    ],
    outputs=gr.JSON(label="Similarity Score"),
    title="Compare Image Similarity",
    description="Upload two images to calculate their semantic similarity using cosine distance.",
)

# --- 4. Combine Interfaces into a Tabbed App and Launch ---
demo = gr.TabbedInterface(
    [embedding_interface, similarity_interface],
    ["Generate Embedding", "Compare Images"],
)

if __name__ == "__main__":
    demo.launch()
