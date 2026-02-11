/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand Colors
        'brand-primary': '#6366F1',      // Indigo 500
        'brand-secondary': '#10B981',    // Emerald 500
        'brand-accent': '#F59E0B',       // Amber 500
        'brand-background': '#F8FAFC',   // Slate 50
        'brand-text': '#1E293B',         // Slate 800
        'code-bg': '#1F2937',            // Gray 800
        // Legacy (for backwards compatibility)
        'marketing-blue': '#6366F1',
        'success-green': '#10B981',
        'attention-orange': '#F59E0B',
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
        'mono': ['JetBrains Mono', 'Consolas', 'Monaco', 'monospace'],
      }
    },
  },
  plugins: [],
}