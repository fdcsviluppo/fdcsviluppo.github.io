from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

# Percorsi rispetto alla cartella del progetto (adatta se il tuo logo originale ha un altro nome)
BASE_DIR = Path(__file__).resolve().parent
PUBLIC_DIR = BASE_DIR / "public"
PUBLIC_DIR.mkdir(parents=True, exist_ok=True)

# Cerca il file sorgente principale del logo
CANDIDATES = [
    BASE_DIR / "logo-originale.png",
    BASE_DIR / "logo.png",
    PUBLIC_DIR / "logo-originale.png",
    PUBLIC_DIR / "logo.png",
]
SOURCE_PATH = next((p for p in CANDIDATES if p.exists()), None)


def find_font(size: int) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    font_candidates = [
        Path("C:/Windows/Fonts/arialbd.ttf"),
        Path("C:/Windows/Fonts/calibrib.ttf"),
        Path("C:/Windows/Fonts/seguisb.ttf"),
        Path("C:/Windows/Fonts/segoeuib.ttf"),
    ]
    for fp in font_candidates:
        if fp.exists():
            return ImageFont.truetype(str(fp), size=size)
    return ImageFont.load_default()


def trim_transparent_or_flat_border(img: Image.Image, pad: int = 4) -> Image.Image:
    rgb = img.convert("RGB")
    w, h = rgb.size
    px = rgb.load()
    corner = px[0, 0]

    def is_bg(r: int, g: int, b: int) -> bool:
        return (
            abs(r - corner[0]) < 14
            and abs(g - corner[1]) < 14
            and abs(b - corner[2]) < 14
        )

    left, top, right, bottom = w, h, 0, 0
    for y in range(h):
        for x in range(w):
            if not is_bg(*px[x, y]):
                if x < left:
                    left = x
                if y < top:
                    top = y
                if x > right:
                    right = x
                if y > bottom:
                    bottom = y

    if left >= right or top >= bottom:
        return rgb

    left = max(0, left - pad)
    top = max(0, top - pad)
    right = min(w, right + pad + 1)
    bottom = min(h, bottom + pad + 1)
    return rgb.crop((left, top, right, bottom))


def make_compact_fdc_square(size: int = 256) -> Image.Image:
    """Icona quadrata ad alta leggibilità a 16x16 con solo 'FDC' grande."""
    img = Image.new("RGBA", (size, size), (4, 15, 31, 255))
    draw = ImageDraw.Draw(img)

    # Bordo esterno e cornice interna per dare contrasto anche a 16x16
    border_w = max(2, size // 28)
    draw.rounded_rectangle(
        [border_w, border_w, size - 1 - border_w, size - 1 - border_w],
        radius=max(6, size // 8),
        fill=(6, 24, 48, 255),
        outline=(14, 165, 233, 255),
        width=border_w,
    )

    # Calcola la dimensione massima del testo "FDC" dentro il riquadro
    target_w = int(size * 0.78)
    font_size = int(size * 0.42)
    font = find_font(font_size)

    while font_size > 12:
        bbox = draw.textbbox((0, 0), "FDC", font=font)
        tw = bbox[2] - bbox[0]
        if tw <= target_w:
            break
        font_size -= 4
        font = find_font(font_size)

    bbox = draw.textbbox((0, 0), "FDC", font=font)
    tw = bbox[2] - bbox[0]
    th = bbox[3] - bbox[1]
    tx = (size - tw) // 2 - bbox[0]
    ty = (size - th) // 2 - bbox[1]

    # Leggera ombra scura per staccare le lettere
    draw.text((tx + 2, ty + 2), "FDC", font=font, fill=(0, 0, 0, 255))
    draw.text((tx, ty), "FDC", font=font, fill=(240, 249, 255, 255))
    return img


def main() -> None:
    # 1. Versione compatta (solo FDC grande, ottima anche a 16x16)
    compact_256 = make_compact_fdc_square(256)
    compact_192 = compact_256.resize((192, 192), Image.Resampling.LANCZOS)
    compact_192.save(PUBLIC_DIR / "logo-fdc-compatta.png", format="PNG", optimize=True)

    # 2. Favicon multi-risoluzione (16, 32, 48, 64)
    ico_sizes = [16, 32, 48, 64]
    ico_frames = [
        compact_256.resize((s, s), Image.Resampling.LANCZOS) for s in ico_sizes
    ]
    ico_frames[0].save(
        PUBLIC_DIR / "favicon.ico",
        format="ICO",
        sizes=[(s, s) for s in ico_sizes],
        append_images=ico_frames[1:],
    )

    # 3. Logo per header e anteprime (ritagliato stretto sul soggetto se esiste l'originale)
    if SOURCE_PATH is not None:
        trimmed = trim_transparent_or_flat_border(Image.open(SOURCE_PATH), pad=2)
        header_img = trimmed.resize((256, 128), Image.Resampling.LANCZOS)
        header_img.save(PUBLIC_DIR / "logo-fdc-192.png", format="PNG", optimize=True)
    else:
        compact_192.save(PUBLIC_DIR / "logo-fdc-192.png", format="PNG", optimize=True)

    print(f"Generati in {PUBLIC_DIR}: logo-fdc-192.png, logo-fdc-compatta.png, favicon.ico")


if __name__ == "__main__":
    main()