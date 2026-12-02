import tailwindcss from '@tailwindcss/vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    tailwindcss(),
    react(),
    babel({ presets: [reactCompilerPreset()] })
  ],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'react-vendor', test: /node_modules[\\/](react|react-dom|react-router-dom|react-router)[\\/]/ },
            { name: 'animation-vendor', test: /node_modules[\\/](gsap|framer-motion|motion-dom|motion-utils)[\\/]/ },
            { name: 'ui-vendor', test: /node_modules[\\/](lucide-react|react-countup|react-intersection-observer)[\\/]/ },
          ],
        },
      },
    },
  },
})
