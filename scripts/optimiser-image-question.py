from argparse import ArgumentParser
from pathlib import Path

from PIL import Image, ImageOps


def optimiser_image(source: Path, destination: Path) -> None:
    destination.parent.mkdir(parents=True, exist_ok=True)

    with Image.open(source) as image:
        image = ImageOps.exif_transpose(image).convert("RGB")
        image = ImageOps.fit(
            image,
            (1280, 720),
            method=Image.Resampling.LANCZOS,
            centering=(0.5, 0.5),
        )
        image.save(
            destination,
            "WEBP",
            quality=82,
            method=6,
            optimize=True,
        )


if __name__ == "__main__":
    analyseur = ArgumentParser()
    analyseur.add_argument("source", type=Path)
    analyseur.add_argument("destination", type=Path)
    arguments = analyseur.parse_args()
    optimiser_image(arguments.source, arguments.destination)
