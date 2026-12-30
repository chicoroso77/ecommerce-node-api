import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    exclude: ['**/dist/**', '**/node_modules/**'],
      /* for exemple, use global to avoid globals imports (describe, test, expect...) */
      // globals: true,
  },
})
