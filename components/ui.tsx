import Link from "next/link";
import { existsSync } from "fs";
import { join } from "path";
import { site } from "@/content/site";
import type { Project } from "@/content/projects";
export const has = (p: string) => existsSync(join(process.cwd(), "public", p));
export const Page = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="wrap py-16"><h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-10">{title}</h1>{children}</div>);
export const Section = ({ title, href, children }: { title: string; href?: string; children: React.ReactNode }) => (
  <section className="wrap py-14 border-t border-line"><div className="flex justify-between items-baseline mb-6"><h2 className="text-2xl md:text-3xl font-semibold">{title}</h2>
  {href && <Link href={href} className="text-accent">View all</Link>}</div>{children}</section>);
export const Resume = () => has(site.resume) ? <a className="btn" href={site.resume} download>Download resume</a> : null;
export const Tags = ({ items }: { items: string[] }) => <ul className="flex flex-wrap gap-2">{items.map(t => <li key={t} className="tag">{t}</li>)}</ul>;
export const Timeline = ({ items }: { items: { title: string; place: string; period: string; points?: string[]; note?: string }[] }) => (
  <ol className="border-l border-line">{items.map(i => <li key={i.title} className="pl-6 pb-8">
    <h3 className="text-xl font-semibold">{i.title}</h3><p className="text-muted">{i.place}, {i.period}</p>{i.note && <p>{i.note}</p>}
    {i.points && <details open className="mt-2"><summary className="text-accent cursor-pointer">Responsibilities</summary><ul className="list-disc pl-5 mt-2 text-muted">{i.points.map(p => <li key={p}>{p}</li>)}</ul></details>}
  </li>)}</ol>);
export const Card = ({ p }: { p: Project }) => (
  <article className="card">
    {p.shots[0] && <img src={p.shots[0].src} alt={p.shots[0].alt} loading="lazy" className="rounded-lg mb-4 aspect-video object-cover w-full" />}
    <h3 className="text-2xl font-semibold mb-2">{p.title}</h3><p className="text-muted mb-4">{p.summary}</p><Tags items={p.tech} />
    <div className="flex flex-wrap gap-3 mt-5"><Link className="btn primary" href={`/projects/${p.slug}`}>View case study</Link>
    <a className="btn" href={p.github}>GitHub</a>{p.demo && <a className="btn" href={p.demo}>Live demo</a>}</div>
  </article>);
