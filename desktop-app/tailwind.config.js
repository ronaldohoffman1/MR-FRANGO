/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: '#FF4D00', // Vermelho Mr. Frango
                'primary-hover': '#E64500',
                secondary: '#FFB800', // Amarelo/Dourado
                dark: '#0F0F0F',
                'card-bg': '#1A1A1A',
                glass: 'rgba(255, 255, 255, 0.05)',
            },
            fontFamily: {
                sans: ['Outfit', 'sans-serif'],
                display: ['Bebas Neue', 'sans-serif'],
                body: ['Montserrat', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
