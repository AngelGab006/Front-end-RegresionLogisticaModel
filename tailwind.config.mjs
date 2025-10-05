/** @type {import('tailwindcss').Config} */
export default {
    content: [
        // 🚨 VITAL: Asegúrate de que esta línea esté correcta para encontrar 
        // TODOS tus archivos .astro
        './src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}', 
    ],
    theme: {
        extend: {
            colors: {
                // Tus colores personalizados son válidos, pero solo se generarán
                // si se encuentran las clases en los archivos listados en 'content'.
                'hospital-dark-blue': '#1D4C6C', 
                'hospital-mint': '#5AB8A9',      
                'hospital-teal': '#2A737D',      
            },
            // ...
        }
    },
    plugins: [],
}