/** @type {import('next').NextConfig} */
const nextConfig = {
  // Export estático: `next build` genera la carpeta out/ con HTML, CSS y JS.
  // soymxdev no corre Node, así que no uses API routes, middleware ni SSR.
  output: 'export',
  images: { unoptimized: true },
}

export default nextConfig
