import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const appRoot = fileURLToPath(new URL('../', import.meta.url));
const outputRoot = path.join(appRoot, 'dist/public');
const viteConfig = path.join(appRoot, 'vite.config.ts');

process.env.PORT ??= '5000';
process.env.BASE_PATH ??= '/';

const pages = [
  { module: '/src/App.tsx', output: 'index.html' },
  { module: '/src/RoomsApp.tsx', output: 'rooms.html' },
];

const server = await createServer({
  configFile: viteConfig,
  mode: 'production',
  server: { middlewareMode: true },
  appType: 'custom',
});

try {
  for (const page of pages) {
    const { default: Page } = await server.ssrLoadModule(page.module);
    const renderedPage = renderToString(createElement(Page));
    const outputPath = path.join(outputRoot, page.output);
    const template = await readFile(outputPath, 'utf8');

    if (!template.includes('<div id="root"></div>')) {
      throw new Error(`Could not find the empty React root in ${page.output}`);
    }

    await writeFile(
      outputPath,
      template.replace('<div id="root"></div>', `<div id="root">${renderedPage}</div>`),
    );
    console.log(`Pre-rendered ${page.output}`);
  }
} finally {
  await server.close();
}
