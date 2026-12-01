import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, type Plugin} from 'vite';

// The ThreeUI Temple Night renderer is authored against Three.js r149
// (outputEncoding / sRGBEncoding). Resolve its `three` import to the pinned
// r149 copy while the rest of the app keeps the current `three` version.
const templeNightThree = (): Plugin => ({
  name: 'temple-night-three-r149',
  enforce: 'pre',
  async resolveId(source, importer, options) {
    if (source === 'three' && importer && importer.replace(/\\/g, '/').includes('/src/shaders/temple-night/')) {
      return this.resolve('three-r149', importer, {...options, skipSelf: true});
    }
    return null;
  },
});

export default defineConfig(() => {
  return {
    plugins: [templeNightThree(), react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
