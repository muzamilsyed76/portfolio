import { projects } from "@/content/projects";
export default function sitemap() { const b = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  return ["", "/about", "/skills", "/experience", "/projects", "/certifications", "/contact", ...projects.map(p => `/projects/${p.slug}`)].map(u => ({ url: b + u })); }
