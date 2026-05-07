/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      animation: {
        fadeIn: "fadeIn 1s ease-in-out",
        "spin-slow": "spin 6s linear infinite",
        "star-sweep": "starSweep 2.5s linear infinite"
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" }
        },
        starSweep: {
          "0%": { left: "-50%" },
          "100%": { left: "150%" }
        }
      }
    },
  },
  plugins: [],
};
