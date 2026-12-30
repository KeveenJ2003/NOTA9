# NOTA9 — Página web con código QR en forma de corazón

Un detallito web tierno y pastel con un sobre animado interactivo, listo para subir a **GitHub Pages** en `KeveenJ2003/NOTA9`.

## Tu enlace público

```text
https://keveenj2003.github.io/NOTA9/
```

## Archivos del proyecto

- **`qr_nota9_corazon.png`** y **`qr_nota9_corazon.svg`** — Tu **código QR definitivo en forma de corazón** (apunta a `https://keveenj2003.github.io/NOTA9/`). El `.svg` es ideal si lo vas a imprimir en grande; el `.png` está listo para enviar o imprimir directo.
- **`config.js`** — **El único archivo que necesitas editar** para personalizar los textos, la firma, la fecha, los mensajitos extra, la canción y el tema de color (`"rosa"`, `"lavanda"` o `"durazno"`).
- **`cancion.mp3`** *(lo agregas tú)* — El archivo de la canción que sonará de fondo al abrir la página.
- **`index.html`, `styles.css`, `script.js`** — La página web con el sobre interactivo, reproductor de música y animaciones pastel.
- **`generar_qr.py`** — Script para volver a generar el QR si en algún momento quieres cambiar el tema de color, el texto bajo el corazón o la URL.

## Paso 1: Personalizar tus datos y la canción

1. Abre `config.js` y cambia los textos entre comillas a tu gusto.
2. Copia tu canción en formato `.mp3` dentro de esta misma carpeta con el nombre **`cancion.mp3`** (o cambia `musica.archivo` en `config.js` si tiene otro nombre).
3. Para ver una vista previa local, haz doble clic en `index.html`.

> **Nota sobre celulares (iPhone / Android):** Los navegadores móviles bloquean el sonido automático antes del primer toque en pantalla. Por eso, la página intenta reproducir la canción al cargar y, si el celular lo bloquea, la inicia **automáticamente en el instante en que ella toca el sobre para abrirlo** (además de incluir un botón flotante para pausar/reanudar cuando quiera).

## Paso 2: Subir la página a GitHub Pages

1. Entra a [github.com/new](https://github.com/new) con tu cuenta **`KeveenJ2003`**.
2. Crea el repositorio llamado **`NOTA9`** y déjalo **Público** (*Public*).
3. Sube los archivos `index.html`, `styles.css`, `script.js`, `config.js` y **`cancion.mp3`** a la rama `main` (con *Add file → Upload files* o con Git desde la terminal).
4. Ve a **Settings → Pages**.
5. En **Build and deployment / Source**, elige **Deploy from a branch**, selecciona la rama **`main`** y la carpeta **`/ (root)`**, y haz clic en **Save**.
6. Espera 1–2 minutos y abre `https://keveenj2003.github.io/NOTA9/` para confirmar que ya se ve.

## Paso 3 (opcional): Regenerar el QR en otro color

Si quieres cambiar la paleta del QR (`rosa`, `lavanda` o `durazno`), ejecuta:

```bash
python generar_qr.py --forma-corazon --tema lavanda
```

> **Tip:** Antes de imprimir o regalar el QR, escanéalo con la cámara de tu celular una vez que la página ya esté publicada en GitHub Pages.
