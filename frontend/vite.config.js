import { defineConfig } from 'vite';

export default defineConfig({
    server: {
        port: 5173,
        strictPort: true
    },

    optimizeDeps: {
        entries: ['src/main.js']
    },

    build: {
        outDir: '../src/main/resources/static/dist',
        emptyOutDir: true,
        manifest: true,

        rollupOptions: {
            input: 'src/main.js'
        }
    }
});