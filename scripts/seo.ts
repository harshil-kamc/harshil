import { mkdir, readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";
import { PROJECTS_DATA as projects } from "../src/data/portfolioData";
import { origin, projectPath, metadata, localImages } from "../src/utils/projectSeo";
import type { Project } from "../src/types/portfolio";

// Preserve the full-size PNG for search and use a smaller texture in the particle field.
await sharp("public/monochrome-noir-portrait.png").resize({ width: 720, withoutEnlargement: true })
  .webp({ quality: 88 }).toFile("dist/portrait-particles.webp");

const template = await readFile("dist/index.html", "utf8");
const escape = (text: string) => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const paths = new Set<string>();
const sitemap: string[] = [];
const links = projects.map(p =>
  `<li><a href="${projectPath(p)}">${escape(p.title)}</a> — ${escape(p.description)}</li>`
).join("\n");

function render(p: Project | null) {
  const m = metadata(p);
  const fields: Record<string, string> = {
    description: m.description, "og:url": m.url, "og:title": m.title,
    "og:description": m.description, "og:image": m.image, "og:image:alt": m.alt,
    "twitter:title": m.title, "twitter:description": m.description,
    "twitter:image": m.image, "twitter:image:alt": m.alt,
  };
  let html = template.replace(/<title>.*?<\/title>/, () => "<title>" + escape(m.title) + "</title>")
    .replace(/<link rel="canonical" href="[^"]+"/, '<link rel="canonical" href="' + m.url + '"')
    .replace(/(<meta (?:name|property)="([^"]+)" content=")[^"]*"/g,
      (raw, prefix, field) => Object.hasOwn(fields, field) ? prefix + escape(fields[field]) + '"' : raw)
    .replace("</head>", () => '<script id="page-schema" type="application/ld+json">' +
      JSON.stringify(m.schema).replaceAll("<", "\\u003c") + "</script>\n</head>");
  if (!p) return html.replace("<!-- PROJECT_LIST -->", () => "<ul>" + links + "</ul>");
  if (m.image !== origin + "/og-image.jpg") {
    html = html.replace(/<meta property="og:image:(width|height)"[^>]*>/g, "");
  }
  const figures = localImages(p).map((src, i) =>
    `<figure><img src="${src}" alt="${escape(p.title)} screenshot ${i+1}" loading="lazy">
    <figcaption>${escape(p.title)} by Harshil Kamchetty · ${escape(p.role || p.category)}</figcaption></figure>`
  ).join("\n");
  return html.replace(/<noscript>[\s\S]*?<\/noscript>/, "")
    .replace(/<main>[\s\S]*?<\/main>/, () => `<main>
    <a href="/">Harshil Kamchetty</a>
    <h1>${escape(p.title)}</h1>
    <p>${escape(p.role || p.category)} · ${escape(p.tags.join(", "))}</p>
    <p>${escape(p.longDescription || p.description)}</p>
    ${figures}
  </main>`);
}

for (const p of [null, ...projects]) {
  const path = p ? projectPath(p) : "/";
  if (paths.has(path) || (p && !/^\/projects\/[a-z0-9-]+\/$/.test(path))) throw Error(path);
  paths.add(path);
  const images = p ? localImages(p) : ["/og-image.jpg", "/monochrome-noir-portrait.png"];
  for (const src of images) {
    const input = "public" + src;
    await sharp(input).metadata();
    if (p) {
      for (const width of [480, 960, 1600]) {
        await sharp(input).resize(width, null, { withoutEnlargement: true })
          .webp({ quality: 86 }).toFile("dist" + src + "." + width + ".webp");
      }
    }
  }
  sitemap.push(`  <url>
    <loc>${origin + path}</loc>
${images.map(src => `    <image:image><image:loc>${origin + escape(src)}</image:loc></image:image>`).join("\n")}
  </url>`);
  await mkdir("dist" + path, { recursive: true });
  await writeFile("dist" + path + "index.html", render(p));
}
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${sitemap.join("\n")}
</urlset>
`;
await writeFile("dist/sitemap.xml", xml);
await writeFile("dist/404.html", template
  .replace(/<title>.*?<\/title>/, "<title>Page not found | Harshil Kamchetty</title>")
  .replace(/<link rel="canonical"[^>]*>/, "")
  .replace(/<meta name="robots"[^>]*>/, '<meta name="robots" content="noindex" />')
  .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, "")
  .replace(/<noscript>[\s\S]*?<\/noscript>/, "")
  .replace(/<main>[\s\S]*?<\/main>/, '<main>Page not found. <a href="/">Home</a></main>'));
console.log("Built", paths.size, "portfolio pages");
