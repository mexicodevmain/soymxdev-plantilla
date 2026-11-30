# Plantilla de portafolio para soymxdev

Plantilla para publicar tu portafolio en `https://<tu-subdominio>.soymxdev.com`, el hosting de la comunidad MexicoDev para el **Portfolio Challenge**.

Antes de empezar lee las reglas en https://soymxdev.com/reglas. La guía paso a paso está en https://soymxdev.com/guia.

Trae dos cosas:

- Un portafolio completo en HTML y CSS (sin build, sin dependencias) de **Chuy Ramírez**, un desarrollador que no existe. Está en la carpeta `site/`.
- Un workflow de GitHub Actions (`.github/workflows/deploy.yml`) que, en cada push a `main`, publica `site/` en la rama `deploy` y le avisa al portal de soymxdev para que ponga tu sitio en línea.

> [!IMPORTANT]
> **Todo el contenido es de ejemplo y lo tienes que reemplazar.** Chuy, sus trabajos, sus proyectos y sus enlaces son inventados. Una plantilla sin cambios (o con cambios mínimos) **no es una participación válida** en el Portfolio Challenge. Cambia los textos, los proyectos, los enlaces, los colores y el diseño; borra el aviso verde de arriba de la página. Puedes rehacer el sitio desde cero: lo único que necesitas conservar es el workflow.

## Paso a paso

### 1. Crea tu repo a partir de esta plantilla

1. Arriba a la derecha en GitHub, pulsa **Use this template** y luego **Create a new repository**.
2. Ponle el nombre que quieras y déjalo **Public** (el reto pide repos públicos).
3. No marques "Include all branches".

> Si ya tienes un repo con tu portafolio, no necesitas la plantilla: copia `.github/workflows/deploy.yml` a tu repo (o `deploy-node.yml.example` si tienes build, ver abajo).

### 2. Regístrate en el portal

1. Entra a **https://soymxdev.com/mi-sitio** e inicia sesión con Discord (debes estar en el servidor de MexicoDev).
2. Llena el formulario: la URL de tu repo, título, descripción y subdominio.
3. El portal te muestra la dirección de tu sitio y tu **token de publicación**. Cópialo: solo se muestra una vez (si lo pierdes, puedes generar otro en la misma página).

### 3. Guarda el token como secreto del repo

El token nunca va en el código. Va como *secret* de GitHub Actions:

1. En tu repo, entra a **Settings** (la pestaña con el engrane).
2. En el menú de la izquierda: **Secrets and variables** → **Actions**.
3. Pulsa **New repository secret**.
4. En **Name** escribe exactamente `SOYMXDEV_DEPLOY_TOKEN`.
5. En **Secret** pega el token que te dio el portal.
6. Pulsa **Add secret**.

### 4. Haz push

Cualquier push a `main` publica tu sitio. Por ejemplo, edita `site/index.html`, haz commit y push. En un par de minutos tu sitio aparece en `https://<tu-subdominio>.soymxdev.com`.

Es normal que la primera ejecución del workflow falle si corrió antes de que guardaras el secreto. Después de guardarlo, entra a **Actions**, abre la ejecución fallida y pulsa **Re-run jobs**, o simplemente haz otro push.

Después del workflow, la publicación aparece en https://soymxdev.com/mi-sitio: primero "En cola" o "Publicando" y después **Publicado**. En cuanto dice Publicado, todos tus cambios (HTML, CSS, JavaScript e imágenes) ya se ven: el portal limpia la caché de tu subdominio en cada publicación, así que no necesitas trucos como `styles.css?v=2`. Si todavía ves la versión anterior, recarga la página.

## ¿Dónde veo los errores?

- **Errores del build o del workflow** (falta el secreto, falla `npm run build`, el portal rechazó la publicación): en la pestaña **Actions** de tu repo. Abre la ejecución y lee el paso marcado en rojo; el mensaje del portal aparece en el paso "Avisar al portal de soymxdev".
- **Estado de la publicación en el servidor** (en línea, falló, historial): en https://soymxdev.com/mi-sitio.

