import { notFound } from "next/navigation";
import { Page, Tags } from "@/components/ui";
import { projects } from "@/content/projects";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props) { const { slug } = await params; const p = projects.find(x => x.slug === slug); return { title: p?.title, description: p?.summary }; }
export default async function P({ params }: Props) {
  const { slug } = await params; const p = projects.find(x => x.slug === slug); if (!p) notFound();
  const list = (h: string, v: string[]) => v.length > 0 && <><h2>{h}</h2><ul>{v.map(i => <li key={i}>{i}</li>)}</ul></>;
  return (<Page title={p.title}><div className="max-w-3xl [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:mt-10 [&_h2]:mb-3 [&_ul]:list-disc [&_ul]:pl-5">
    <p className="text-lg text-muted">{p.summary}</p>
    <h2>Problem</h2><p>{p.problem}</p><h2>Solution</h2><p>{p.solution}</p>{list("Key features", p.features)}
    <h2>Technology stack</h2><Tags items={p.tech} /><h2>Architecture</h2><p>{p.architecture}</p>{list("Workflow", p.workflow)}
    {p.shots.length > 0 && <><h2>Screenshots</h2>{p.shots.map(s => <a key={s.src} href={s.src} target="_blank"><img src={s.src} alt={s.alt} loading="lazy" className="rounded-lg mb-4" /></a>)}</>}
    {list("Challenges and learning", p.learning)}{list("Limitations and future improvements", p.limits)}
    <div className="flex gap-3 mt-10"><a className="btn primary" href={p.github}>GitHub repository</a>{p.demo && <a className="btn" href={p.demo}>Live demo</a>}</div></div></Page>);
}
