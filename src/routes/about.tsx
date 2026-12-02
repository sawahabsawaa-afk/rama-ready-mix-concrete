import { createFileRoute } from "@tanstack/react-router";
import { Eye, Target } from "lucide-react";
import { leadership } from "@/lib/partners";
import fleet from "@/assets/fleet.jpg.asset.json";
import hero from "@/assets/hero.jpg.asset.json";
import { PageHero, Eyebrow } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/about")({
  head: () => pageHead("About Us", "Learn about Shree Rama Ready Mix Concrete — our plant, quality process, mission and values."),
  component: About,
});

function About() {
  return (
    <>
      <PageHero eyebrow="About Us" title="Building stronger foundations, together." text="A ready-mix concrete company focused on consistent quality, careful planning and dependable delivery." image={fleet.url} />
      <section className="container-x grid items-center gap-14 py-20 lg:grid-cols-2">
        <div>
          <Eyebrow>Who we are</Eyebrow>
          <h2 className="mt-4 text-4xl font-bold text-primary">Shree Rama Ready Mix Concrete</h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">Shree Rama Ready Mix Concrete supplies engineered concrete for residential, commercial and infrastructure work. Our batching plant combines accurate weighing systems, quality raw materials and trained operators so that the concrete arriving on your site matches the mix design you approved.</p>
          <p className="mt-4 leading-relaxed text-muted-foreground">Ready-mix removes the uncertainty of site mixing — no storage of cement and aggregates, less labour, less wastage and a stronger, more uniform structure.</p>
        </div>
        <img src={hero.url} alt="Shree Rama batching plant and mixer truck" loading="lazy" className="aspect-[4/3] w-full rounded-[2.5rem] object-cover shadow-lift" />
      </section>
      <section className="container-x grid gap-5 md:grid-cols-2">
        <div className="rounded-[2rem] bg-gradient-brand p-10 text-primary-foreground"><Target className="size-10 text-accent" /><h3 className="mt-4 text-2xl font-bold">Our Mission</h3><p className="mt-3 opacity-85">To deliver high-quality ready-mix concrete on time, every time, helping our customers build safer and longer-lasting structures.</p></div>
        <div className="rounded-[2rem] bg-accent-soft p-10"><Eye className="size-10 text-accent" /><h3 className="mt-4 text-2xl font-bold text-primary">Our Vision</h3><p className="mt-3 text-muted-foreground">To be the most trusted ready-mix concrete partner in our region, known for quality, reliability and service.</p></div>
      </section>
      <section className="container-x grid gap-12 py-20 lg:grid-cols-[0.8fr_1.2fr]">
        <div><Eyebrow>Our values</Eyebrow><h2 className="mt-4 text-4xl font-bold text-primary">What we stand for</h2></div>
        <div className="space-y-5 leading-relaxed text-muted-foreground">
          <p><strong className="text-primary">Quality first.</strong> Every batch is controlled, tested and recorded, because the strength of a building begins with the strength of its concrete.</p>
          <p><strong className="text-primary">Integrity.</strong> Honest quantities, correct grades and transparent billing — our customers always know exactly what they are getting.</p>
          <p><strong className="text-primary">Partnership and responsibility.</strong> We plan alongside contractors rather than simply delivering to them, and we produce responsibly with dust control and reduced site waste. These values have helped us complete many projects and earn lasting trust.</p>
        </div>
      </section>
      <section className="bg-secondary/60 py-20">
        <div className="container-x">
          <div className="text-center"><Eyebrow>Leadership & partners</Eyebrow><h2 className="mt-4 text-4xl font-bold text-primary">The people behind Shree Rama</h2><p className="mx-auto mt-4 max-w-2xl text-muted-foreground">A partnership built on experience, trust and a shared commitment to quality construction.</p></div>
          <div className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-2">
            {leadership.map((p, i) => (
              <article key={p.name} className="flex gap-5">
                <span className={`grid size-16 shrink-0 place-items-center rounded-full font-display text-xl font-bold ${i === 0 ? "bg-accent text-accent-foreground" : "bg-primary text-primary-foreground"}`}>{p.name.split(" ").filter((w) => w !== "Syed").map((w) => w[0]).join("").slice(0, 2)}</span>
                <div>
                  <h3 className="text-xl font-bold text-primary">{p.name}</h3>
                  <p className="text-sm font-semibold uppercase tracking-wider text-accent">{p.role}</p>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{p.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
