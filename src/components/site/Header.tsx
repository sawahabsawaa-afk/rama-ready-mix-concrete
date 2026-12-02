import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Mail, MapPin, Phone, X } from "lucide-react";
import logo from "@/assets/shree-rama-navbar-logo.png.asset.json";
import { contact, locationUrl, navigation } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
    <header className="sticky top-0 z-50 border-b border-border/70 bg-card/95 shadow-soft backdrop-blur-xl">
      <div className="container-x flex h-20 items-center justify-between gap-6 md:h-24">
        <Link to="/" aria-label="Shree Rama Ready Mix Concrete home" className="shrink-0">
          <img src={logo.url} alt="Shree Rama Ready Mix Concrete" className="h-14 w-auto sm:h-16 md:h-[4.5rem]" />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-6 xl:flex">
          {navigation.map((n) => (
            <Link key={n.to} to={n.to} className="nav-pill" activeProps={{ className: "nav-pill is-active" }} activeOptions={{ exact: true }}>{n.label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link to="/contact" className="btn btn-accent hidden sm:inline-flex">Get a Quote <ArrowRight className="size-4" /></Link>
          <button aria-label="Open menu" aria-expanded={open} aria-controls="side-menu" onClick={() => setOpen(true)} className="group grid size-12 place-items-center rounded-full border-2 border-accent bg-card transition hover:bg-accent-soft active:scale-95 xl:hidden">
            <span aria-hidden="true" className="grid w-5 justify-items-end gap-[5px]">
              <span className="h-[2.5px] w-5 rounded-full bg-foreground" />
              <span className="h-[2.5px] w-3.5 rounded-full bg-accent transition-all duration-300 group-hover:w-5" />
              <span className="h-[2.5px] w-5 rounded-full bg-foreground" />
            </span>
          </button>
        </div>
      </div>
    </header>

      <div className={`fixed inset-0 z-50 xl:hidden ${open ? "pointer-events-auto" : "pointer-events-none"}`} aria-hidden={!open}>
        <div onClick={() => setOpen(false)} className={`absolute inset-0 bg-primary/40 backdrop-blur-sm transition-opacity duration-500 ${open ? "opacity-100" : "opacity-0"}`} />
        <aside id="side-menu" role="dialog" aria-label="Menu" className={`absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-card shadow-lift transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:w-1/2 sm:rounded-l-[2.5rem] ${open ? "translate-x-0" : "translate-x-full"}`}>
          <div className="flex items-center justify-between border-b border-border p-6">
            <img src={logo.url} alt="" className="h-11 w-auto" />
            <button aria-label="Close menu" onClick={() => setOpen(false)} className="grid size-11 place-items-center rounded-full border border-border transition hover:rotate-90 hover:bg-secondary"><X className="size-5" /></button>
          </div>
          <nav aria-label="Mobile" className="flex-1 overflow-y-auto p-6">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">Menu</p>
            <ul className="grid gap-1">
              {navigation.map((n, i) => (
                <li key={n.to} style={{ transitionDelay: open ? `${120 + i * 50}ms` : "0ms" }} className={`transition-all duration-500 ${open ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"}`}>
                  <Link to={n.to} onClick={() => setOpen(false)} className="flex items-center justify-between rounded-2xl px-4 py-3.5 font-display text-xl font-semibold text-primary hover:bg-secondary" activeProps={{ className: "flex items-center justify-between rounded-2xl px-4 py-3.5 font-display text-xl font-semibold bg-accent-soft text-primary" }} activeOptions={{ exact: true }}>
                    {n.label}<ArrowRight className="size-4 text-accent" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="grid gap-3 border-t border-border p-6 text-sm text-muted-foreground">
            <span className="flex items-center gap-3"><Phone className="size-4 text-accent" />{contact.phone}</span>
            <span className="flex items-center gap-3"><Mail className="size-4 text-accent" />{contact.email}</span>
            <a href={locationUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-accent"><MapPin className="size-4 text-accent" />Our plant location</a>
            <Link to="/contact" onClick={() => setOpen(false)} className="btn btn-accent mt-2 justify-center">Get a Quote <ArrowRight className="size-4" /></Link>
          </div>
        </aside>
      </div>
    </>
  );
}
