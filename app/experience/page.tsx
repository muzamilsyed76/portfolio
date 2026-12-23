import { Page, Timeline } from "@/components/ui";
import { experience } from "@/content/site";
export const metadata = { title: "Experience", description: "IT and data science internships." };
export default function P() { return <Page title="Experience"><Timeline items={experience} /></Page>; }
