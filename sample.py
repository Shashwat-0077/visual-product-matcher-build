from PIL import Image
import torch
from transformers import ViTImageProcessor, ViTModel

# Load the pre-trained model and its image processor from Hugging Face
# "google/vit-base-patch16-224-in21k" is the official identifier for Google's base ViT model.
PROCESSOR = ViTImageProcessor.from_pretrained("google/vit-base-patch16-224-in21k")
MODEL = ViTModel.from_pretrained("google/vit-base-patch16-224-in21k")

def get_image_embedding(image_path):
    """
    Takes an image path and returns its numerical embedding using Google's ViT.
    """
    try:
        # 1. Load the image using Pillow
        image = Image.open(image_path).convert("RGB")

        # 2. Preprocess the image
        # The processor resizes, normalizes, and converts the image to a PyTorch tensor.
        inputs = PROCESSOR(images=image, return_tensors="pt")

        # 3. Get the model's output
        # `torch.no_grad()` is used for inference as we don't need to calculate gradients.
        with torch.no_grad():
            outputs = MODEL(**inputs)

        # 4. Get the embedding
        # The `pooler_output` is the embedding of the entire image,
        # represented by the special [CLS] token's features.
        embedding = outputs.pooler_output.squeeze().numpy()
        
        return embedding

    except Exception as e:
        print(f"Error processing image {image_path}: {e}")
        return None

# --- Example Usage ---
# Replace 'path/to/your/image.jpg' with an actual image file path
image_file = './shoe.jpg' 
embedding = get_image_embedding(image_file)

if embedding is not None:
    print("✅ Successfully generated embedding with Google ViT.")
    print(f"Embedding shape: {embedding.shape}") # Should be (768,) for the base model
    print("First 10 values of the embedding:")
    print(embedding[:10])