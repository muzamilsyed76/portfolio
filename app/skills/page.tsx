import { Page, Tags } from "@/components/ui";
import { skills } from "@/content/site";
export const metadata = { title: "Skills", description: "Programming, backend, machine learning and data skills." };
export default function P() { return <Page title="Skills and technologies"><div className="grid md:grid-cols-2 gap-6">{Object.entries(skills).map(([k, v]) => <div key={k} className="card"><h2 className="text-xl font-semibold mb-4">{k}</h2><Tags items={v} /></div>)}</div></Page>; }
