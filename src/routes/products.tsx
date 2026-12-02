import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
import slab from "@/assets/slab.jpg.asset.json";
import { PageHero, Eyebrow } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { grades, pageHead, services, specialties } from "@/lib/site";

export const Route = createFileRoute("/products")({
  head: () => pageHead("Our Products", "Ready-mix concrete grades M10 to M40, customised grades and specialty concretes, with concrete pumping, dispatch services and mix consultation."),
  component: Products,
});

const extras = ["Mix design to your structural specification", "Concrete pump support for high-rise pours", "Slump and temperature checks on arrival", "Cube test reports on request", "Scheduled multi-truck deliveries for large pours", "Site visit and pour planning support"];

function Products() {
  return (
    <>
      <PageHero eyebrow="Our Products" title="Engineered concrete for every application." text="Standard and high-strength grades, plus specialty mixes designed around your project's needs." image={slab.url} />
      <section className="container-x py-20">
        <Eyebrow>Concrete grades</Eyebrow>
        <h2 className="mt-4 text-4xl font-bold text-primary">Standard, high-strength & customised grades</h2>
        <div className="mt-10 overflow-hidden rounded-[2rem] border border-border bg-card shadow-soft">
          {grades.map((g) => (
            <div key={g.name} className="grid gap-2 border-b border-border p-6 last:border-0 sm:grid-cols-[200px_1fr] sm:items-center">
              <span className="inline-flex w-fit rounded-full bg-primary px-5 py-2 font-display font-bold text-primary-foreground">{g.name}</span>
              <p className="text-muted-foreground">{g.use}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="container-x">
        <Eyebrow>Specialty concrete</Eyebrow>
        <h2 className="mt-4 text-4xl font-bold text-primary">Mixes for demanding work</h2>
        <div className="mt-10 grid gap-10 md:grid-cols-2">
          {specialties.map((s) => (
            <div key={s.title} className="border-l-2 border-accent pl-6"><h3 className="text-xl font-bold text-primary">{s.title}</h3><p className="mt-2 leading-relaxed text-muted-foreground">{s.text}</p></div>
          ))}
        </div>
      </section>
      <section className="container-x pt-20">
        <Eyebrow>Our services</Eyebrow>
        <h2 className="mt-4 text-4xl font-bold text-primary">More than concrete supply</h2>
        <p className="mt-5 max-w-3xl leading-relaxed text-muted-foreground">Alongside our concrete, Shree Rama Ready Mix Concrete offers the support a pour needs from start to finish, for sites within Mahabubnagar district and the nearby areas.</p>
        <div className="mt-10 divide-y divide-border border-y border-border">
          {services.map((s, i) => (
            <div key={s.title} className="grid gap-3 py-8 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-12">
              <div>
                <span className="font-display text-sm font-bold text-accent">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-1 text-2xl font-bold text-primary">{s.title}</h3>
                <span className="mt-3 block h-0.5 w-10 bg-accent" />
              </div>
              <p className="leading-relaxed text-muted-foreground">{s.text}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="container-x py-20">
        <div className="rounded-[2.5rem] bg-secondary p-10 md:p-14">
          <h2 className="text-3xl font-bold text-primary">Services with every order</h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {extras.map((s) => <li key={s} className="flex items-center gap-3"><span className="grid size-7 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground"><Check className="size-4" /></span>{s}</li>)}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
