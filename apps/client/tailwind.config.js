/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                "primary": "#eead2b",
                "primary-dark": "#d49619", // Kept existing
                "background-light": "#f8f7f6",
                "background-dark": "#121212",
                "surface-dark": "#1e1e1e", // Updated
                "surface-highlight": "#2a2a2a", // Added
                "onyx": "#1a1a1a",
                "border-dark": "#3d3220",
                "glass-border": "rgba(255, 255, 255, 0.08)",
                "glass-bg": "rgba(255, 255, 255, 0.03)",
            },
            fontFamily: {
                "display": ["Noto Serif", "serif"], // Updated
                "sans": ["Manrope", "sans-serif"], // Kept existing as sans
                "body": ["Manrope", "sans-serif"],
                "serif": ["Playfair Display", "serif"],
            },
            borderRadius: {
                "DEFAULT": "0.25rem",
                "lg": "0.5rem",
                "xl": "0.75rem",
                "full": "9999px"
            },
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
            }
        },
    },
    plugins: [],
}
