import { copyFile, mkdir, readFile } from 'node:fs/promises';
import { extname } from 'node:path';
import legacy from './legacy-media.json' with { type: 'json' };
import fixed from './static-assets.json' with { type: 'json' };

const root = new URL('../src/assets/', import.meta.url);
const files = new Map(Object.entries(fixed));
for (const [oldUrl, url] of Object.entries(legacy)) {
  const source = url.slice('/media/'.length);
  files.set(url, source);
  // Keep direct access until the host has permanent redirects in place.
  files.set(oldUrl, source);
}

const types = {
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png',
  '.webp': 'image/webp', '.svg': 'image/svg+xml', '.ico': 'image/x-icon',
  '.woff2': 'font/woff2', '.txt': 'text/plain', '.pdf': 'application/pdf',
};

/** @type {import('astro').AstroIntegration} */
export default {
  name: 'runax-static-media',
  hooks: {
    'astro:server:setup'({ server }) {
      server.middlewares.use(async (req, res, next) => {
        const source = files.get(req.url?.split('?')[0]);
        if (!source || !['GET', 'HEAD'].includes(req.method)) return next();
        try {
          const bytes = await readFile(new URL(source, root));
          res.setHeader('Content-Type', types[extname(source)] ?? 'application/octet-stream');
          res.setHeader('Content-Length', bytes.length);
          res.end(req.method === 'HEAD' ? undefined : bytes);
        } catch (error) {
          next(error);
        }
      });
    },
    async 'astro:build:done'({ dir }) {
      for (const [url, source] of files) {
        const target = new URL(url.slice(1), dir);
        await mkdir(new URL('.', target), { recursive: true });
        await copyFile(new URL(source, root), target);
      }
    },
  },
};
