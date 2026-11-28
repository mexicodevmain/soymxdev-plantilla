# Ejemplo: Hugo

Un portafolio hecho con [Hugo](https://gohugo.io/), sin tema y sin Node: las plantillas están en la carpeta `layouts/`. Queda listo para publicarse en `https://<tu-subdominio>.soymxdev.com`.

Es una versión mínima, de una sola página, del portafolio de **Chuy Ramírez**, un desarrollador que no existe. Todo el contenido es de ejemplo: cambia textos, enlaces, colores y diseño por los tuyos (y borra el aviso verde). Una plantilla sin cambios no es una participación válida en el Portfolio Challenge.

## Cómo usarlo

1. Crea tu repo con **Use this template** (ver el [README principal](../../README.md)).
2. Copia el **contenido** de esta carpeta (`ejemplos/hugo/`, incluido el `.gitignore` oculto) a la raíz de tu repo. Su `README.md` reemplaza al de la plantilla: después cámbialo por uno tuyo.
3. Mueve `deploy.yml` a `.github/workflows/deploy.yml`, reemplazando el que trae la plantilla. Si renombraste `deploy-node.yml.example` a `deploy-node.yml`, bórralo: solo debe quedar un workflow que publique.
4. Borra la carpeta `site/` si no la usas, y la carpeta `ejemplos/` cuando ya no la necesites.
5. Guarda el secreto `SOYMXDEV_DEPLOY_TOKEN` en tu repo (Settings → Secrets and variables → Actions), igual que con la plantilla. La guía completa está en https://soymxdev.com/guia.
6. Haz commit y push a `main`. El workflow construye el sitio, publica la carpeta `public/` en la rama `deploy` y avisa al portal.

Desde una terminal, en la raíz de tu repo, los pasos 2 a 4 quedan así:

```sh
cp -a ejemplos/hugo/. .
mv deploy.yml .github/workflows/deploy.yml
rm -rf site ejemplos
```

## Archivos

- `layouts/home.html`: la plantilla de la página de inicio con todo el contenido. Empieza por aquí.
- `static/styles.css`: estilos (todo lo que está en `static/` se copia tal cual).
- `hugo.toml`: configuración del sitio (título, descripción, tipos de página activos).
- `deploy.yml`: el workflow de publicación. Descarga Hugo extended en una versión fija (`HUGO_VERSION`) y revisa su sha256 (`HUGO_SHA256`); si cambias la versión, actualiza los dos.

## Probarlo en tu computadora

Necesitas [Hugo extended](https://gohugo.io/installation/), de preferencia la misma versión que usa `deploy.yml` (0.170.1).

```sh
hugo server          # servidor de desarrollo en http://localhost:1313
hugo --gc --minify   # genera el sitio estático
```

## Carpeta que se publica

`public/`. Si cambias la configuración y tu build genera otra carpeta, ajusta `OUTPUT_DIR` en `deploy.yml`.

Para agregar páginas o un blog, crea contenido en `content/` con sus plantillas en `layouts/` y quita de `disableKinds` (en `hugo.toml`) los tipos que vayas a usar. soymxdev solo sirve archivos estáticos: no hay servidor en producción.
