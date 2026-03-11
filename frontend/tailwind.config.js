/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: '#0F172A',    // Bleu marine
                secondary: '#1E40AF',  // Bleu
                accent: '#F59E0B',     // Orange/Or
                success: '#10B981',
                danger: '#EF4444',
                background: '#F8FAFC',
                card: '#FFFFFF'
            }
        },
    },
    plugins: [],
}
