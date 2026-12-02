/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // One typeface across the whole site. `font-mono` is reserved for
      // machine identifiers (record IDs, citation tags) so that it always
      // signals "system data" rather than being used for style.
      fontFamily: {
        sans: [
          '-apple-system', 'BlinkMacSystemFont', "'Segoe UI'", 'Roboto',
          "'Helvetica Neue'", 'sans-serif',
        ],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
      },
      // Brand colours live in CSS variables (see app/globals.css) so the
      // whole palette can be changed in one place.
      colors: {
        accent: 'rgb(var(--accent) / <alpha-value>)',
        canvas: 'rgb(var(--canvas) / <alpha-value>)',
        surface: 'rgb(var(--surface) / <alpha-value>)',
      },
    },
  },
  plugins: [],
}
