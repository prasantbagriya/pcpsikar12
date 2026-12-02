import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

// The public landing page has its own stylesheet. Restricting Tailwind's scan
// to its actual components prevents admin, editor, and dashboard utilities from
// being shipped to first-time homepage visitors.
export default {
    darkMode: 'class',
    content: [
        './resources/views/home.blade.php',
        './resources/js/Pages/**/*.{jsx,tsx,js,ts}',
        './resources/js/Pages/HomeComponents/**/*.{jsx,tsx,js,ts}',
        './resources/js/NextComponents/**/*.{jsx,tsx,js,ts}',
        './resources/js/Components/**/*.{jsx,tsx,js,ts}',
    ],
    theme: {
        extend: {
            colors: {
                brand: {
                    orange: '#FFCC00',
                    'orange-hover': '#E6B800',
                    navy: '#280063',
                    'navy-hover': '#360082',
                    purple: '#280063',
                    'purple-dark': '#1b0045',
                    'purple-hover': '#360082',
                    lavender: '#D8CCFC',
                    'lavender-light': '#E0DCFF',
                    crimson: '#990100',
                    gold: '#FFCC00',
                    'gold-hover': '#E6B800',
                },
            },
            fontFamily: {
                sans: ['Outfit', ...defaultTheme.fontFamily.sans],
            },
        },
    },
    plugins: [forms],
};
