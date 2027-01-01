import type { Project } from "../types/portfolio";
import { PROJECTS_DATA } from "../data/portfolioData";

export const origin = "https://harshil.is-a.dev";
export const homeTitle = "Harshil Kamchetty | Full-Stack Developer & CSIT Student";
export const homeDescription = "Explore Harshil Kamchetty’s full-stack projects, AI applications, WebGL experiments and hackathon achievements at MVSR Engineering College in Hyderabad.";
export const projectPath = (p: Project) => "/projects/" + p.id.replace(/^proj-/, "") + "/";
export function currentProject() {
  const path = location.pathname.replace(/\/+$/, "") + "/";
  return PROJECTS_DATA.find(p => projectPath(p) === path) ?? null;
}

export function localImages(p: Project) {
  return [...new Set([p.imageUrl, ...(p.screenshots ?? [])])]
    .filter((url): url is string => !!url?.startsWith("/projects/"));
}

export function responsiveSources(url: string) {
  if (!url.startsWith("/projects/") || !import.meta.env?.PROD) return undefined;
  return [480, 960, 1600].map(w => url + "." + w + ".webp " + w + "w").join(", ");
}

export function metadata(p: Project | null) {
  const url = origin + (p ? projectPath(p) : "/");
  const title = p ? p.title + " | Harshil Kamchetty" : homeTitle;
  const description = p ? p.description + " Project by Harshil Kamchetty." : homeDescription;
  const images = p ? localImages(p) : ["/og-image.jpg", "/monochrome-noir-portrait.png"];
  const image = origin + (images[0] || "/og-image.jpg");
  const alt = p && images.length ? p.title + " project by Harshil Kamchetty" : "Harshil Kamchetty’s developer portfolio";
  const person = { "@id": origin + "/#person" };
  const schema = {
    "@context": "https://schema.org",
    "@type": p ? "WebPage" : "ProfilePage",
    "@id": url + "#page", url, name: title, description,
    isPartOf: { "@id": origin + "/#website" },
    mainEntity: p ? {
      "@type": "CreativeWork", name: p.title, url, description: p.description,
      contributor: person, keywords: p.tags, image: images.map(src => origin + src)
    } : person,
    primaryImageOfPage: { "@type": "ImageObject", contentUrl: image, caption: alt },
    image: images.map(src => origin + src)
  };
  return { url, title, description, image, alt, schema };
}
