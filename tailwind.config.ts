import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                eco: {
                    50: '#e6f7f5',
                    100: '#b3e8e0',
                    200: '#80d9cb',
                    300: '#4dcab6',
                    400: '#1abba1',
                    500: '#00a88e',
                    600: '#008f77',
                    700: '#007660',
                    800: '#005d49',
                    900: '#004432',
                },
                impact: {
                    gold: '#FFD700',
                    silver: '#C0C0C0',
                    bronze: '#CD7F32',
                }
            },
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
                'eco-gradient': 'linear-gradient(135deg, #00a88e 0%, #1abba1 100%)',
            },
            animation: {
                'float': 'float 3s ease-in-out infinite',
                'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'glow': 'glow 2s ease-in-out infinite alternate',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-20px)' },
                },
                glow: {
                    '0%': { boxShadow: '0 0 5px #00a88e, 0 0 10px #00a88e' },
                    '100%': { boxShadow: '0 0 10px #00a88e, 0 0 20px #00a88e, 0 0 30px #00a88e' },
                }
            }
        },
    },
    plugins: [],
};
export default config;
