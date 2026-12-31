
import { defineConfig, transformWithOxc, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

const srcPath = fileURLToPath(new URL('./src', import.meta.url));

const transformJsxInJs = (): Plugin => ({
    name: 'transform-jsx-in-js',
    enforce: 'pre',

    transform(code, id) {
        const filePath = id.split('?')[0];

        if (!filePath.endsWith('.js')) {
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
