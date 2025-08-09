import { resolve } from 'path'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import svgr from 'vite-plugin-svgr'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, process.cwd(), '')
    return {
        plugins: [react(), tailwindcss(), svgr()],
        resolve: {
            alias: {
                '@': resolve(__dirname, 'src'),
                '@assets': resolve(__dirname, 'src/assets')
            }
        },
        server: {
            host: '0.0.0.0',
            port: parseInt(env.PORT || '5173')
            // proxy: {
            //     '/api': {
            //         target: 'https://dev.unretired.co.kr',
            //         changeOrigin: true,
            //         secure: false,
            //         rewrite: (path) => path.replace(/^\/api/, '')
            //     }
            // }
        }
    }
})
