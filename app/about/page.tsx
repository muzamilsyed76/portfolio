import { Page, Resume, Timeline, has } from "@/components/ui";
import { education, experience, site } from "@/content/site";
export const metadata = { title: "About", description: "Background, education and goals of Muzamil Syed." };
export default function P() {
  return (<Page title="About me"><div className="grid md:grid-cols-3 gap-10 mb-12">
    <div className="md:col-span-2 space-y-4 text-lg"><p>{site.intro}</p><p>My technical interests are software development, AI/ML and data science.</p><p>{site.goal}</p><Resume /></div>
    {has(site.photo) && <img src={site.photo} alt={`Portrait of ${site.name}`} className="rounded-2xl border border-line" />}</div>
    <h2 className="text-2xl font-semibold mb-5">Education</h2><Timeline items={education} />
    <h2 className="text-2xl font-semibold mb-5">Career journey</h2><Timeline items={experience.map(({ points, ...e }) => e)} /></Page>);
}
