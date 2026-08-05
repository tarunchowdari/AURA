"""
Thin wrapper around the iFixit API v2.0.

Docs: https://www.ifixit.com/api/2.0/doc
Base URL: https://www.ifixit.com/api/2.0

Notes:
- Non-commercial use is free (CC-licensed content, attribution + share-alike required).
- No auth token needed for public read endpoints (guides, wikis, categories).
- Be a good citizen: this client rate-limits itself. Don't hammer the API —
  cache everything locally (see ingest.py) so you only hit each guide once.
"""

import time
import requests

BASE_URL = "https://www.ifixit.com/api/2.0"
USER_AGENT = "AURA-RepairAssistant/0.1 (student project; contact: tarunchowdary2006@gmail.com)"


class IFixitClient:
    def __init__(self, request_delay_s: float = 0.5):
        self.session = requests.Session()
        self.session.headers.update({"User-Agent": USER_AGENT})
        self.request_delay_s = request_delay_s

    def _get(self, path: str, params: dict | None = None) -> dict | list:
        url = f"{BASE_URL}{path}"
        resp = self.session.get(url, params=params, timeout=15)
        resp.raise_for_status()
        time.sleep(self.request_delay_s)  # be polite, avoid getting rate-limited/blocked
        return resp.json()

    def search_device(self, query: str, limit: int = 20) -> list:
        """
        Search for a device/category by name.
        GET /search/{query}?filter=device
        Returns a list of matching device/category wiki pages.
        """
        return self._get(f"/search/{query}", params={"filter": "device", "limit": limit})

    def get_device_guides(self, device_name: str) -> list:
        """
        Get all guides listed under a device's wiki page.
        GET /wikis/CATEGORY/{device_name}
        The response includes a 'guides' field with guide stubs (guideid, title, etc).
        """
        data = self._get(f"/wikis/CATEGORY/{device_name}")
        return data.get("guides", [])

    def get_guide(self, guide_id: int) -> dict:
        """
        Get full guide detail, including steps, tools, and parts.
        GET /guides/{guideid}
        """
        return self._get(f"/guides/{guide_id}")

    def get_device_repairability_score(self, device_name: str) -> dict | None:
        """
        Device wiki pages sometimes carry a repairability score in their info fields.
        Not all devices have one — iFixit publishes scores for flagship phones/laptops
        as separate teardown articles, not a guaranteed API field. Treat this as
        best-effort; fall back to the heuristic scorer when None.
        """
        data = self._get(f"/wikis/CATEGORY/{device_name}")
        # Repairability score, when present, typically lives in the wiki 'contents_raw'
        # or a dedicated field depending on device — inspect the raw response for your
        # target devices and adjust this parser accordingly.
        return data.get("repairability_score")  # placeholder key; verify against real response
