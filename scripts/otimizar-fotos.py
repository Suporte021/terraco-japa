#!/usr/bin/env python3
"""Gera as fotos leves do site a partir de fotos-originais/.

Como trocar uma foto:
1. Coloque o arquivo novo em fotos-originais/ com o mesmo nome (ex.: sushi.jpg).
2. Rode: python3 scripts/otimizar-fotos.py
3. A versão WebP aparece em public/img/ e o site passa a usar essa foto.

Não é preciso mexer no HTML se o nome do arquivo continuar igual.
"""

from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "fotos-originais"
DST = ROOT / "public" / "img"

# Largura máxima de cada foto. O logo e a capa de compartilhamento têm regras próprias.
MAX_WIDTH = {
    "logo.jpg": 256,
    "donos.jpg": 1600,
    "inicial.jpg": 1100,
    "frente.jpg": 1100,
    "espaco.jpg": 1100,
}
DEFAULT_MAX_WIDTH = 1000
WEBP_QUALITY = 78


def fit_width(im: Image.Image, max_width: int) -> Image.Image:
    if im.width <= max_width:
        return im
    height = round(im.height * (max_width / im.width))
    return im.resize((max_width, height), Image.Resampling.LANCZOS)


def save_webp(src: Path) -> None:
    im = Image.open(src).convert("RGB")
    im = fit_width(im, MAX_WIDTH.get(src.name, DEFAULT_MAX_WIDTH))
    out = DST / (src.stem + ".webp")
    im.save(out, "WEBP", quality=WEBP_QUALITY, method=6)
    print(f"{src.name:28} -> {out.name:28} {im.size[0]}x{im.size[1]}  {out.stat().st_size / 1024:6.1f} KB")


def save_og() -> None:
    """Capa 1200x630 para a prévia do link no WhatsApp e nas redes."""
    src = SRC / "barca.jpg"
    im = Image.open(src).convert("RGB")
    target_w, target_h = 1200, 630
    scale = max(target_w / im.width, target_h / im.height)
    resized = im.resize((round(im.width * scale), round(im.height * scale)), Image.Resampling.LANCZOS)
    left = (resized.width - target_w) // 2
    top = (resized.height - target_h) // 2
    crop = resized.crop((left, top, left + target_w, top + target_h))
    out = DST / "og.jpg"
    crop.save(out, "JPEG", quality=82, optimize=True)
    print(f"{'barca.jpg':28} -> {'og.jpg':28} {crop.size[0]}x{crop.size[1]}  {out.stat().st_size / 1024:6.1f} KB")


def save_favicon() -> None:
    im = Image.open(SRC / "logo.jpg").convert("RGB")
    im = im.resize((64, 64), Image.Resampling.LANCZOS)
    out = DST / "favicon.png"
    im.save(out, "PNG", optimize=True)
    print(f"{'logo.jpg':28} -> {'favicon.png':28} {im.size[0]}x{im.size[1]}  {out.stat().st_size / 1024:6.1f} KB")


def main() -> None:
    DST.mkdir(parents=True, exist_ok=True)
    photos = sorted(SRC.glob("*.jpg"))
    if not photos:
        raise SystemExit("Nenhuma foto .jpg encontrada em fotos-originais/")
    for src in photos:
        save_webp(src)
    save_og()
    save_favicon()


if __name__ == "__main__":
    main()
