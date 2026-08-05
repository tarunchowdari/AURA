# AURA — Ingestion Pipeline (v0.1)

This is the first working slice: fetch iFixit guides -> chunk by step -> embed -> retrieve.
Generation (LLM step) and repairability scoring come next.

## Setup

```bash
pip install -r requirements.txt
```

## 1. Run the chunker unit tests (no network needed)

```bash
python tests/test_chunker.py
```

Validates the chunking logic against a mocked guide response shaped like iFixit's
documented API schema. Confirms: empty steps are skipped, metadata propagates
correctly to every chunk, and chunk IDs are unique.

## 2. Ingest real guides (needs network access to ifixit.com)

```bash
python ingestion/ingest.py --devices "iPhone 13" "MacBook Air M2" "Dell XPS 15"
```

- Device names must match iFixit's URL slugs exactly (check the device's iFixit
  page URL, e.g. ifixit.com/Device/iPhone_13 -> use "iPhone 13").
- Raw guide JSON is cached in `data/raw_guides/` so re-running ingestion doesn't
  re-hit the API for guides you've already fetched.
- Output: `data/chunks.jsonl`, one step-chunk per line.

**Important — verify the schema against a real response first.** I wrote
`ifixit_client.py` and `chunker.py` against iFixit's *documented* API v2.0 schema,
but I couldn't test against a live response in my sandbox (no network access to
ifixit.com from here). Before ingesting your full device list:

```bash
python -c "
from ingestion.ifixit_client import IFixitClient
import json
c = IFixitClient()
guides = c.get_device_guides('iPhone 13')
print(json.dumps(guides[0], indent=2))
print('---')
print(json.dumps(c.get_guide(guides[0]['guideid']), indent=2))
"
```

Check that field names in the printed JSON (`steps`, `lines`, `text_raw`, `tools`,
`parts`, `difficulty`) match what `chunker.py` expects. If iFixit's actual response
uses different key names, that's a one-line fix in `chunker.py`'s `_extract_step_text`
/ `_extract_names` helpers — the logic itself doesn't change.

## 3. Build the vector store and test retrieval

```bash
python ingestion/embedding_store.py
```

Builds a persistent Chroma index at `data/chroma_db/` from `chunks.jsonl`, then
runs a sanity-check query. First run will download the `bge-small-en-v1.5` model
(~130MB) — fine on your setup.

## What's not done yet

- **Generation step**: taking retrieved chunks + query -> LLM call that produces
  the final steps/parts/tools response with citations. Next up.
- **Repairability score**: neither the iFixit-published-score lookup nor the
  fallback heuristic rubric is implemented yet.
- **Parts recommendation**: iFixit's API doesn't expose their parts store, so this
  is deliberately deferred (see scoping doc) — v0.1 only surfaces the part *names*
  mentioned in guide text, not live inventory/purchase links.
- **FastAPI endpoints**: not wired up yet, this is all still script-level.

## Design notes worth remembering

- Chunking is per-step, not per-guide — matches how users phrase queries and
  keeps citations precise (see `chunker.py` docstring).
- Retrieval is hybrid (dense + BM25 via Reciprocal Rank Fusion) specifically
  because dense embeddings alone blur similar device model names together
  (e.g. "iPhone 13" vs "iPhone 13 Pro") — BM25 catches the exact token match.
- Attribution: every chunk carries `guide_url` — always surface this in the final
  UI, both for iFixit's CC BY-NC-SA license terms and so users can double check
  the original guide for images/context the chatbot doesn't show.
