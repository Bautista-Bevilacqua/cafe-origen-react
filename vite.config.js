import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  build: {
    rolldownOptions: {
      output: {
        // Firebase cambia menos que la app: en archivos aparte, el navegador lo guarda en caché.
        codeSplitting: {
          groups: [
            { name: 'firestore', test: /node_modules[\\/]@firebase[\\/]firestore/, priority: 2 },
            { name: 'firebase', test: /node_modules[\\/]@?firebase/, priority: 1 },
          ],
        },
      },
    },
  },
})
