import type { APIRoute } from "astro";

// Every page under src/pages except the 404 page and non-HTML routes.
const pages = Object.keys(import.meta.glob("./**/*.astro"))
  .filter((file) => !file.endsWith("/404.astro"))
  .map((file) =>
    file
      .replace(/^\.\//, "/")
      .replace(/\.astro$/, "")
      .replace(/\/index$/, "/")
      .replace(/([^/])$/, "$1/"),
  )
  .sort();

export const GET: APIRoute = ({ site }) => {
  const urls = pages
    .map((path) => `  <url><loc>${new URL(path, site).href}</loc></url>`)
    .join("\n");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`,
    { headers: { "Content-Type": "application/xml" } },
  );
};
