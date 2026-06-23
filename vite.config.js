import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The design-system screens use the classic global-React style (`React.useState`,
// `window.PQIcons`, …) rather than importing React. We still use the automatic
// JSX runtime for the actual JSX transform; globals.js provides `window.React`
// for the runtime hook calls inside those screens.
export default defineConfig({
  plugins: [
    react({
      // Process the .jsx screen/component sources (default include already
      // covers .jsx, listed here for clarity).
      include: [/\.jsx?$/],
    }),
  ],
});
