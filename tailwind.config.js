module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./lib/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        shell: "#0b0f1a",
        accent: "#22c55e",
        signal: "#60a5fa",
        ink: "#e5eefb",
      },
      boxShadow: {
        halo: "0 20px 80px rgba(34, 197, 94, 0.18)",
        panel: "0 12px 40px rgba(8, 15, 30, 0.35)",
      },
      backgroundImage: {
        mesh: "radial-gradient(circle at top, rgba(96, 165, 250, 0.18), transparent 30%), radial-gradient(circle at 80% 10%, rgba(34, 197, 94, 0.16), transparent 24%), linear-gradient(135deg, #0f172a 0%, #020617 100%)",
      },
      maxWidth: {
        site: "1200px",
      },
    },
  },
  plugins: [],
};
