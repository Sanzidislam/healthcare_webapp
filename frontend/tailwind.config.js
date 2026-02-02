/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'old-paper': '#f4f1ea',
                'old-ink': '#2b2b2b',
                'old-grey': '#6b6b6b',
                'old-border': '#d4d4d4',
            },
            fontFamily: {
                'serif': ['Georgia', 'Cambria', 'Times New Roman', 'serif'],
                'mono': ['Courier New', 'Courier', 'monospace'],
            },
        },
    },
    plugins: [],
}
