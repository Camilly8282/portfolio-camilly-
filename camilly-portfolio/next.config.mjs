/** Exporta o site como HTML estático (out/).
 *  NEXT_PUBLIC_BASE_PATH permite publicar também no GitHub Pages (/portfolio-camilly-). */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ''

export default {
  output: 'export',
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
}
