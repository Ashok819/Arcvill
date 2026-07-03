/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        base: "#0A0A0A",
        surface: "#0F0F0F",
        card: "#161616",
        line: "#232323",
        gold: {
          DEFAULT: "#C8A04A",
          light: "#E0C27E",
          dark: "#8F7132",
        },
        ink: {
          primary: "#FFFFFF",
          secondary: "#B5B5B5",
          muted: "#7A7A7A",
        },
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Manrope'", "sans-serif"],
      },
      letterSpacing: {
        widest2: "0.35em",
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #E0C27E 0%, #C8A04A 50%, #8F7132 100%)",
        "fade-base": "linear-gradient(180deg, rgba(10,10,10,0) 0%, rgba(10,10,10,0.85) 70%, #0A0A0A 100%)",
      },
      boxShadow: {
        gold: "0 8px 40px -10px rgba(200,160,74,0.35)",
        card: "0 10px 40px -15px rgba(0,0,0,0.6)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        pulseSlow: {
          "0%,100%": { opacity: "0.4" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        marquee: "marquee 30s linear infinite",
        pulseSlow: "pulseSlow 2.5s ease-in-out infinite",
      },
      maxWidth: {
        content: "1440px",
      },
    },
  },
  plugins: [],
};
