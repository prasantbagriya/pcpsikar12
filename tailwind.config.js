import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    darkMode: 'class',
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.{js,jsx,ts,tsx}',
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
            typography: {
                DEFAULT: {
                    css: {
                        h1: { marginTop: '1.5em', marginBottom: '0.5em' },
                        h2: { marginTop: '1.25em', marginBottom: '0.5em' },
                        h3: { marginTop: '1em', marginBottom: '0.5em' },
                        p: { marginTop: '0.5em', marginBottom: '0.75em' },
                    },
                },
                lg: {
                    css: {
                        h1: { marginTop: '1.5em', marginBottom: '0.5em' },
                        h2: { marginTop: '1.25em', marginBottom: '0.5em' },
                        h3: { marginTop: '1em', marginBottom: '0.5em' },
                        p: { marginTop: '0.5em', marginBottom: '0.75em' },
                    },
                },
            },
        },
    },

    plugins: [
        forms,
        require('@tailwindcss/typography'),
    ],
};
