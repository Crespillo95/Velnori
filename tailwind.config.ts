import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0A0A0A",
        ivory: "#F4F0EA",
        sand: "#D7C8B2",
        bronze: "#9A7452",
        fog: "#D9DCE3",
        pine: "#193027"
      },
      fontFamily: {
        sans: [
          "\"Avenir Next\"",
          "\"Plus Jakarta Sans\"",
          "\"Segoe UI\"",
          "sans-serif"
        ],
        display: [
          "\"Iowan Old Style\"",
          "\"Cormorant Garamond\"",
          "\"Baskerville\"",
          "\"Times New Roman\"",
          "serif"
        ]
      },
      boxShadow: {
        panel: "0 24px 80px rgba(10, 10, 10, 0.10)"
      },
      backgroundImage: {
        "hero-radial": "radial-gradient(circle at top, rgba(215, 200, 178, 0.16), transparent 42%)",
        "grain": "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160' fill='none'%3E%3Cg opacity='0.08'%3E%3Ccircle cx='16' cy='16' r='1' fill='%239A7452'/%3E%3Ccircle cx='80' cy='44' r='1' fill='%239A7452'/%3E%3Ccircle cx='120' cy='104' r='1' fill='%239A7452'/%3E%3Ccircle cx='34' cy='110' r='1' fill='%239A7452'/%3E%3Ccircle cx='140' cy='20' r='1' fill='%239A7452'/%3E%3C/g%3E%3C/svg%3E\")"
      }
    }
  },
  plugins: []
};

export default config;