## Estructura

```
site/
  index.html     tu portafolio
  styles.css     estilos
  404.html       página de "no encontrado"
.github/workflows/
  deploy.yml               publica site/ (sin build)
  deploy-node.yml.example  versión con npm ci y npm run build
ejemplos/                  el mismo portafolio con otras tecnologías (ver abajo)
```

Para verlo en tu computadora basta con abrir `site/index.html` en el navegador, o servir la carpeta con `python3 -m http.server -d site`.

## SEO básico

En el `<head>` de `site/index.html` hay un bloque comentado para que tu portafolio se vea bien en buscadores y al compartirlo en redes. Descoméntalo y cambia:

1. `TU-SLUG` por tu subdominio (el de `TU-SLUG.soymxdev.com`) en `canonical` y `og:url`.
2. `og:title` y `og:description` por tu nombre y una o dos frases sobre lo que haces. Lo mismo para el `<title>` y la `description` de arriba.
3. `og:image` por una imagen tuya de 1200 × 630 px dentro del repo (por ejemplo `og.png`); la URL debe ser absoluta.
4. El bloque JSON-LD (`Person`) por tus datos reales: nombre, especialidad y tus perfiles en `sameAs`.

Si tu framework genera el `<head>`, pon ahí las mismas etiquetas. Cada página debe tener su propio `<title>` y un solo `<h1>`.

## ¿Usas Vite, Astro, Next u otro framework?

soymxdev solo sirve archivos estáticos: tu proyecto tiene que generar HTML, CSS y JS en una carpeta. Para eso está `deploy-node.yml.example`:

1. Renombra `.github/workflows/deploy-node.yml.example` a `.github/workflows/deploy-node.yml`.
2. Borra `.github/workflows/deploy.yml`, para que no publiquen los dos.
3. En el archivo nuevo, cambia `OUTPUT_DIR` a la carpeta que genera tu build: `dist` para Vite y Astro, `out` para Next.js con `output: "export"`.
4. Asegúrate de tener un script `build` en `package.json` y de subir `package-lock.json` (el workflow usa `npm ci`).

El secreto `SOYMXDEV_DEPLOY_TOKEN` es el mismo.

Si usas Vite + React, Next.js, Astro, SvelteKit o Hugo, es más fácil partir de uno de los [ejemplos](#ejemplos-con-otras-tecnologías).

## Ejemplos con otras tecnologías

En la carpeta `ejemplos/` hay una versión mínima del portafolio de Chuy para cada uno de estos frameworks. Cada ejemplo trae su propio `deploy.yml` ya configurado (con la carpeta de salida correcta) y un README con los pasos: copia el contenido de la carpeta a la raíz de tu repo, mueve su `deploy.yml` a `.github/workflows/deploy.yml` reemplazando el de la plantilla, y borra `site/` y `ejemplos/`.

- [Vite + React](ejemplos/vite-react/): React con Vite; publica `dist/`.
- [Next.js](ejemplos/nextjs/): App Router con `output: 'export'`; publica `out/`.
- [Astro](ejemplos/astro/): sitio estático de Astro; publica `dist/`.
- [SvelteKit](ejemplos/sveltekit/): `adapter-static` con todo pre-renderizado; publica `build/`.
- [Hugo](ejemplos/hugo/): sin Node ni tema, con las plantillas en `layouts/`; publica `public/`.

Los `deploy.yml` de los ejemplos no corren mientras estén dentro de `ejemplos/`: GitHub solo ejecuta los workflows de `.github/workflows/`. Si usas otro framework de Node, sigue usando `deploy-node.yml.example` como se explica arriba.

## Reglas

Las reglas del reto están en https://soymxdev.com/reglas. En corto: un sitio por persona, solo contenido estático, repo público en GitHub, y nada de phishing, suplantación, malware, contenido ilegal o para adultos.

## Licencia

Usa, copia y modifica esta plantilla como quieras.
