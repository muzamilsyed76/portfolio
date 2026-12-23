# Muzamil Syed portfolio
Next.js, TypeScript, Tailwind CSS. Node 20 or newer.

    npm install
    npm run dev      # http://localhost:3000
    npm run build && npm start

## Folders
app/ pages and API, components/ UI, content/ all your data, public/ images and files.

## Add your files (then rebuild)
- Photo: public/images/profile.jpg (resize to about 800px wide)
- Resume: public/Muzamil_Syed_Resume.pdf (the button appears only when the file exists)
- Screenshots: public/images/projects/, then list them in a project's `shots`: { src: "/images/projects/x.png", alt: "Dashboard" }

## Update content
- New project: add an object in content/projects.ts. Gallery, case study and sitemap update by themselves.
- Certification: add to `certifications` in content/site.ts; put the file in public/certificates/ and set `file`, `verify`.
- Experience, education, skills, contact, availability: content/site.ts
- Article: add to `articles`; the nav link appears automatically.
- New page: create app/name/page.tsx and add the name to `links` in components/client.tsx.

## Contact form
Copy .env.example to .env.local. Set RESEND_API_KEY (resend.com, has a free tier) and CONTACT_FROM (a sender Resend allows). Without them only the email link shows. Rebuild after changing.

## Deploy on Vercel
Push to GitHub, import the repo in Vercel, add the variables from .env.example (NEXT_PUBLIC_SITE_URL = your live URL), deploy.
Custom domain: Project, Settings, Domains, add it, then set the DNS records Vercel shows.

## Troubleshooting
- Button or photo missing: check the exact filename, then rebuild.
- Form missing or failing: check both variables and Resend logs.
- Build error: check Node version, delete node_modules and .next, reinstall.
