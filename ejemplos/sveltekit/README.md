# Ejemplo: SvelteKit (adapter-static)

Un portafolio hecho con [SvelteKit](https://svelte.dev/docs/kit) y `@sveltejs/adapter-static`, que pre-renderiza todas las páginas a HTML estático listo para publicarse en `https://<tu-subdominio>.soymxdev.com`.

Es una versión mínima, de una sola página, del portafolio de **Chuy Ramírez**, un desarrollador que no existe. Todo el contenido es de ejemplo: cambia textos, enlaces, colores y diseño por los tuyos (y borra el aviso verde). Una plantilla sin cambios no es una participación válida en el Portfolio Challenge.

## Cómo usarlo

1. Crea tu repo con **Use this template** (ver el [README principal](../../README.md)).
2. Copia el **contenido** de esta carpeta (`ejemplos/sveltekit/`, incluido el `.gitignore` oculto) a la raíz de tu repo. Su `README.md` reemplaza al de la plantilla: después cámbialo por uno tuyo.
3. Mueve `deploy.yml` a `.github/workflows/deploy.yml`, reemplazando el que trae la plantilla. Si renombraste `deploy-node.yml.example` a `deploy-node.yml`, bórralo: solo debe quedar un workflow que publique.
4. Borra la carpeta `site/` si no la usas, y la carpeta `ejemplos/` cuando ya no la necesites.
5. Guarda el secreto `SOYMXDEV_DEPLOY_TOKEN` en tu repo (Settings → Secrets and variables → Actions), igual que con la plantilla. La guía completa está en https://soymxdev.com/guia.
6. Haz commit y push a `main`. El workflow construye el sitio, publica la carpeta `build/` en la rama `deploy` y avisa al portal.

Desde una terminal, en la raíz de tu repo, los pasos 2 a 4 quedan así:

```sh
cp -a ejemplos/sveltekit/. .
mv deploy.yml .github/workflows/deploy.yml
rm -rf site ejemplos
```

## Archivos

- `src/routes/+page.svelte`: el contenido del portafolio. Empieza por aquí.
- `src/routes/+layout.svelte`: el layout (carga los estilos).
- `src/routes/+layout.js`: `export const prerender = true`, para que todo el sitio se genere en el build.
- `src/app.html`: la plantilla HTML (`lang="es"`).
- `src/styles.css`: estilos.
- `vite.config.js`: configuración de Vite y de SvelteKit (desde SvelteKit 3 ya no hay `svelte.config.js`; el adaptador se pasa a `sveltekit({ adapter })`).
- `deploy.yml`: el workflow de publicación.

## Probarlo en tu computadora

Necesitas Node 24 y npm.

```sh
npm ci           # instala las dependencias exactas de package-lock.json
npm run dev      # servidor de desarrollo en http://localhost:5173
npm run build    # genera el sitio estático
```

Con `npm run preview` ves el resultado del build tal como se va a publicar.

## Carpeta que se publica

`build/`. Si cambias la configuración y tu build genera otra carpeta, ajusta `OUTPUT_DIR` en `deploy.yml`.

soymxdev solo sirve archivos estáticos: no hay servidor de Node en producción. No uses `+page.server.js`, `+server.js` ni form actions: todo tiene que poder pre-renderizarse.
