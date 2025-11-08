// ini dibuat manual
module.exports = {
  content: ["./src/**/*.{html,js}"],
  plugins: [require("@tailwindcss/forms")],
  // mengatur tema website
  theme: {
    extend: {
      colors: {
        "brand-blue": "#1DA1F2",
        "brand-green": "#17BF63",
      },
      spacing: {
        128: "32rem", // menambahkan ukuran khusus
        144: "36rem",
      },
      fontFamily: {
        sans: ["Helvetica", "Arial", "sans-serif"],
        serif: ["Georgin", "serif"],
        poppins: ["Poppins", "sans-serif"],
      },
      screens: {
        xs: "475px",
      },
    },
  },
};
