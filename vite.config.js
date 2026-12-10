import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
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

  const workonPostUrl = env.WORKON_POST_URL || '';
  const workonUsername = env.WORKON_USERNAME || '';
  const workonPassword = env.WORKON_PASSWORD || '';
  const workonAuthHeader =
    workonUsername || workonPassword
      ? `Basic ${Buffer.from(`${workonUsername}:${workonPassword}`).toString('base64')}`
      : '';

  let workonProxy = {};
  if (workonPostUrl) {
    try {
      const parsedWorkon = new URL(workonPostUrl);
      workonProxy = {
        '/api/workon/send-email': {
          target: parsedWorkon.origin,
          changeOrigin: true,
          secure: false,
          agent: proxyAgent,
          rewrite: () => `${parsedWorkon.pathname}${parsedWorkon.search}`,
          headers: workonAuthHeader ? { Authorization: workonAuthHeader } : {},
          configure: (proxy) => {
            if (workonAuthHeader) {
              proxy.on('proxyReq', (proxyReq) => {
                proxyReq.setHeader('Authorization', workonAuthHeader);
              });
            }
          },
        },
      };
    } catch {
      // Ignore malformed WORKON_POST_URL in dev
    }
  }

  return {
    base: mode === 'standalone' ? './' : '/',
    server: {
      proxy: {
        ...workonProxy,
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
              const code = item.code.replace(/__VITE_PRELOAD__/g, 'void 0').replace(/<\/script/gi, '<\\/script');
              source = source.replace(new RegExp(`<script[^>]*src="[^"]*${esc(key)}"[^>]*></script>`), '');
              source = source.replace('</body>', () => `<script type="module">\n${code}\n</script>\n</body>`);
              delete bundle[key];
            }
          }
          html.source = source;
        },
      },
    ],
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
