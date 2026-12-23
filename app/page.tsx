import Link from "next/link";
import { Network } from "@/components/client";
import { Card, Resume, Section, Tags, Timeline } from "@/components/ui";
import { education, experience, site, skills } from "@/content/site";
import { projects } from "@/content/projects";
export default function Home() {
  return (<>
    <div className="wrap grid md:grid-cols-2 gap-10 items-center py-16 md:min-h-[80vh]">
      <div><p className="text-xl text-accent mb-3">{site.name}</p><h1 className="text-5xl lg:text-7xl font-bold tracking-tight mb-5">{site.headline}</h1><p className="text-muted text-lg mb-8">{site.roles}</p>
        <div className="flex flex-wrap gap-3"><Link className="btn primary" href="/projects">View projects</Link><Link className="btn" href="/contact">Contact me</Link><Resume /></div>
        <div className="flex gap-5 mt-6 text-muted"><a href={site.github}>GitHub</a><a href={site.linkedin}>LinkedIn</a><a href={`mailto:${site.email}`}>Email</a></div></div>
      <Network /></div>
    <Section title="About me" href="/about"><p className="max-w-2xl text-muted text-lg">{site.intro}</p></Section>
    <Section title="Featured projects" href="/projects"><div className="grid md:grid-cols-2 gap-6">{projects.slice(0, 2).map(p => <Card key={p.slug} p={p} />)}</div></Section>
    <Section title="Technical skills" href="/skills"><Tags items={Object.values(skills).flat().slice(0, 12)} /></Section>
    <Section title="Experience" href="/experience"><Timeline items={experience.map(({ points, ...e }) => e)} /></Section>
    <Section title="Education"><Timeline items={education} /></Section>
    <Section title="Let’s work together"><p className="text-muted mb-5">{site.availability}</p><Link className="btn primary" href="/contact">Contact me</Link></Section>
  </>);
}
