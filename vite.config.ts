
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    VitePWA({
      registerType: 'autoUpdate',
      // The generateSW strategy is used by default as requested.
      manifest: {
        name: 'OmniStore Iraq',
        short_name: 'OmniStore',
        theme_color: '#1e293b',
        icons: [
          {
            src: 'https://via.placeholder.com/192x192/4f46e5/ffffff?text=Omni',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'https://via.placeholder.com/512x512/4f46e5/ffffff?text=OmniStore',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    })
  ]
});
