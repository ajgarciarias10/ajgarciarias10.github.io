"""Pack the pages of your own course PDFs into laminas.dsfotos, for ds/progreso.html.

    python3 ds/herramientas/crear-laminas.py OUTPUT.dsfotos T1.1=path.pdf T1.2=path.pdf ...

Needs PyMuPDF and Pillow. Names must match the sources in ds/curso.js.
The result holds university material: keep it out of the repository.
"""
import io, json, struct, sys

import pymupdf
from PIL import Image


def main(salida, fuentes):
    indice, imagenes, inicio = [], [], 0
    for nombre, ruta in (f.split('=', 1) for f in fuentes):
        for n, pagina in enumerate(pymupdf.open(ruta), 1):
            escala = 1200 / pagina.rect.width
            p = pagina.get_pixmap(matrix=pymupdf.Matrix(escala, escala))
            b = io.BytesIO()
            Image.frombytes('RGB', (p.width, p.height), p.samples).save(b, 'WEBP', quality=62, method=3)
            indice.append([f'{nombre}:{n}', inicio, b.tell()])
            imagenes.append(b.getvalue())
            inicio += b.tell()
    cabecera = json.dumps({'indice': indice}).encode()
    with open(salida, 'wb') as f:
        f.write(b'DSFOTOS1' + struct.pack('<I', len(cabecera)) + cabecera)
        f.writelines(imagenes)
    print(f'{len(indice)} pages, {inicio / 1e6:.1f} MB')


if __name__ == '__main__':
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2:])
