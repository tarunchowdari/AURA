"""
Orchestrates: device list -> iFixit API -> chunk -> local JSONL cache.

Run this locally (not in this sandbox — it has no network access to ifixit.com).

Usage:
    python ingest.py --devices "iPhone 13" "MacBook Air M2" "Dell XPS 15"

Output:
    data/chunks.jsonl  — one JSON chunk per line, ready for embedding_store.py
    data/raw_guides/   — cached raw guide JSON, so re-runs don't re-hit the API
"""

import argparse
import json
import os
import sys

sys.path.insert(0, os.path.dirname(__file__))
from ifixit_client import IFixitClient
from chunker import chunk_guide

DATA_DIR = os.path.join(os.path.dirname(__file__), "..", "data")
RAW_DIR = os.path.join(DATA_DIR, "raw_guides")
CHUNKS_PATH = os.path.join(DATA_DIR, "chunks.jsonl")


def fetch_and_cache_guide(client: IFixitClient, guide_id: int) -> dict:
    """Cache raw guide JSON locally so re-running ingestion doesn't re-hit the API."""
    os.makedirs(RAW_DIR, exist_ok=True)
    cache_path = os.path.join(RAW_DIR, f"{guide_id}.json")
    if os.path.exists(cache_path):
        with open(cache_path, "r", encoding="utf-8") as f:
            return json.load(f)

    guide = client.get_guide(guide_id)
    with open(cache_path, "w", encoding="utf-8") as f:
        json.dump(guide, f, indent=2)
    return guide


def ingest_devices(devices: list[str], max_guides_per_device: int = 15) -> int:
    client = IFixitClient()
    os.makedirs(DATA_DIR, exist_ok=True)

    total_chunks = 0
    with open(CHUNKS_PATH, "w", encoding="utf-8") as out_f:
        for device in devices:
            print(f"[ingest] Fetching guide list for: {device}")
            try:
                guide_stubs = client.get_device_guides(device)
            except Exception as e:
                print(f"[ingest] FAILED to fetch guides for {device}: {e}")
                continue

            if not guide_stubs:
                print(f"[ingest] WARNING: no guides found for '{device}' — check exact device name against ifixit.com URL slug")
                continue

            for stub in guide_stubs[:max_guides_per_device]:
                guide_id = stub.get("guideid")
                if not guide_id:
                    continue
                try:
                    guide = fetch_and_cache_guide(client, guide_id)
                except Exception as e:
                    print(f"[ingest] FAILED to fetch guide {guide_id}: {e}")
                    continue

                chunks = chunk_guide(guide)
                for chunk in chunks:
                    out_f.write(json.dumps(chunk.to_dict()) + "\n")
                total_chunks += len(chunks)
                print(f"[ingest]   guide {guide_id} ({stub.get('title', '?')}) -> {len(chunks)} chunks")

    print(f"[ingest] Done. Total chunks written: {total_chunks} -> {CHUNKS_PATH}")
    return total_chunks


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--devices", nargs="+", required=True,
                         help="Device names exactly as they appear in iFixit URLs, e.g. 'iPhone 13' 'MacBook Air M2'")
    parser.add_argument("--max-guides-per-device", type=int, default=15)
    args = parser.parse_args()
    ingest_devices(args.devices, args.max_guides_per_device)
