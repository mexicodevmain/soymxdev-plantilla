# Ejemplo: Vite + React

Un portafolio hecho con [Vite](https://vite.dev/) y [React](https://react.dev/), listo para publicarse en `https://<tu-subdominio>.soymxdev.com`.

Es una versión mínima, de una sola página, del portafolio de **Chuy Ramírez**, un desarrollador que no existe. Todo el contenido es de ejemplo: cambia textos, enlaces, colores y diseño por los tuyos (y borra el aviso verde). Una plantilla sin cambios no es una participación válida en el Portfolio Challenge.

## Cómo usarlo

1. Crea tu repo con **Use this template** (ver el [README principal](../../README.md)).
2. Copia el **contenido** de esta carpeta (`ejemplos/vite-react/`, incluido el `.gitignore` oculto) a la raíz de tu repo. Su `README.md` reemplaza al de la plantilla: después cámbialo por uno tuyo.
3. Mueve `deploy.yml` a `.github/workflows/deploy.yml`, reemplazando el que trae la plantilla. Si renombraste `deploy-node.yml.example` a `deploy-node.yml`, bórralo: solo debe quedar un workflow que publique.
4. Borra la carpeta `site/` si no la usas, y la carpeta `ejemplos/` cuando ya no la necesites.
5. Guarda el secreto `SOYMXDEV_DEPLOY_TOKEN` en tu repo (Settings → Secrets and variables → Actions), igual que con la plantilla. La guía completa está en https://soymxdev.com/guia.
6. Haz commit y push a `main`. El workflow construye el sitio, publica la carpeta `dist/` en la rama `deploy` y avisa al portal.

Desde una terminal, en la raíz de tu repo, los pasos 2 a 4 quedan así:

```sh
cp -a ejemplos/vite-react/. .
mv deploy.yml .github/workflows/deploy.yml
rm -rf site ejemplos
```

## Archivos

- `index.html`: la página base; Vite inyecta ahí tu app.
- `src/App.jsx`: el contenido del portafolio. Empieza por aquí.
- `src/main.jsx`: monta la app de React.
- `src/styles.css`: estilos.
- `vite.config.js`: configuración de Vite.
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

`dist/`. Si cambias la configuración y tu build genera otra carpeta, ajusta `OUTPUT_DIR` en `deploy.yml`.

soymxdev solo sirve archivos estáticos: no hay servidor de Node en producción. Si agregas varias páginas con un router del lado del cliente (React Router, por ejemplo), las rutas que no sean `/` solo funcionan navegando desde la página de inicio.
