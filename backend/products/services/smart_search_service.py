from sentence_transformers import SentenceTransformer
from sklearn.metrics.pairwise import cosine_similarity

class SmartSearchService:

    _model = None  #  shared cache

    def __init__(self):
        if SmartSearchService._model is None:
            SmartSearchService._model = SentenceTransformer("all-MiniLM-L6-v2")

        self.model = SmartSearchService._model

    def generate_embedding(self, text):
        return self.model.encode(text).tolist()

    def similarity(self, a, b):
        return cosine_similarity([a], [b])[0][0]