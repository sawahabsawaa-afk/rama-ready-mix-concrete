import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import logo from "@/assets/shree-rama-navbar-logo.png.asset.json";
import { contact, locationUrl, navigation } from "@/lib/site";

export function Footer() {
  return (
    <footer className="curve-top relative mt-24 bg-primary text-primary-foreground">
      <div className="container-x grid gap-12 pb-10 pt-20 md:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
        <div>
          <div className="logo-plaque inline-flex w-fit rounded bg-card px-2 py-1">
            <img src={logo.url} alt="Shree Rama Ready Mix Concrete" className="h-16 w-auto" loading="lazy" />
          </div>
          <p className="mt-6 max-w-xs text-sm leading-relaxed opacity-80">
            Quality ready-mix concrete, engineered mixes and dependable delivery for homes, businesses and infrastructure.
          </p>
        </div>
        <div>
          <h3 className="footer-h">Company</h3>
          <ul className="mt-5 grid gap-3 text-sm">
            {navigation.map((n) => <li key={n.to}><Link to={n.to} className="opacity-80 hover:text-accent hover:opacity-100">{n.label}</Link></li>)}
          </ul>
        </div>
        <div>
          <h3 className="footer-h">Products</h3>
          <ul className="mt-5 grid gap-3 text-sm opacity-80">
            <li>Standard grades M10 – M25</li><li>High strength M30 – M60</li><li>Pump mix concrete</li><li>Self-compacting concrete</li><li>Waterproof concrete</li>
          </ul>
        </div>
        <div>
          <h3 className="footer-h">Get in touch</h3>
          <ul className="mt-5 grid gap-4 text-sm">
            <li className="flex gap-3"><Phone className="size-4 shrink-0 text-accent" />{contact.phone}</li>
            <li className="flex gap-3"><Mail className="size-4 shrink-0 text-accent" />{contact.email}</li>
            <li><a href={locationUrl} target="_blank" rel="noopener noreferrer" className="flex gap-3 hover:text-accent"><MapPin className="size-4 shrink-0 text-accent" />View plant on Google Maps <ArrowUpRight className="size-4" /></a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10">
        <div className="container-x flex flex-wrap justify-between gap-3 py-6 text-xs opacity-70">
          <span>© {new Date().getFullYear()} Shree Rama Ready Mix Concrete. All rights reserved.</span>
          <span>Build Stronger. Build Better.</span>
        </div>
      </div>
    </footer>
  );
}
