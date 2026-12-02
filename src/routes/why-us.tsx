import { createFileRoute } from "@tanstack/react-router";
import lab from "@/assets/lab.jpg.asset.json";
import pour from "@/assets/pour.jpg.asset.json";
import { PageHero, Eyebrow } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/why-us")({
  head: () => pageHead("Why Choose Us", "Why builders choose Shree Rama Ready Mix Concrete: tested quality, accurate batching, on-time delivery and expert support."),
  component: WhyUs,
});

const reasons = [
  { t: "Tested quality", d: "Raw materials and finished concrete are checked in our lab, with cube strength reports available for every grade, so you build with confidence." },
  { t: "Accurate batching", d: "Computerised weighing of cement, aggregates, water and admixtures keeps every load consistent from the first truck to the last." },
  { t: "On-time delivery", d: "We schedule each pour around your crew, so there is no idle labour, no cold joints and no wasted time on site." },
  { t: "Reliable fleet", d: "Well-maintained transit mixers and pump support mean dependable supply even for large, continuous pours." },
  { t: "Cost effective", d: "Ready-mix removes the cost of site storage, reduces labour and keeps wastage to a minimum." },
  { t: "Expert support", d: "Our team helps you choose the right grade, admixtures and curing practice — experience gained from many completed projects." },
];
const steps = ["Share your requirement", "Mix design & quote", "Schedule the pour", "Delivery & placement"];

function WhyUs() {
  return (
    <>
      <PageHero eyebrow="Why Us" title="The reliable choice for stronger construction." text="Quality, precision and punctuality — the three things every pour depends on." image={pour.url} />
      <section className="container-x grid gap-10 py-20 md:grid-cols-2">
        {reasons.map(({ t, d }) => (
          <div key={t} className="border-l-2 border-accent pl-6"><h3 className="text-xl font-bold text-primary">{t}</h3><p className="mt-2 leading-relaxed text-muted-foreground">{d}</p></div>
        ))}
      </section>
      <section className="container-x grid items-center gap-14 lg:grid-cols-2">
        <img src={lab.url} alt="Concrete cube compression test" loading="lazy" className="aspect-[4/3] w-full rounded-[2.5rem] object-cover shadow-lift" />
        <div>
          <Eyebrow>How it works</Eyebrow>
          <h2 className="mt-4 text-4xl font-bold text-primary">Simple from order to pour</h2>
          <ol className="mt-8 grid gap-4">
            {steps.map((s, i) => (
              <li key={s} className="flex items-center gap-5 rounded-full border border-border bg-card p-2 pr-6 shadow-soft">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-accent font-display font-bold text-accent-foreground">{i + 1}</span>
                <span className="font-semibold text-primary">{s}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
