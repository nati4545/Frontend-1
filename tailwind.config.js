/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                "primary": "#13ec13",
                "primary-hover": "#0fb80f",
                "background-light": "#f6f8f6",
                "background-dark": "#102210",
                "surface-dark": "#1a2e1a",
                "surface-darker": "#141f14",
                "card-dark": "#161e16",
                "input-bg": "#1c271c",
                "border-color": "#3b543b",
                "text-main": "#ffffff",
                "text-muted": "#9db99d",
                "input-dark": "#162016",
                "border-dark": "#2d3e2d",
                "text-secondary": "#9db99d"
            },
            fontFamily: {
                "display": ["Work Sans", "sans-serif"],
                "body": ["Work Sans", "sans-serif"]
            },
            borderRadius: {
                "xl": "0.75rem",
                "2xl": "1rem",
            },
        },
    },
    plugins: [
        require('@tailwindcss/forms'),
    ],
}
