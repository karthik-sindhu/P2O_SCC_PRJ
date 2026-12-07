import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import https from 'https';

const proxyAgent = new https.Agent({
  keepAlive: true,
  maxSockets: 30,
  maxFreeSockets: 10,
  timeout: 60000,
});

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const sourcingHost = env.SOURCING_API_HOST || 'http://localhost:8080';
  const apiKeyName = env.SOURCING_API_KEY_NAME || 'X-API-Key';
  const apiKeyValue = env.SOURCING_API_KEY_VALUE || '';

  return {
    server: {
      proxy: {
        '/api/v1': {
          target: sourcingHost,
          changeOrigin: true,
          secure: false,
          agent: proxyAgent,
          headers: apiKeyValue ? {
            [apiKeyName]: apiKeyValue,
          } : {},
          configure: (proxy) => {
            if (apiKeyValue) {
              proxy.on('proxyReq', (proxyReq) => {
                proxyReq.setHeader(apiKeyName, apiKeyValue);
              });
            }
          },
        },
      },
    },
    plugins: [
      react(),
    {
      name: 'inline-assets',
      apply: (config) => config.mode !== 'standalone',
      writeBundle: async (options) => {
        const distDir = options.dir;
        const htmlPath = path.join(distDir, 'index.html');
        let html = fs.readFileSync(htmlPath, 'utf-8');

        // Find and inline the CSS file
        const cssMatch = html.match(/<link rel="stylesheet" crossorigin href="(.*?)">/);
        if (cssMatch) {
          const cssFile = cssMatch[1];
          const cssPath = path.join(distDir, cssFile);
          const cssContent = fs.readFileSync(cssPath, 'utf-8');
          html = html.replace(cssMatch[0], `<style>\n${cssContent}\n</style>`);
          fs.unlinkSync(cssPath);
        }

        // Find and inline the JS file - use data URI to avoid HTML parsing conflicts
        const jsMatch = html.match(/<script type="module" crossorigin src="(.*?)"><\/script>/);
        if (jsMatch) {
          const jsFile = jsMatch[1];
          const jsPath = path.join(distDir, jsFile);
          const jsContent = fs.readFileSync(jsPath, 'utf-8');
          
          // Base64 encode the JS to avoid </script> conflicts in HTML
          const base64Content = Buffer.from(jsContent).toString('base64');
          
          html = html.replace(jsMatch[0], `<script src="data:text/javascript;charset=utf-8;base64,${base64Content}"></script>`);
          fs.unlinkSync(jsPath);
        }

        fs.writeFileSync(htmlPath, html, 'utf-8');
        console.log('✅ Assets inlined into index.html');
      },
    },
    {
      // One self-contained HTML file that works when opened via file://.
      name: 'single-file-html',
      apply: (config) => config.mode === 'standalone',
      enforce: 'post',
      generateBundle(_, bundle) {
        const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const html = bundle[Object.keys(bundle).find((k) => k.endsWith('.html'))];
        let source = html.source;

        for (const [key, item] of Object.entries(bundle)) {
          if (key.endsWith('.css')) {
            source = source.replace(new RegExp(`<link[^>]*href="[^"]*${esc(key)}"[^>]*>`), () => `<style>\n${item.source}\n</style>`);
            delete bundle[key];
          } else if (item.type === 'chunk' && item.isEntry) {
            // Vite leaves this preload-deps placeholder unresolved when dynamic imports are inlined.
            const code = item.code.replace(/__VITE_PRELOAD__/g, 'void 0').replace(/<\/script/gi, '<\\/script');
            source = source.replace(new RegExp(`<script[^>]*src="[^"]*${esc(key)}"[^>]*></script>`), '');
            // Inline module scripts are deferred, so #root exists when this runs.
            source = source.replace('</body>', () => `<script type="module">\n${code}\n</script>\n</body>`);
            delete bundle[key];
          }
        }
        html.source = source;
      },
    },
  ],
  base: './',
  build: {
    rollupOptions: {
      output: { inlineDynamicImports: true },
    },
  },
    optimizeDeps: {
      include: ['@bosch-adux/adux-library-npm'],
    },
  };
});
