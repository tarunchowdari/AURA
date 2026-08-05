"""
Builds a Chroma vector store from data/chunks.jsonl, and provides hybrid
(dense + BM25) retrieval over it.

Run locally (needs sentence-transformers + chromadb + rank_bm25):
    pip install sentence-transformers chromadb rank_bm25

Why hybrid retrieval:
    Dense embeddings are great at matching *meaning* ("battery won't hold charge"
    -> battery replacement steps) but blur device model numbers together
    ("iPhone 13" vs "iPhone 13 Pro" embed very close). BM25 catches those exact
    token matches. Reciprocal Rank Fusion combines both rankings so device names
    stay precise while symptom language still matches semantically.
"""

import json
import os

import chromadb
from chromadb.utils import embedding_functions
from rank_bm25 import BM25Okapi

DATA_DIR = os.path.join(os.path.dirname(__file__), "..", "data")
CHUNKS_PATH = os.path.join(DATA_DIR, "chunks.jsonl")
CHROMA_DIR = os.path.join(DATA_DIR, "chroma_db")

EMBEDDING_MODEL = "BAAI/bge-small-en-v1.5"  # small, runs fine on CPU or the 4060
COLLECTION_NAME = "aura_repair_chunks"


def load_chunks() -> list[dict]:
    chunks = []
    seen_ids = set()
    dupes = 0
    with open(CHUNKS_PATH, "r", encoding="utf-8") as f:
        for line in f:
            line = line.strip()
            if not line:
                continue
            chunk = json.loads(line)
            # Safety net: skip any duplicate chunk_id rather than letting Chroma crash
            # the whole build. Duplicates shouldn't occur now that chunk_id uses the
            # API's stepid, but this keeps ingestion resilient if the source data
            # ever repeats a stepid (e.g. a guide re-fetched under two device names).
            if chunk["chunk_id"] in seen_ids:
                dupes += 1
                continue
            seen_ids.add(chunk["chunk_id"])
            chunks.append(chunk)
    if dupes:
        print(f"[embedding_store] Skipped {dupes} duplicate chunk_id(s) while loading.")
    return chunks


def build_vector_store(chunks: list[dict]) -> chromadb.Collection:
    client = chromadb.PersistentClient(path=CHROMA_DIR)
    embed_fn = embedding_functions.SentenceTransformerEmbeddingFunction(model_name=EMBEDDING_MODEL)

    # Recreate collection each build so re-ingested data doesn't duplicate
    try:
        client.delete_collection(COLLECTION_NAME)
    except Exception:
        pass
    collection = client.create_collection(COLLECTION_NAME, embedding_function=embed_fn)

    ids = [c["chunk_id"] for c in chunks]
    documents = [c["text"] for c in chunks]
    metadatas = [
        {
            "device": c["device"],
            "category": c["category"],
            "difficulty": c["difficulty"],
            "guide_id": c["guide_id"],
            "guide_title": c["guide_title"],
            "guide_url": c["guide_url"],
            "step_order": c["step_order"],
            "step_title": c["step_title"],
            # Chroma metadata values must be scalar — join lists to strings
            "tools_required": ", ".join(c["tools_required"]),
            "parts_required": ", ".join(c["parts_required"]),
        }
        for c in chunks
    ]

    # Batch add (Chroma has a max batch size; chunk into groups of 500 to be safe)
    batch_size = 500
    for i in range(0, len(ids), batch_size):
        collection.add(
            ids=ids[i:i + batch_size],
            documents=documents[i:i + batch_size],
            metadatas=metadatas[i:i + batch_size],
        )

    return collection


class HybridRetriever:
    """
    Combines Chroma dense retrieval with BM25 keyword retrieval via
    Reciprocal Rank Fusion (RRF). Call .retrieve(query, device_filter=None, k=5).
    """

    def __init__(self, chunks: list[dict], collection: chromadb.Collection):
        self.chunks = chunks
        self.chunk_by_id = {c["chunk_id"]: c for c in chunks}
        self.collection = collection

        tokenized_corpus = [c["text"].lower().split() for c in chunks]
        self.bm25 = BM25Okapi(tokenized_corpus)
        self.bm25_ids = [c["chunk_id"] for c in chunks]

    def _dense_ranked_ids(self, query: str, device_filter: str | None, top_n: int) -> list[str]:
        where = {"device": device_filter} if device_filter else None
        results = self.collection.query(query_texts=[query], n_results=top_n, where=where)
        return results["ids"][0]

    def _bm25_ranked_ids(self, query: str, device_filter: str | None, top_n: int) -> list[str]:
        scores = self.bm25.get_scores(query.lower().split())
        ranked = sorted(zip(self.bm25_ids, scores), key=lambda x: x[1], reverse=True)
        if device_filter:
            ranked = [(cid, s) for cid, s in ranked if self.chunk_by_id[cid]["device"] == device_filter]
        return [cid for cid, _ in ranked[:top_n]]

    def retrieve(self, query: str, device_filter: str | None = None, k: int = 5, rrf_k: int = 60) -> list[dict]:
        """
        Reciprocal Rank Fusion: score = sum(1 / (rrf_k + rank)) across both rankings.
        rrf_k=60 is the standard default from the original RRF paper — dampens the
        impact of any single ranking's noisy top result.
        """
        candidate_pool = max(k * 4, 20)  # over-fetch from each method before fusing
        dense_ids = self._dense_ranked_ids(query, device_filter, candidate_pool)
        bm25_ids = self._bm25_ranked_ids(query, device_filter, candidate_pool)

        scores: dict[str, float] = {}
        for rank, cid in enumerate(dense_ids):
            scores[cid] = scores.get(cid, 0) + 1.0 / (rrf_k + rank)
        for rank, cid in enumerate(bm25_ids):
            scores[cid] = scores.get(cid, 0) + 1.0 / (rrf_k + rank)

        top_ids = sorted(scores.keys(), key=lambda cid: scores[cid], reverse=True)[:k]
        return [self.chunk_by_id[cid] for cid in top_ids]


def build_and_get_retriever() -> HybridRetriever:
    chunks = load_chunks()
    collection = build_vector_store(chunks)
    return HybridRetriever(chunks, collection)


if __name__ == "__main__":
    retriever = build_and_get_retriever()
    print(f"Indexed {len(retriever.chunks)} chunks.")

    # quick sanity query
    test_query = "battery won't hold a charge"
    results = retriever.retrieve(test_query, k=3)
    print(f"\nTop results for: '{test_query}'")
    for r in results:
        print(f"  [{r['device']}] {r['guide_title']} — {r['step_title']}")