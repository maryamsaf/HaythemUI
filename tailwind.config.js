/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          red: 'var(--red)',
          selection: 'var(--selection-bg)',
          selectionText: 'var(--selection-fg)',
        },
        dark: {
          bg: 'var(--bg-base)',
          surface: 'var(--bg-surface)',
          card: 'var(--bg-card)',
          text: 'var(--text-primary)',
          muted: 'var(--text-muted)',
          divider: 'var(--border-muted)',
        }
      },
      borderRadius: {
        'brand-sm': 'var(--radius-sm)',
        'brand-md': 'var(--radius-md)',
        'brand-pill': 'var(--radius-pill)',
        'brand-full': 'var(--radius-full)',
      }
    },
  },
  plugins: [],
}
