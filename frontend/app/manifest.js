export default function manifest() {
  return {
    name: "Matrix Industries",
    short_name: "Matrix",
    description:
      "Engineering & Industrial Solutions",
    start_url: "/",
    display: "standalone",
    background_color: "#000000",
    theme_color: "#22c55e",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}