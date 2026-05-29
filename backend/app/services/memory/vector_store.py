import chromadb
from chromadb.config import Settings
import uuid

class MemoryStore:
    def __init__(self):
        # We will store the vector database in a local directory named 'chroma_db'
        self.client = chromadb.PersistentClient(path="./chroma_db")
        self.collection = self.client.get_or_create_collection(name="user_memory")

    def add_memory(self, text: str, metadata: dict = None):
        if metadata is None:
            metadata = {}
        
        doc_id = str(uuid.uuid4())
        self.collection.add(
            documents=[text],
            metadatas=[metadata],
            ids=[doc_id]
        )
        return doc_id

    def search_memory(self, query: str, n_results: int = 5):
        results = self.collection.query(
            query_texts=[query],
            n_results=n_results
        )
        # return a list of dictionaries with text and metadata
        documents = results.get("documents", [[]])[0]
        metadatas = results.get("metadatas", [[]])[0]
        
        return [{"text": d, "metadata": m} for d, m in zip(documents, metadatas)]
