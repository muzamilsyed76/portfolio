import { Card, Page } from "@/components/ui";
import { Filter } from "@/components/client";
import { projects } from "@/content/projects";
export const metadata = { title: "Projects", description: "Software, machine learning and data projects." };
export default function P() { return <Page title="Projects"><Filter cats={projects.map(p => p.categories)} items={projects.map(p => <Card key={p.slug} p={p} />)} /></Page>; }
