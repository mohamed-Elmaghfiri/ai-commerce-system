
import torch
import numpy as np
from PIL import Image
from sklearn.metrics.pairwise import cosine_similarity
from transformers import CLIPProcessor, CLIPModel
class ImageSearchEngine:
    _instance = None

    @classmethod
    def get_instance(cls):
        if cls._instance is None:
            cls._instance = cls()
        return cls._instance

    def __init__(self):
        print("Loading CLIP model...")
        self.model = CLIPModel.from_pretrained("openai/clip-vit-base-patch32")
        self.processor = CLIPProcessor.from_pretrained("openai/clip-vit-base-patch32")
        self.model.eval()
        print("CLIP model loaded!")

    def get_image_embedding(self, image: Image.Image):
        inputs = self.processor(images=image, return_tensors="pt")

        with torch.no_grad():
            outputs = self.model.get_image_features(**inputs)

        if hasattr(outputs, "pooler_output"):
            features = outputs.pooler_output
        else:
            features = outputs

        features = features / torch.norm(features, dim=-1, keepdim=True)

        return features.squeeze().cpu().numpy()

    def load_image_from_path(self, path):
        return Image.open(path).convert("RGB")

    def load_image_from_upload(self, file):
        return Image.open(file).convert("RGB")

    def find_similar_products(self, query_image, products_queryset, top_k=5):
        query_embedding = self.get_image_embedding(query_image)

        product_embeddings = []
        valid_products = []

        # for product in products_queryset:
        #     try:
        #         img = self.load_image_from_path(product.image.path)
        #         emb = self.get_image_embedding(img)

        #         product_embeddings.append(emb)
        #         valid_products.append(product)

        #     except Exception as e:
        #         print("Skip:", product.id, e)
        for product in products_queryset:
            try:
               if not product.image:
                continue

               if not hasattr(product.image, "path"):
                 continue

               img = self.load_image_from_path(product.image.path)
               emb = self.get_image_embedding(img)

               product_embeddings.append(emb)
               valid_products.append(product)

            except Exception as e:
                print("Skip product:", product.id, e)
                continue
        

        if not product_embeddings:
            return []

        product_matrix = np.stack(product_embeddings)
        similarities = cosine_similarity([query_embedding], product_matrix)[0]

        top_indices = similarities.argsort()[::-1][:top_k]

        return [
            {
                "product": valid_products[i],
                "score": float(similarities[i])
            }
            for i in top_indices
        ]

