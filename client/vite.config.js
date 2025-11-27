import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Ensure you import your Tailwind CSS (e.g. import './index.css') in your React entry (main.jsx or main.tsx)
// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
})
