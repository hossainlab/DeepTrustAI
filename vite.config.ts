import path from 'path';
import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  const isProduction = mode === 'production';
  
  return {
    // Build optimizations
    build: {
      outDir: 'dist',
      sourcemap: !isProduction,
      minify: isProduction ? 'esbuild' : false,
      target: 'es2015',
      rollupOptions: {
        output: {
          manualChunks: {
            'react': ['react', 'react-dom'],
            'vendor': ['@google/genai']
          }
        }
      }
    },
    
    // Performance optimizations
    optimizeDeps: {
      include: ['react', 'react-dom', '@google/genai']
    },
    
    // Environment variable handling - no need to redefine VITE_ variables
    // Vite automatically handles VITE_ prefixed variables
    
    // Path resolution
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      }
    },
    
    // Server configuration for development
    server: {
      port: 5173,
      host: true,
      open: true
    },
    
    // Preview configuration
    preview: {
      port: 4173,
      host: true
    }
  };
});
