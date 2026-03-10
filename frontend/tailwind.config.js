/** @type {import('tailwindcss').Config} */
export const content = ["./src/**/*.{js,jsx,ts,tsx}"];
export const theme = {
    extend: {
        colors: {
            primary: "#FFB6C1", // Light Pink
            secondary: "#FFDAB9", // Peach
            accent: "#f87171", // Rose/Lily accent
            softBg: "#F9F9F9", // Off-white
        },
        fontFamily: {
            cairo: ['Cairo', 'sans-serif'],
            Tarawa: ['Tarawa', 'sans-serif'],
        },
    },
};
export const plugins = [];