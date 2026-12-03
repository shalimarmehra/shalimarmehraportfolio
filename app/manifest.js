export default function manifest() {
  return {
    name: "Shalimar Mehra — Full-Stack Developer & Explorer",
    short_name: "Shalimar Mehra",
    description:
      "Full-Stack Developer, AI Explorer, and Founder of Dev Dossier based in New Delhi.",
    start_url: "/",
    display: "standalone",
    background_color: "#09090B",
    theme_color: "#111114",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any maskable",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any maskable",
      },
    ],
  };
}
