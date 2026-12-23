import { Page, Resume } from "@/components/ui";
import { ContactForm } from "@/components/client";
import { site } from "@/content/site";
export const metadata = { title: "Contact", description: "Email, phone, GitHub and LinkedIn." };
export default function P() {
  return (<Page title="Contact"><p className="text-muted mb-6">{site.availability}</p><div className="flex flex-wrap gap-3 mb-10">
    <a className="btn primary" href={`mailto:${site.email}`}>Email {site.email}</a><a className="btn" href={`tel:${site.phone.replace(/ /g, "")}`}>Call {site.phone}</a>
    <a className="btn" href={site.github}>GitHub</a><a className="btn" href={site.linkedin}>LinkedIn</a><Resume /></div>
    {process.env.RESEND_API_KEY && process.env.CONTACT_FROM && <ContactForm />}</Page>);
}
