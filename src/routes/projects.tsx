import { createFileRoute } from "@tanstack/react-router";
import hero from "@/assets/hero.jpg.asset.json";
import pour from "@/assets/pour.jpg.asset.json";
import lab from "@/assets/lab.jpg.asset.json";
import slab from "@/assets/slab.jpg.asset.json";
import fleet from "@/assets/fleet.jpg.asset.json";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/projects")({
  head: () => pageHead("Projects & Gallery", "A look at the work Shree Rama Ready Mix Concrete supports: foundations, commercial slabs, infrastructure and more."),
  component: Projects,
});

const items = [
  { img: slab.url, t: "Commercial floor slabs", c: "Commercial", wide: true },
  { img: pour.url, t: "Residential foundations", c: "Residential" },
  { img: fleet.url, t: "Our transit mixer fleet", c: "Logistics" },
  { img: lab.url, t: "Quality testing lab", c: "Quality", },
  { img: hero.url, t: "Batching plant operations", c: "Plant", wide: true },
];

function Projects() {
  return (
    <>
      <PageHero eyebrow="Projects" title="Concrete behind projects of every size." text="Representative images of the applications, plant and fleet behind our supply." image={slab.url} />
      <section className="container-x grid gap-5 py-20 md:grid-cols-3">
        {items.map((it) => (
          <figure key={it.t} className={`group relative overflow-hidden rounded-[2rem] shadow-soft ${it.wide ? "md:col-span-2" : ""}`}>
            <img src={it.img} alt={it.t} loading="lazy" className="h-80 w-full object-cover transition duration-500 group-hover:scale-105" />
            <figcaption className="absolute inset-x-4 bottom-4 rounded-3xl bg-card/95 p-5 backdrop-blur">
              <span className="text-xs font-semibold uppercase tracking-widest text-accent">{it.c}</span>
              <p className="mt-1 font-display text-lg font-bold text-primary">{it.t}</p>
            </figcaption>
          </figure>
        ))}
      </section>
      <CtaBand />
    </>
  );
}
