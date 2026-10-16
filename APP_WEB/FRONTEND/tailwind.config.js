/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sidebar: '#1E293B', // dark slate
        primary: '#3B82F6', // blue
        danger: '#EF4444', // red
        warning: '#F59E0B', // amber
        success: '#10B981', // emerald
      }
    },
  },
  plugins: [],
}
