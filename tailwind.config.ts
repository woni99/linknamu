import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "Pretendard Variable",
          "Pretendard",
          "-apple-system",
          "BlinkMacSystemFont",
          "Apple SD Gothic Neo",
          "Malgun Gothic",
          "sans-serif",
        ],
      },
      // 카페 톤 팔레트: 크림 → 라테 → 캐러멜 → 에스프레소
      colors: {
        cafe: {
          cream: "#f7efe6",
          latte: "#e9d8c4",
          mocha: "#c8a688",
          caramel: "#9a6b47",
          roast: "#6b4a36",
          espresso: "#3a2a21",
          bean: "#211813",
        },
      },
    },
  },
  plugins: [],
};

export default config;
