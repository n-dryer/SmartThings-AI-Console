/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'dark-navy': 'var(--bg-primary)',
        'panel-navy': 'var(--bg-panel)',
        'text-cream': 'var(--text-primary)',
        'muted': 'var(--text-muted)',
        'accent-blue': 'var(--accent-primary)',
      }
    },
  },
  plugins: [],
}
