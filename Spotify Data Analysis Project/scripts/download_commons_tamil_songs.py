from __future__ import annotations

import argparse
import csv
import json
import os
import re
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import urlencode, urlparse
from urllib.request import urlopen, urlretrieve, Request

BASE_DIR = Path(__file__).resolve().parents[1]
DATA_DIR = BASE_DIR / "data"
AUDIO_DIR = DATA_DIR / "audio"
TRACKS_CSV = DATA_DIR / "tracks.csv"

API_ENDPOINT = "https://commons.wikimedia.org/w/api.php"
CATEGORY = "Category:Tamil-language_songs"


def fetch_json(params: dict[str, str]) -> dict:
    query = urlencode(params)
    url = f"{API_ENDPOINT}?{query}"
    req = Request(url, headers={"User-Agent": "tamil-open-access-downloader/1.0"})
    with urlopen(req, timeout=30) as resp:
        return json.loads(resp.read().decode("utf-8"))


def list_category_files(limit: int) -> list[str]:
    titles: list[str] = []
    cont = None
    remaining = limit
    while remaining > 0:
        params = {
            "action": "query",
            "list": "categorymembers",
            "cmtitle": CATEGORY,
            "cmtype": "file",
            "cmlimit": str(min(remaining, 50)),
            "format": "json",
        }
        if cont:
            params["cmcontinue"] = cont
        data = fetch_json(params)
        for item in data.get("query", {}).get("categorymembers", []):
            title = item.get("title")
            if title:
                titles.append(title)
        cont = data.get("continue", {}).get("cmcontinue")
        remaining = limit - len(titles)
        if not cont:
            break
    return titles


def get_file_info(title: str) -> dict | None:
    params = {
        "action": "query",
        "titles": title,
        "prop": "imageinfo",
        "iiprop": "url|extmetadata",
        "format": "json",
    }
    data = fetch_json(params)
    pages = data.get("query", {}).get("pages", {})
    for _, page in pages.items():
        infos = page.get("imageinfo")
        if infos:
            return infos[0]
    return None


def safe_filename(url: str) -> str:
    name = os.path.basename(urlparse(url).path)
    return re.sub(r"[^A-Za-z0-9_.-]", "_", name)


def parse_year(extmetadata: dict) -> int:
    for key in ("DateTimeOriginal", "DateTime", "Date"):
        raw = extmetadata.get(key, {}).get("value", "")
        match = re.search(r"(19|20)\d{2}", raw)
        if match:
            return int(match.group(0))
    return 0


def load_existing_ids() -> set[str]:
    if not TRACKS_CSV.exists():
        return set()
    with TRACKS_CSV.open("r", encoding="utf-8", newline="") as f:
        return {row.get("id", "") for row in csv.DictReader(f) if row.get("id")}


def append_track_row(row: dict[str, str]) -> None:
    exists = TRACKS_CSV.exists()
    with TRACKS_CSV.open("a", encoding="utf-8", newline="") as f:
        writer = csv.DictWriter(
            f,
            fieldnames=["id", "title", "artist", "year", "license", "filename"],
        )
        if not exists:
            writer.writeheader()
        writer.writerow(row)


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Download open-license Tamil songs from Wikimedia Commons."
    )
    parser.add_argument("--limit", type=int, default=10, help="Max files to download")
    parser.add_argument("--dry-run", action="store_true", help="List without downloading")
    args = parser.parse_args()

    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    existing_ids = load_existing_ids()

    titles = list_category_files(args.limit)
    if not titles:
        print("No files found in category.")
        return 1

    downloaded = 0
    for idx, title in enumerate(titles, start=1):
        info = get_file_info(title)
        if not info:
            print(f"Skip (no info): {title}")
            continue

        url = info.get("url", "")
        extmetadata = info.get("extmetadata", {}) or {}
        license_name = extmetadata.get("LicenseShortName", {}).get("value", "Unknown")
        artist = extmetadata.get("Artist", {}).get("value", "Unknown")
        year = parse_year(extmetadata)

        filename = safe_filename(url)
        track_id = f"tc{idx:03d}"
        if track_id in existing_ids:
            print(f"Skip (existing id): {track_id}")
            continue

        title_clean = title.replace("File:", "").rsplit(".", 1)[0].replace("_", " ")
        if args.dry_run:
            print(f"{title_clean} -> {filename} ({license_name})")
            continue

        try:
            dest = AUDIO_DIR / filename
            if not dest.exists():
                urlretrieve(url, dest)
            append_track_row(
                {
                    "id": track_id,
                    "title": title_clean,
                    "artist": re.sub(r"<[^>]+>", "", artist),
                    "year": str(year),
                    "license": re.sub(r"<[^>]+>", "", license_name),
                    "filename": filename,
                }
            )
            downloaded += 1
            print(f"Downloaded {filename}")
        except (HTTPError, URLError) as e:
            print(f"Failed {title}: {e}")

    print(f"Done. Downloaded: {downloaded}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
