"""
Turns a raw iFixit guide JSON object into retrieval-ready chunks.

Design decision: chunk at the STEP level, not the whole-guide level.
Reasons:
  - Each step already has its own tools/parts context and a tight scope,
    which matches how users actually ask questions ("how do I remove the
    battery" retrieves the 1-2 relevant steps, not a 40-step guide).
  - Keeps chunks small and semantically coherent for embedding.
  - Lets us cite a specific step back to the user instead of a whole guide.

Each chunk carries the metadata needed downstream:
  - device, category, difficulty, guide_id, guide_title, guide_url
  - step_order, step_title
  - tools_required, parts_required (guide-level, attached to every step chunk
    from that guide, since iFixit doesn't scope tools/parts per-step in the API)
  - text: the actual content to embed (step lines joined)
"""

from dataclasses import dataclass, field


@dataclass
class Chunk:
    chunk_id: str
    text: str
    device: str
    category: str
    difficulty: str
    guide_id: int
    guide_title: str
    guide_url: str
    step_order: int
    step_title: str
    tools_required: list = field(default_factory=list)
    parts_required: list = field(default_factory=list)

    def to_dict(self) -> dict:
        return self.__dict__


def _extract_step_text(step: dict) -> str:
    """Join a step's line texts into one plain-text blob."""
    lines = step.get("lines", [])
    texts = [ln.get("text_raw", "").strip() for ln in lines if ln.get("text_raw", "").strip()]
    return " ".join(texts)


def _extract_names(items: list, key_candidates=("text", "name")) -> list:
    """iFixit tool/part list items vary in shape; try a few likely keys."""
    names = []
    for item in items or []:
        if isinstance(item, str):
            names.append(item)
            continue
        for key in key_candidates:
            if key in item and item[key]:
                names.append(item[key])
                break
    return names


def chunk_guide(guide: dict) -> list[Chunk]:
    """
    Convert one guide's JSON into a list of step-level Chunks.
    `guide` is the raw dict returned by IFixitClient.get_guide().
    """
    guide_id = guide.get("guideid")
    guide_title = guide.get("title", "")
    # Real API responses often omit "device" entirely and only carry "category"
    # (e.g. category: "iPhone 13") — fall back accordingly rather than assuming both exist.
    category = guide.get("category", "")
    device = guide.get("device") or category
    difficulty = guide.get("difficulty", "Unknown")
    guide_url = guide.get("url", "")

    tools = _extract_names(guide.get("tools", []))
    parts = _extract_names(guide.get("parts", []))

    chunks = []
    for step in guide.get("steps", []):
        # Real API field is "orderby", not "order"
        order = step.get("orderby", 0)
        # stepid is the API's own unique step identifier — orderby is NOT guaranteed
        # unique within a guide (some guides repeat order numbers), so use stepid for
        # the chunk_id and keep orderby only for display/sort purposes.
        step_id = step.get("stepid", order)
        step_title = step.get("title") or f"Step {order}"
        text = _extract_step_text(step)
        if not text:
            continue  # skip empty/image-only steps — nothing to embed

        chunk = Chunk(
            chunk_id=f"{guide_id}-{step_id}",
            text=f"{guide_title} — {step_title}: {text}",
            device=device,
            category=category,
            difficulty=difficulty if isinstance(difficulty, str) else difficulty.get("name", "Unknown"),
            guide_id=guide_id,
            guide_title=guide_title,
            guide_url=guide_url,
            step_order=order,
            step_title=step_title,
            tools_required=tools,
            parts_required=parts,
        )
        chunks.append(chunk)

    return chunks