#!/usr/bin/env python3
"""Optimize Jitter-exported Lottie JSON for web delivery.

Usage:
  python3 scripts/optimize-lottie.py

Drop updated source files at:
  public/lottie/source/web-design.json
  public/lottie/source/branding.json

Outputs optimized files to:
  public/lottie/web-design.json
  public/lottie/branding.json

Set STRIP_JITTER_WATERMARK=0 to keep the Jitter logo layer in branding.
"""

from __future__ import annotations

import base64
import io
import json
import os
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
SOURCE_DIR = ROOT / "public/lottie/source"
OUT_DIR = ROOT / "public/lottie"

CONFIG = {
    "web-design.json": {
        "source": "web-design.json",
        "max_dim": 960,
        "quality": 80,
        "strip_watermark": False,
    },
    "branding.json": {
        "source": "branding.json",
        "max_dim": 960,
        "quality": 80,
        "strip_watermark": os.environ.get("STRIP_JITTER_WATERMARK", "1") != "0",
    },
}


def decode_data_uri(uri: str) -> tuple[str, bytes]:
    header, b64 = uri.split(",", 1)
    return header, base64.b64decode(b64)


def encode_webp(img: Image.Image, quality: int) -> bytes:
    buf = io.BytesIO()
    img.save(buf, format="WEBP", quality=quality, method=6)
    return buf.getvalue()


def remove_watermark_layers(layers: list | None, assets: list) -> tuple[list, int]:
    if not layers:
        return [], 0

    removed = 0
    asset_map = {a["id"]: a for a in assets if "id" in a}
    out: list = []

    for layer in layers:
        if layer.get("ty") == 2 and layer.get("refId") == "3":
            removed += 1
            continue

        ref = layer.get("refId")
        if layer.get("ty") == 0 and ref in asset_map:
            nested = asset_map[ref].get("layers")
            if nested:
                asset_map[ref]["layers"], nested_removed = remove_watermark_layers(nested, assets)
                removed += nested_removed

        out.append(layer)

    return out, removed


def optimize_lottie(input_path: Path, output_path: Path, max_dim: int, quality: int, strip_watermark: bool) -> None:
    with input_path.open() as f:
        data = json.load(f)

    if isinstance(data.get("meta"), dict):
        data["meta"].pop("g", None)
        if not data["meta"]:
            del data["meta"]

    removed = 0
    if strip_watermark:
        data["layers"], removed = remove_watermark_layers(data.get("layers", []), data.get("assets", []))
        data["assets"] = [a for a in data.get("assets", []) if a.get("id") != "3"]

    embedded_before = 0
    embedded_after = 0

    for asset in data.get("assets", []):
        payload = asset.get("p", "")
        if not isinstance(payload, str) or not payload.startswith("data:image"):
            continue

        embedded_before += len(payload)
        _, raw = decode_data_uri(payload)
        img = Image.open(io.BytesIO(raw)).convert("RGBA")
        width, height = img.size
        scale = min(1.0, max_dim / max(width, height))
        if scale < 1.0:
            img = img.resize((int(width * scale), int(height * scale)), Image.LANCZOS)

        webp = encode_webp(img, quality)
        asset["p"] = f"data:image/webp;base64,{base64.b64encode(webp).decode('ascii')}"
        asset["w"] = img.width
        asset["h"] = img.height
        asset["e"] = 1
        embedded_after += len(asset["p"])

    output_path.parent.mkdir(parents=True, exist_ok=True)
    with output_path.open("w") as f:
        json.dump(data, f, separators=(",", ":"))

    print(f"{input_path.name} -> {output_path.name}")
    print(f"  file: {output_path.stat().st_size / 1024 / 1024:.2f}MB")
    print(f"  images: {embedded_before / 1024 / 1024:.1f}MB -> {embedded_after / 1024 / 1024:.1f}MB")
    if strip_watermark:
        print(f"  watermark layers removed: {removed}")


def resolve_source(name: str) -> Path:
    source = SOURCE_DIR / name
    if source.exists():
        return source
    return OUT_DIR / name


def main() -> None:
    SOURCE_DIR.mkdir(parents=True, exist_ok=True)

    for output_name, cfg in CONFIG.items():
        input_path = resolve_source(cfg["source"])
        if not input_path.exists():
            print(f"skip {output_name}: missing {input_path}")
            continue

        optimize_lottie(
            input_path,
            OUT_DIR / output_name,
            max_dim=cfg["max_dim"],
            quality=cfg["quality"],
            strip_watermark=cfg["strip_watermark"],
        )


if __name__ == "__main__":
    main()
