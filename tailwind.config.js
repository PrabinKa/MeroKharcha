/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./App.tsx", "./components/**/*.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#eff6ff",
          100: "#dbeafe",
          500: "#3b82f6",
          600: "#2563eb",
          900: "#1e3a8a",
        },
        neutral: {
          50: "#f9fafb",
          100: "#f3f4f6",
          500: "#6b7280",
          900: "#111827",
        },
        danger: "#ef4444",
        success: "#22c55e",
        warning: "#f59e0b",
      },
      screens: {
        xs: '320px',   // Small phones
        sm: '480px',   // Large phones, small tablets
        md: '768px',   // Tablets, phone landscape
        lg: '1024px',  // Desktop, large tablets
        xl: '1280px',  // Large desktop
      },
    },
  },
  plugins: [],
}

