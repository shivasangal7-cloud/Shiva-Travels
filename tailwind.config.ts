import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: { extend: { colors: { pine: "#173f35", saffron: "#e8a84a", mist: "#f4f7f4" } } },
  plugins: []
};
export default config;
