import vue from '@vitejs/plugin-vue';
import { resolve } from 'path';
import { defineConfig } from 'vite';
import { nodePolyfills } from 'vite-plugin-node-polyfills';
// https://vitejs.dev/config/
export default defineConfig({
    plugins: [
        vue(),
        nodePolyfills({
            include: ['buffer', 'stream', 'util', 'crypto'],
            globals: {
                Buffer: true,
                global: true,
                process: true
            }
        })
    ],
    resolve: {
        alias: {
            '@': resolve(__dirname, 'src')
        }
    },
    build: {
        target: 'esnext',
        outDir: 'dist',
        sourcemap: true
    }
});
