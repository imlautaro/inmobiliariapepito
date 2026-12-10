# Inmobiliaria Pepito — Sitio Web

Sitio web de presentación para **Inmobiliaria Pepito**, listo para publicar en **Cloudflare Workers** de forma gratuita usando tu cuenta de GitHub.

## 1. Personalizá tus datos de contacto

Antes o después de publicar la web, abrí el archivo [`public/config.js`](public/config.js) y reemplazá los valores de ejemplo por los reales:

- `telefonoHref`: tu número para llamadas directas (con código de país, sin espacios).
- `telefonoVisible`: el número tal como querés mostrarlo en pantalla.
- `email`: tu correo de contacto (también recibe las consultas del formulario).
- `instagramUrl` y `instagramUsuario`: el link y usuario de tu Instagram.
- `facebookUrl`: el link de tu página de Facebook.
- `direccion` y `horario`: tu dirección y días/horarios de atención.

> Tip: Podés editar `public/config.js` directamente desde la web de GitHub haciendo clic en el ícono del lápiz (**Edit this file**) y guardando los cambios (**Commit changes**). Cada vez que guardes un cambio en GitHub, Cloudflare actualizará tu web automáticamente en unos segundos.

---

## 2. Subí este proyecto a GitHub

1. Entrá a [github.com](https://github.com) e iniciá sesión.
2. Creá un repositorio nuevo (botón **+** arriba a la derecha -> **New repository**), por ejemplo llamado `inmobiliaria-pepito` (puede ser privado o público).
3. Subí todos los archivos de esta carpeta al repositorio (podés usar **uploading an existing file** en GitHub o GitHub Desktop / Git desde la terminal).
   - Verificá que queden subidos `wrangler.jsonc` y toda la carpeta `public/` (incluyendo `public/images/`).

---

## 3. Publicalo en Cloudflare Workers (sin usar código)

1. Entrá a [dash.cloudflare.com](https://dash.cloudflare.com) e iniciá sesión.
2. En el menú lateral izquierdo, entrá a **Workers & Pages** (dentro de *Compute (Workers)*).
3. Hacé clic en **Create** (o **Create application**) y elegí **Import a repository** (conectar con GitHub).
4. Autorizá tu cuenta de GitHub y seleccioná tu repositorio `inmobiliaria-pepito`.
5. Cloudflare leerá automáticamente el archivo `wrangler.jsonc` incluido en este proyecto:
   - **Project / Worker name:** `inmobiliaria-pepito`
   - **Build command:** dejalo vacío (no hace falta compilar nada).
   - **Deploy command:** `npx wrangler deploy` (el valor por defecto).
6. Hacé clic en **Save and Deploy**.

En menos de un minuto Cloudflare te va a dar tu enlace público gratuito con HTTPS incluido, por ejemplo:

`https://inmobiliaria-pepito.tu-subdominio.workers.dev`

Ese enlace ya lo podés pegar en la biografía de tu Instagram, Facebook o TikTok.

---

## 4. Cómo agregar tu dominio propio más adelante

Cuando compres un dominio (por ejemplo `inmobiliariapepito.com`):

1. Entrá a tu Worker `inmobiliaria-pepito` en el panel de Cloudflare.
2. Andá a **Settings** -> **Domains & Routes**.
3. Hacé clic en **Add** -> **Custom domain** y seguí los pasos indicados por Cloudflare.
