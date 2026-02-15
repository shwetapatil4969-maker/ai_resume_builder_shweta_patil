/** @type {import('tailwindcss').Config} */
// Trivial change to trigger Tailwind refresh
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {},
    },
    plugins: [],
}
