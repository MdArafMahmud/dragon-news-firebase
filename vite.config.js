import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
   optimizeDeps: {
    include: ['react-fast-marquee'],
  },
  ssr: {
    noExternal: ['react-fast-marquee'],
  },
});


// export default defineConfig({
//   optimizeDeps: {
//     include: ['react-fast-marquee'],
//   },
//   ssr: {
//     noExternal: ['react-fast-marquee'],
//   },
// });