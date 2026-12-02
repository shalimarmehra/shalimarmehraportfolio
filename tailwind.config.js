/** @type {import('tailwindcss').Config} */
const withOpacity =
  (cssRgbVar) =>
  ({ opacityVariable, opacityValue }) => {
    if (opacityValue !== undefined) {
      return `rgba(var(${cssRgbVar}), ${opacityValue})`;
    }
    if (opacityVariable !== undefined) {
      return `rgba(var(${cssRgbVar}), var(${opacityVariable}, 1))`;
    }
    return `rgb(var(${cssRgbVar}))`;
  };

module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      screens: {
        xs: "480px",
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        cream: "#FAF8F5",
        ivory: "#F5F0EB",
        charcoal: "#2D2D2D",
        crimson: {
          DEFAULT: withOpacity("--accent-primary-rgb"),
          dark: withOpacity("--accent-secondary-rgb"),
          light: "var(--accent-light)",
          50: "var(--accent-50)",
        },
        ink: "#1A1A1A",
        warm: {
          gray: {
            50: "#FAF8F5",
            100: "#F5F0EB",
            200: "#E5E1DC",
            300: "#D4CFC8",
            400: "#B0ACA6",
            500: "#6B7280",
            600: "#4B5563",
          },
        },
      },
      fontFamily: {
        serif: ["Playfair Display", "Georgia", "Times New Roman", "serif"],
        sans: ["Plus Jakarta Sans", "-apple-system", "sans-serif"],
      },
      boxShadow: {
        xs: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
        "2xs": "0 1px 1px 0 rgba(0, 0, 0, 0.04)",
      },
      dropShadow: {
        xs: "0 1px 1px rgba(0, 0, 0, 0.08)",
      },
      backdropBlur: {
        xs: "2px",
      },
      animation: {
        "reveal-up": "revealUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "fade-in": "fadeIn 0.6s ease forwards",
        "slide-left": "slideInLeft 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "slide-right":
          "slideInRight 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards",
      },
      keyframes: {
        revealUp: {
          "0%": { opacity: "0", transform: "translateY(40px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideInLeft: {
          "0%": { opacity: "0", transform: "translateX(-30px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        slideInRight: {
          "0%": { opacity: "0", transform: "translateX(30px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
      },
    },
  },
  plugins: [],
};
