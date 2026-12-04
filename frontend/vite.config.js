import { defineConfig } from 'vite';

export default defineConfig({
    server: {
        port: 5173,
        strictPort: true,
    },

    optimizeDeps: {
        entries: ['src/main.js']
    },

    build: {
        outDir: '../src/main/resources/static/dist',
        emptyOutDir: true,

        rollupOptions: {
            input: {
                main: 'src/main.js',
                funding: 'src/ts/funding/funding.ts',
                depositEvent: 'src/ts/funding/depositEvent.ts',
                withdrawEvent: 'src/ts/funding/withdrawEvent.ts',
                login: 'src/ts/auth/login.ts',
                register: 'src/ts/auth/register.ts',
                portfolio: 'src/ts/portfolio/portfolio.ts',
                searchEvent: 'src/ts/search/searchEvent.ts',
                buyEvent: 'src/ts/transactions/buyEvent.ts',
                sellEvent: 'src/ts/transactions/sellEvent.ts',
            },
            output: {
                entryFileNames: 'assets/[name].js',
                chunkFileNames: 'assets/[name].js',
                assetFileNames: 'assets/[name][extname]',
            },
        }
    }
});