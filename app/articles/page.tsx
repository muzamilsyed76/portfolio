import { Page } from "@/components/ui";
import { articles } from "@/content/site";
export const metadata = { title: "Articles", description: "Technical articles and learning." };
export default function P() { return <Page title="Articles and learning">{articles.length === 0 ? <p className="text-muted">No articles published yet.</p> : <ul>{articles.map(a => <li key={a.url} className="mb-4"><a className="text-accent" href={a.url}>{a.title}</a> <span className="text-muted">{a.category}, {a.date}</span></li>)}</ul>}</Page>; }
