import torch
from PIL import Image
import requests
from transformers import CLIPProcessor, CLIPModel

# Load the pre-trained CLIP model and processor from Hugging Face
MODEL_NAME = "openai/clip-vit-base-patch32"
model = CLIPModel.from_pretrained(MODEL_NAME)
processor = CLIPProcessor.from_pretrained(MODEL_NAME)


def generate_image_embedding(image_path):
    """
    Generates a CLIP embedding for a given image.

    Args:
        image_path (str): The file path or URL of the image.

    Returns:
        torch.Tensor: The embedding vector for the image.
    """
    try:
        # Check if the image_path is a URL or a local file
        if image_path.startswith("http://") or image_path.startswith("https://"):
            image = Image.open(requests.get(image_path, stream=True).raw)
        else:
            image = Image.open(image_path)
    except Exception as e:
        print(f"Error opening image file: {e}")
        return None

    # Preprocess the image and get the pixel values
    # The processor handles resizing, normalization, and converting to a tensor
    inputs = processor(images=image, return_tensors="pt")

    # Generate the image features (embeddings)
    # We use torch.no_grad() to disable gradient calculations for inference
    with torch.no_grad():
        image_features = model.get_image_features(**inputs)

    # Normalize the features (optional, but common practice)
    image_features = image_features / image_features.norm(p=2, dim=-1, keepdim=True)

    return image_features


if __name__ == "__main__":
    # Example 1: Using a local image file
    # Make sure you have an image file named 'cat.jpg' in the same directory
    # or provide the correct path to your image.
    try:
        local_image_path = "./public/cat.jpg"
        print(f"Generating embedding for local image: {local_image_path}")
        local_embedding = generate_image_embedding(local_image_path)
        if local_embedding is not None:
            print("Embedding Shape:", local_embedding.shape)
            print("Embedding (first 5 values):", local_embedding[0, :5])
            print("-" * 20)
    except FileNotFoundError:
        print(
            f"Error: Local image '{local_image_path}' not found. Skipping local example."
        )
        print("-" * 20)

    # Example 2: Using an image from a URL
    image_url = (
        "http://images.cocodataset.org/val2017/000000039769.jpg"  # An image of cats
    )
    print(f"Generating embedding for URL image: {image_url}")
    url_embedding = generate_image_embedding(image_url)
    if url_embedding is not None:
        print("Embedding Shape:", url_embedding.shape)
        print("Embedding (first 5 values):", url_embedding)
