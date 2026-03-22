from __future__ import annotations

import csv
from dataclasses import dataclass
from pathlib import Path
from typing import Iterable, Optional

from flask import Flask, abort, render_template, request, send_from_directory

BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "data"
AUDIO_DIR = DATA_DIR / "audio"
TRACKS_CSV = DATA_DIR / "tracks.csv"

app = Flask(__name__)


@dataclass(frozen=True)
class Track:
    track_id: str
    title: str
    artist: str
    year: int
    license_name: str
    filename: str


def _parse_int(value: str, default: Optional[int] = None) -> Optional[int]:
    try:
        return int(value)
    except (TypeError, ValueError):
        return default


def load_tracks() -> list[Track]:
    tracks: list[Track] = []
    if not TRACKS_CSV.exists():
        return tracks

    with TRACKS_CSV.open("r", encoding="utf-8", newline="") as f:
        reader = csv.DictReader(f)
        for row in reader:
            if not row:
                continue
            year = _parse_int(row.get("year", "").strip(), default=0) or 0
            tracks.append(
                Track(
                    track_id=row.get("id", "").strip(),
                    title=row.get("title", "").strip(),
                    artist=row.get("artist", "").strip(),
                    year=year,
                    license_name=row.get("license", "").strip(),
                    filename=row.get("filename", "").strip(),
                )
            )
    return tracks


def filter_tracks(tracks: Iterable[Track]) -> list[Track]:
    query = (request.args.get("q") or "").strip().lower()
    year_from = _parse_int(request.args.get("year_from", "").strip())
    year_to = _parse_int(request.args.get("year_to", "").strip())

    filtered: list[Track] = []
    for t in tracks:
        if query and query not in f"{t.title} {t.artist}".lower():
            continue
        if year_from is not None and t.year < year_from:
            continue
        if year_to is not None and t.year > year_to:
            continue
        filtered.append(t)
    return filtered


def _allowed_filenames(tracks: Iterable[Track]) -> set[str]:
    return {t.filename for t in tracks if t.filename}


@app.route("/")
def index():
    tracks = load_tracks()
    visible = filter_tracks(tracks)
    return render_template("index.html", tracks=visible)


@app.route("/track/<track_id>")
def track_detail(track_id: str):
    tracks = load_tracks()
    track = next((t for t in tracks if t.track_id == track_id), None)
    if track is None:
        abort(404)

    audio_path = AUDIO_DIR / track.filename
    audio_exists = track.filename and audio_path.is_file()
    return render_template(
        "track.html",
        track=track,
        audio_exists=audio_exists,
    )


@app.route("/audio/<filename>")
def audio_file(filename: str):
    tracks = load_tracks()
    allowed = _allowed_filenames(tracks)
    if filename not in allowed:
        abort(404)
    return send_from_directory(AUDIO_DIR, filename, as_attachment=False)


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
