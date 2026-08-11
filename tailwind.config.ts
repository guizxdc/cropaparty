import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#08070a",
          soft: "#100d12",
          card: "#151016",
        },
        gold: {
          50: "#faf3d9",
          100: "#f3e3ab",
          200: "#ecd27d",
          300: "#e4c04f",
          400: "#d9ab2e",
          DEFAULT: "#c99a2e",
          600: "#a87c1f",
          700: "#7d5b16",
        },
        bone: "#f3ede2",
        smoke: "#3a3540",
      },
      fontFamily: {
        display: ["var(--font-anton)", "sans-serif"],
        body: ["var(--font-manrope)", "sans-serif"],
      },
      boxShadow: {
        goldGlow: "0 0 40px -8px rgba(201,154,46,0.55)",
        goldGlowLg: "0 0 80px -12px rgba(201,154,46,0.45)",
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #f3e3ab 0%, #c99a2e 45%, #7d5b16 100%)",
        "radial-fade": "radial-gradient(circle at 50% 0%, rgba(201,154,46,0.18), transparent 60%)",
      },
      keyframes: {
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 20px -4px rgba(201,154,46,0.5)" },
          "50%": { boxShadow: "0 0 40px 4px rgba(201,154,46,0.75)" },
        },
        drift: {
          "0%": { transform: "translateX(0) translateY(0)", opacity: "0" },
          "10%": { opacity: "0.5" },
          "90%": { opacity: "0.3" },
          "100%": { transform: "translateX(30px) translateY(-120px)", opacity: "0" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        floatSlow: "floatSlow 6s ease-in-out infinite",
        pulseGlow: "pulseGlow 2.4s ease-in-out infinite",
        drift: "drift 8s ease-in infinite",
        fadeUp: "fadeUp 0.7s cubic-bezier(0.16,1,0.3,1) both",
      },
    },
  },
  plugins: [],
};
export default config;
