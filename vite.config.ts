import { defineConfig, transformWithOxc } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

const srcPath = fileURLToPath(new URL('./src', import.meta.url));

const transformJsxInJs = () => ({
  name: 'transform-jsx-in-js',
  enforce: 'pre' as const,

  async transform(code: string, id: string) {
    if (!id.split('?')[0].endsWith('.js')) {
      return null;
    }

    return transformWithOxc(code, id, {
      lang: 'jsx',
    });
  },
});

export default defineConfig({
  plugins: [
    transformJsxInJs(),
    react(),
  ],

  resolve: {
    alias: {
      components: `${srcPath}/components`,
      pages: `${srcPath}/pages`,
      contextos: `${srcPath}/contextos`,
    },
  },

  server: {
    port: 3000,
    open: true,
  },
});