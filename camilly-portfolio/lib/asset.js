/** Prefixa caminhos de arquivos em public/ com o basePath (Vercel = '', GitHub Pages = '/repo'). */
export const asset = (p) => `${process.env.NEXT_PUBLIC_BASE_PATH || ''}/${p.replace(/^\//, '')}`
