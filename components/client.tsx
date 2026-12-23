"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { articles, site } from "@/content/site";
export function Nav() {
  const path = usePathname(); const [open, setOpen] = useState(false);
  const links = ["Home","About","Skills","Experience","Projects","Certifications", ...(articles.length ? ["Articles"] : []), "Contact"];
  return (<header className="border-b border-line sticky top-0 bg-black z-10"><nav className="wrap flex flex-wrap justify-between items-center py-4">
    <Link href="/" className="font-bold text-lg">{site.name}</Link>
    <button className="md:hidden btn" aria-expanded={open} onClick={() => setOpen(!open)}>Menu</button>
    <ul className={`${open ? "flex" : "hidden"} md:flex flex-col md:flex-row gap-4 md:gap-6 w-full md:w-auto pt-4 md:pt-0`}>
      {links.map(l => { const h = l === "Home" ? "/" : `/${l.toLowerCase()}`; const on = h === "/" ? path === h : path.startsWith(h);
        return <li key={l}><Link href={h} onClick={() => setOpen(false)} aria-current={on ? "page" : undefined} className={on ? "text-accent" : "text-muted"}>{l}</Link></li>; })}
    </ul></nav></header>);
}
export function Network() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!, x = c.getContext("2d")!; c.width = c.height = 600;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pts = Array.from({ length: 110 }, (_, i) => { const y = 1 - (i / 109) * 2, r = Math.sqrt(1 - y * y), a = i * 2.4; return [r * Math.cos(a), y, r * Math.sin(a)]; });
    let t = 0, id = 0;
    const draw = () => {
      x.clearRect(0, 0, 600, 600); t += 0.002;
      const q = pts.map(([px, py, pz]) => { const X = px * Math.cos(t) - pz * Math.sin(t), Z = px * Math.sin(t) + pz * Math.cos(t), s = 230 + Z * 40; return [300 + X * s, 300 + py * s, (Z + 1.4) / 2.4]; });
      q.forEach((a, i) => { q.slice(i + 1).forEach(b => { if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 75) { x.strokeStyle = `rgba(16,185,129,${a[2] * 0.3})`; x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(b[0], b[1]); x.stroke(); } });
        x.fillStyle = `rgba(110,231,183,${a[2]})`; x.beginPath(); x.arc(a[0], a[1], 1 + a[2] * 2, 0, 7); x.fill(); });
      if (!still) id = requestAnimationFrame(draw);
    };
    draw(); return () => cancelAnimationFrame(id);
  }, []);
  return <canvas ref={ref} aria-hidden className="w-full max-w-lg mx-auto aspect-square" />;
}
export function Filter({ cats, items }: { cats: string[][]; items: React.ReactNode[] }) {
  const [f, set] = useState("All");
  return (<><div className="flex flex-wrap gap-2 mb-8">{["All","Software Development","AI/ML","Data Science"].map(c =>
    <button key={c} className={`btn ${f === c ? "primary" : ""}`} aria-pressed={f === c} onClick={() => set(c)}>{c}</button>)}</div>
    <div className="grid md:grid-cols-2 gap-6">{items.map((n, i) => (f === "All" || cats[i].includes(f)) && <div key={i}>{n}</div>)}</div></>);
}
export function ContactForm() {
  const [msg, set] = useState(""); const [busy, setBusy] = useState(false);
  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const form = e.currentTarget; setBusy(true);
    try { const r = await fetch("/api/contact", { method: "POST", body: JSON.stringify(Object.fromEntries(new FormData(form))) });
      if (r.ok) { form.reset(); set("Message sent."); } else set("Message not sent. Please check the fields or email me directly."); }
    catch { set("Network error. Please email me directly."); }
    setBusy(false);
  }
  return (<form onSubmit={send} className="grid gap-3 max-w-xl">
    {["name","email","subject"].map(n => <label key={n} className="capitalize">{n}<input name={n} type={n === "email" ? "email" : "text"} required maxLength={150} className="field" /></label>)}
    <label>Message<textarea name="message" required maxLength={3000} rows={5} className="field" /></label>
    <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
    <button className="btn primary" disabled={busy}>{busy ? "Sending" : "Send message"}</button><p role="status">{msg}</p></form>);
}
