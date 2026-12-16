import { readFile } from 'node:fs/promises';
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// El índice del buscador solo existe tras `npm run build`. Esto hace que `npm run dev`
// sirva el de la última compilación (si cambias textos, vuelve a compilar para buscarlos).
const buscadorEnDesarrollo = {
  name: 'pagefind-en-desarrollo',
  configureServer(server) {
    server.middlewares.use('/pagefind', async (req, res, next) => {
      const { pathname } = new URL(req.url, 'http://localhost');
      try {
        const datos = await readFile(new URL(`./dist/pagefind${pathname}`, import.meta.url));
        const tipo = { js: 'text/javascript', css: 'text/css', json: 'application/json' }[pathname.split('.').pop()];
        res.setHeader('Content-Type', tipo ?? 'application/octet-stream');
        res.end(datos);
      } catch {
        next();
      }
    });
  },
};

export default defineConfig({
  site: 'https://galatar.com',
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [mdx(), sitemap()],
  vite: { plugins: [buscadorEnDesarrollo] },
  markdown: {
    // Los bloques ```mermaid salen sin colorear para que Prosa.astro los convierta en diagramas.
    syntaxHighlight: { type: 'shiki', excludeLangs: ['mermaid', 'math'] },
    shikiConfig: { theme: 'github-dark-dimmed' },
  },
});
