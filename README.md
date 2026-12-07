# Julio Suplementos

Sitio estático hecho con Next.js. La compilación genera los archivos de publicación en `out/`.

## Desarrollo local

Requisitos: Node.js 22.14.0 (fijado en `.node-version`) y pnpm 10.

```bash
pnpm install --frozen-lockfile
pnpm dev
```

## Compilar

```bash
pnpm build
```

Comprueba que `out/index.html` exista antes de publicar. La carpeta `out/` está excluida de Git.

## Cloudflare Pages

Conecta este repositorio en **Workers & Pages → Create application → Pages → Import an existing Git repository** y usa estos valores:

| Opción | Valor |
| --- | --- |
| Framework preset | Next.js (Static HTML Export) |
| Root directory | Predeterminado (raíz del repositorio) |
| Build command | `pnpm build` |
| Build output directory | `out` |
| Production branch | `master` |

El repositorio usa `pnpm-lock.yaml` y declara `pnpm@10.15.0` en `package.json`. Si el entorno de compilación de Pages no usa esa versión, configura la variable de compilación `PNPM_VERSION=10.15.0`. El archivo `.node-version` fija Node.js para la compilación. Cloudflare Pages compila y publica automáticamente los cambios enviados a la rama de producción.

Antes de iniciar el despliegue conectado a Git, confirma y envía los cambios de configuración al repositorio remoto. Pages solo puede compilar los archivos que ya están en la rama remota.

Si la compilación termina con un error de Wrangler sobre `WORKER_SELF_REFERENCE` o la API `/workers/scripts/`, el proyecto de Cloudflare está desplegando un **Worker**, no este sitio en **Pages**. En ese caso, crea un proyecto **Pages** mediante el enlace «Continue to Pages» en Workers & Pages y conecta este repositorio con los valores de la tabla. En Pages con integración Git no se configura un comando de despliegue Wrangler: el resultado `out/` se publica automáticamente después de `pnpm build`.

Las imágenes se sirven como archivos estáticos desde `public/images/`; la optimización de imágenes de Next.js requiere un servidor y está desactivada para esta exportación. Los cambios futuros que dependan de funciones de servidor de Next.js necesitarán otra estrategia de despliegue.
