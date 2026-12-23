import { Page } from "@/components/ui";
import { certifications } from "@/content/site";
export const metadata = { title: "Certifications", description: "Completion credentials." };
export default function P() { return <Page title="Certifications"><div className="grid md:grid-cols-2 gap-6">{certifications.map(c => <div key={c.title} className="card"><h2 className="text-xl font-semibold mb-2">{c.title}</h2><p className="text-muted">{c.detail}</p>
  {c.file && <a className="btn mt-4 mr-3" href={c.file}>View certificate</a>}{c.verify && <a className="btn mt-4" href={c.verify}>Verify</a>}</div>)}</div></Page>; }
