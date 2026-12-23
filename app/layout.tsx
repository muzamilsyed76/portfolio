import "@fontsource-variable/manrope";
import "./globals.css";
import type { Metadata } from "next";
import { Nav } from "@/components/client";
import { site } from "@/content/site";
export const metadata: Metadata = { metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: { default: site.name, template: `%s | ${site.name}` }, description: site.intro, openGraph: { title: site.name, description: site.headline, type: "website" } };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body><Nav /><main>{children}</main>
    <footer className="border-t border-line"><div className="wrap py-8 flex flex-wrap gap-5 text-muted"><span>© {new Date().getFullYear()} {site.name}</span>
    <a href={site.github}>GitHub</a><a href={site.linkedin}>LinkedIn</a><a href={`mailto:${site.email}`}>Email</a></div></footer></body></html>);
}
