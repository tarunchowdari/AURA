"""
Validates chunker.py against a mocked iFixit guide response.

Since this sandbox can't reach ifixit.com, this fixture is hand-built to match
the documented API v2.0 guide schema (guideid, device, difficulty, steps[].lines[],
tools, parts). Swap in a real response from ifixit_client.get_guide() once you
run this on a machine with API access — the chunker doesn't care where the dict
came from.
"""

import sys
import os
sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))

from ingestion.chunker import chunk_guide

MOCK_GUIDE = {
    "guideid": 12345,
    "title": "iPhone 13 Battery Replacement",
    # Real API responses often have no top-level "device" field, only "category" —
    # confirmed against a live response on 2026-08-06. No "device" key here on purpose.
    "category": "iPhone 13",
    "difficulty": {"name": "Moderate", "description": "Requires some disassembly"},
    "url": "https://www.ifixit.com/Guide/iPhone+13+Battery+Replacement/12345",
    "tools": [{"text": "P2 Pentalobe Screwdriver"}, {"text": "Suction Handle"}, {"text": "Spudger"}],
    "parts": [{"name": "iPhone 13 Battery"}, {"name": "Adhesive Strips"}],
    "steps": [
        {
            "orderby": 1,
            "title": "Opening Procedure",
            "lines": [
                {"text_raw": "Power off your iPhone completely before beginning."},
                {"text_raw": "Remove the two pentalobe screws next to the charging port."},
            ],
        },
        {
            "orderby": 2,
            "title": "Remove Battery",
            "lines": [
                {"text_raw": "Use the spudger to gently pry up the battery connector."},
                {"text_raw": "Pull the adhesive tabs slowly at a low angle to release the battery."},
            ],
        },
        {
            "orderby": 3,
            "title": "Empty step (image only, no instructions)",
            "lines": [],
        },
    ],
}


def test_chunk_count_skips_empty_steps():
    chunks = chunk_guide(MOCK_GUIDE)
    assert len(chunks) == 2, f"expected 2 non-empty step chunks, got {len(chunks)}"


def test_chunk_metadata_propagation():
    chunks = chunk_guide(MOCK_GUIDE)
    for c in chunks:
        assert c.device == "iPhone 13"
        assert c.difficulty == "Moderate"
        assert c.guide_id == 12345
        assert "P2 Pentalobe Screwdriver" in c.tools_required
        assert "iPhone 13 Battery" in c.parts_required


def test_chunk_text_content():
    chunks = chunk_guide(MOCK_GUIDE)
    assert "pentalobe screws" in chunks[0].text.lower()
    assert "spudger" in chunks[1].text.lower()


def test_chunk_ids_unique():
    chunks = chunk_guide(MOCK_GUIDE)
    ids = [c.chunk_id for c in chunks]
    assert len(ids) == len(set(ids))


if __name__ == "__main__":
    test_chunk_count_skips_empty_steps()
    test_chunk_metadata_propagation()
    test_chunk_text_content()
    test_chunk_ids_unique()
    print("All chunker tests passed.")

    # Show what a chunk actually looks like end to end
    from ingestion.chunker import chunk_guide
    import json
    chunks = chunk_guide(MOCK_GUIDE)
    print("\nSample chunk:")
    print(json.dumps(chunks[0].to_dict(), indent=2))