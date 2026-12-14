import subprocess
from pathlib import Path
import shutil

# Chemin vers inkscape.exe
INKSCAPE = r"C:\Program Files\Inkscape\bin\inkscape.exe"

def convert_all(source_dir="."):
    svg_files = list(Path(source_dir).glob("*.svg"))
    if not svg_files:
        print("Aucun fichier SVG trouvé.")
        return

    print(f"{len(svg_files)} fichier(s) SVG trouvé(s)")

    for svg_file in svg_files:
        png_file = svg_file.with_suffix(".png")
        try:
            subprocess.run(
                [
                    INKSCAPE,
                    str(svg_file),
                    "--export-type=png",
                    f"--export-filename={png_file}",
                    "--export-dpi=300"
                ],
                check=True,
                capture_output=True,
                text=True
            )
            print(f"✓ {svg_file.name} → {png_file.name}")
        except subprocess.CalledProcessError as e:
            print(f"✗ {svg_file.name}: {e.stderr.strip()}")

    print("\nConversion terminée !")

if __name__ == "__main__":
    convert_all()