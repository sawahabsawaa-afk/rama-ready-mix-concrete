import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Building2, Factory, Home, Mail, MapPin, Phone, Quote, Route as RoadIcon } from "lucide-react";
import heroBg from "@/assets/company_plant_fleet_sky.jpg.asset.json";
import pour from "@/assets/pour.jpg.asset.json";
import lab from "@/assets/lab.jpg.asset.json";
import slab from "@/assets/slab.jpg.asset.json";
import fleet from "@/assets/fleet.jpg.asset.json";
import skyline from "@/assets/skyline.jpg.asset.json";
import lightBg from "@/assets/light_background.jpg.asset.json";
import { Eyebrow } from "@/components/site/PageHero";
import { contact, locationUrl, pageHead, stats } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => pageHead("Premium Ready Mix Concrete", "Shree Rama Ready Mix Concrete supplies quality-tested concrete grades M10 to M60 with planned, on-time delivery. Many projects completed across homes, commercial and infrastructure."),
  component: Index,
});

const sectors = [
  { icon: Home, title: "Residential", text: "Individual homes, villas and apartment blocks — footings, columns, beams and slabs." },
  { icon: Building2, title: "Commercial", text: "Offices, retail and commercial complexes with large, tightly scheduled pours." },
  { icon: Factory, title: "Industrial", text: "Warehouses, sheds and heavy-duty floors that need high-strength, durable mixes." },
  { icon: RoadIcon, title: "Infrastructure", text: "Roads, bridges and public works supplied to specification, pour after pour." },
];

const steps = [
  ["Share your requirement", "Tell us the grade, quantity, site location and pour date."],
  ["Mix design & quote", "We confirm the right mix for your structure and send a clear quotation."],
  ["Batching & testing", "Concrete is batched by computer and checked before it leaves the plant."],
  ["Delivery & pour", "Transit mixers arrive in a planned sequence, with pump support if needed."],
] as const;

function Prose({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-l-2 border-accent pl-6">
      <h3 className="text-xl font-bold text-primary md:text-2xl">{title}</h3>
      <p className="mt-3 leading-relaxed text-muted-foreground">{children}</p>
    </div>
  );
}

function LightSection({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <section className={`relative isolate overflow-hidden ${className}`}>
      <img src={lightBg.url} alt="" loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-background/70" />
      {children}
    </section>
  );
}

function Index() {
  return (
    <>
      {/* Hero — one company image for every screen size */}
      <section className="bg-background">
        <div className="relative isolate flex min-h-[max(calc(100svh-5rem),32rem)] items-start overflow-hidden md:min-h-[50rem] lg:min-h-[max(calc(100svh-12rem),44rem)]">
          <img
            src={heroBg.url}
            alt="Shree Rama batching plant, silos and office with a row of white transit mixers"
            fetchPriority="high"
            width={1536}
            height={1920}
            className="absolute inset-0 -z-10 size-full object-cover object-[85%_100%] md:object-[60%_100%] lg:object-[50%_92%]"
          />
          <div className="container-x pt-6 pb-16 md:pt-14 lg:pt-16 2xl:max-w-none 2xl:px-24">
            <div className="max-w-md lg:max-w-lg">
              <h1 className="text-[clamp(1.9rem,4.2vw,3.25rem)] font-extrabold leading-[1.1] text-balance text-primary">
                Engineered concrete for structures that last.
              </h1>
              <p className="mt-4 text-[0.95rem] leading-relaxed text-foreground/85 md:mt-5 md:text-lg">
                Shree Rama Ready Mix Concrete supplies quality-tested grades M10 to M60, produced in a computerised batching plant and delivered on schedule to your site.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3 md:mt-8">
                <Link to="/contact" className="btn btn-dark">Request a Quote <span className="btn-chip"><ArrowRight className="size-4" /></span></Link>
                <Link to="/projects" className="btn btn-outline">Our Projects <ArrowUpRight className="size-4 text-accent" /></Link>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-primary text-primary-foreground">
          <dl className="container-x grid grid-cols-2 gap-x-6 gap-y-6 py-7 md:grid-cols-4 md:py-8">
            {stats.map((s) => (
              <div key={s.label} className="border-l-2 border-accent pl-4">
                <dd className="font-display text-xl font-bold md:text-2xl">{s.value}</dd>
                <dt className="mt-0.5 text-sm text-primary-foreground/75">{s.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Sectors */}
      <section className="container-x pt-20 md:pt-24">
        <div className="max-w-2xl">
          <Eyebrow>Who we supply</Eyebrow>
          <h2 className="mt-4 text-[clamp(1.75rem,4vw,2.5rem)] font-bold leading-tight text-primary">Concrete for every kind of build.</h2>
        </div>
        <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {sectors.map(({ icon: Icon, title, text }) => (
            <div key={title} className="bg-card p-6 md:p-7">
              <span className="grid size-11 place-items-center rounded-lg bg-accent-soft text-primary"><Icon className="size-5" /></span>
              <h3 className="mt-5 text-lg font-bold text-primary">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Introduction */}
      <section className="container-x grid items-center gap-12 py-20 md:py-24 lg:grid-cols-2">
        <div className="grid grid-cols-2 gap-4">
          <img src={pour.url} alt="Crew pouring concrete into a reinforced foundation" loading="lazy" className="aspect-[3/4] w-full rounded-[2rem] object-cover shadow-soft" />
          <img src={lab.url} alt="Engineer testing concrete cubes" loading="lazy" className="mt-10 aspect-[3/4] w-full rounded-[2rem] object-cover shadow-soft" />
        </div>
        <div>
          <Eyebrow>Company introduction</Eyebrow>
          <h2 className="mt-4 text-[clamp(2rem,4.5vw,3rem)] font-bold leading-tight text-primary">Concrete you can build your reputation on.</h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">Shree Rama Ready Mix Concrete produces engineered concrete in a computerised batching plant, using graded aggregates, quality cement and precise water-cement control. Every mix is designed to your specification and checked before it leaves our plant, so the concrete that reaches your site is exactly what your structure needs.</p>
          <p className="mt-4 leading-relaxed text-muted-foreground">Over the years we have completed many projects — from individual homes and apartment blocks to commercial complexes, warehouses and public works. Builders return to us because our quality is consistent, our deliveries are on time and our team stays involved from the first enquiry to the final pour.</p>
          <Link to="/about" className="btn btn-dark mt-8">More About Us <ArrowRight className="size-4" /></Link>
        </div>
      </section>

      {/* How we work */}
      <section className="container-x pb-20 md:pb-24">
        <div className="max-w-2xl">
          <Eyebrow>How we work</Eyebrow>
          <h2 className="mt-4 text-[clamp(1.75rem,4vw,2.5rem)] font-bold leading-tight text-primary">From your enquiry to the final pour.</h2>
        </div>
        <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([title, text], i) => (
            <li key={title} className="border-t-2 border-primary/15 pt-5">
              <span className="font-display text-sm font-bold tracking-widest text-accent">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-2 text-lg font-bold text-primary">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Services */}
      <LightSection className="py-20 md:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <Eyebrow>Services overview</Eyebrow>
            <h2 className="mt-4 text-[clamp(2rem,4.5vw,3rem)] font-bold leading-tight text-primary">Everything your pour needs, from one partner.</h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">We handle the complete concrete process so your site team can focus on building.</p>
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            <Prose title="Ready-mix supply">Fresh concrete batched at our plant and delivered by transit mixers, kept in motion all the way to your site for a uniform, workable mix.</Prose>
            <Prose title="Concrete pumping">Pump support for upper floors, deep foundations and hard-to-reach areas, so large pours are placed quickly and safely.</Prose>
            <Prose title="Mix design">Grades and admixtures designed around your structural drawings, exposure conditions and placement method.</Prose>
            <Prose title="Quality testing">Slump and temperature checks on delivery, with cube strength testing to confirm every grade performs as specified.</Prose>
          </div>
        </div>
      </LightSection>

      {/* Products */}
      <section className="container-x grid items-center gap-12 py-20 md:py-24 lg:grid-cols-2">
        <img src={slab.url} alt="Large commercial slab being finished" loading="lazy" className="aspect-[4/3] w-full rounded-[2.5rem] object-cover shadow-lift lg:order-2" />
        <div>
          <Eyebrow>Concrete products</Eyebrow>
          <h2 className="mt-4 text-[clamp(2rem,4.5vw,3rem)] font-bold leading-tight text-primary">A grade for every structure.</h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">We supply standard grades <strong className="text-primary">M10 to M25</strong> for PCC, levelling, residential slabs, beams, columns and footings, and high-strength grades <strong className="text-primary">M30 to M60</strong> for commercial buildings, industrial floors, high-rise structures and bridges.</p>
          <p className="mt-4 leading-relaxed text-muted-foreground">For demanding work we also produce specialty mixes — pump mix, self-compacting, waterproof, fibre-reinforced, early-strength and lightweight concrete — each designed for the job it has to do.</p>
          <Link to="/products" className="btn btn-outline mt-8">View All Products <ArrowRight className="size-4" /></Link>
        </div>
      </section>

      {/* Completed projects */}
      <section className="bg-primary py-20 text-primary-foreground md:py-24">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <div><Eyebrow>Completed projects</Eyebrow><h2 className="mt-4 text-[clamp(2rem,4.5vw,3rem)] font-bold leading-tight">Many projects completed, many more to come.</h2></div>
            <p className="leading-relaxed opacity-85">Our concrete stands in foundations, floor slabs, multi-storey frames and roads across the region. Each project has strengthened our experience in planning pours of every size and complexity.</p>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
            {[{ i: slab.url, t: "Commercial slabs" }, { i: pour.url, t: "Foundations" }, { i: skyline.url, t: "High-rise frames" }, { i: fleet.url, t: "Large pours" }].map((g) => (
              <figure key={g.t} className="group relative overflow-hidden rounded-[1.75rem]">
                <img src={g.i} alt={g.t} loading="lazy" className="aspect-[3/4] w-full object-cover transition duration-500 group-hover:scale-105" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-primary/95 to-transparent p-4 font-display font-semibold md:p-5 md:text-lg">{g.t}</figcaption>
              </figure>
            ))}
          </div>
          <Link to="/projects" className="btn btn-accent mt-10">View Project Gallery <ArrowRight className="size-4" /></Link>
        </div>
      </section>

      {/* Why us + achievements */}
      <LightSection className="py-20 md:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <Eyebrow>Why choose us?</Eyebrow>
            <h2 className="mt-4 text-[clamp(2rem,4.5vw,3rem)] font-bold leading-tight text-primary">The reliable choice for stronger construction.</h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">We use premium raw materials and computerised batching, so every truck carries the same consistent mix. Our deliveries are scheduled around your crew, which means no idle labour and no cold joints. Ready-mix also saves you the cost of storing cement and aggregates on site, reduces wastage and gives you a cleaner, safer workplace.</p>
            <p className="mt-4 leading-relaxed text-muted-foreground">Above all, we treat every customer as a long-term partner — offering honest advice on grade selection, curing and placement whenever you need it.</p>
          </div>
          <div>
            <Eyebrow>Achievements</Eyebrow>
            <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-8">
              {[["Many", "Projects completed"], ["M10–M60", "Grades produced"], ["100%", "Batch-tested mixes"], ["On-time", "Planned deliveries"]].map(([v, l]) => (
                <div key={l} className="border-t-2 border-accent pt-4"><p className="font-display text-[clamp(1.75rem,4vw,2.5rem)] font-bold text-primary">{v}</p><p className="text-muted-foreground">{l}</p></div>
              ))}
            </div>
          </div>
        </div>
      </LightSection>

      {/* Quality certifications */}
      <section className="container-x grid gap-12 py-20 md:py-24 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <Eyebrow>Quality certifications</Eyebrow>
          <h2 className="mt-4 text-[clamp(2rem,4.5vw,3rem)] font-bold leading-tight text-primary">Built to recognised standards.</h2>
        </div>
        <div className="space-y-5 leading-relaxed text-muted-foreground">
          <p>Our concrete is designed and produced in line with Indian Standards — <strong className="text-primary">IS 456</strong> for plain and reinforced concrete, <strong className="text-primary">IS 10262</strong> for mix proportioning and <strong className="text-primary">IS 4926</strong> for ready-mixed concrete practice.</p>
          <p>Raw materials are checked on arrival, and 7-day and 28-day cube strength reports are available for every grade we supply, giving engineers and clients complete confidence in the structure.</p>
        </div>
      </section>

      {/* Testimonials */}
      <LightSection className="py-20 md:py-24">
        <div className="container-x">
          <div className="text-center"><Eyebrow>Client testimonials</Eyebrow><h2 className="mt-4 text-[clamp(2rem,4.5vw,3rem)] font-bold text-primary">What builders say</h2></div>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {[["The concrete arrived exactly on schedule and the slab finish was excellent. Very professional team.", "Residential builder"], ["Consistent quality across every truck. Their pump support made our upper-floor pours easy.", "Site engineer, commercial complex"], ["Clear communication, honest quantities and test reports whenever we needed them.", "Contractor, industrial shed"]].map(([q, n]) => (
              <figure key={n}>
                <Quote className="size-8 text-accent" />
                <blockquote className="mt-4 font-display text-lg leading-relaxed text-primary">"{q}"</blockquote>
                <figcaption className="mt-4 text-sm font-semibold text-muted-foreground">— {n}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </LightSection>

      {/* Quote + contact */}
      <section className="container-x pt-20 md:pt-24">
        <div className="relative isolate overflow-hidden rounded-[2.5rem] p-8 text-primary-foreground shadow-lift md:p-16">
          <img src={skyline.url} alt="" loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover" />
          <div className="absolute inset-0 -z-10 bg-linear-to-r from-primary via-primary/90 to-primary/60" />
          <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div>
              <h2 className="text-[clamp(1.75rem,4.5vw,3rem)] font-bold leading-tight">Ready to start your project?</h2>
              <p className="mt-4 max-w-xl opacity-85">Share your grade, quantity and site location — we'll plan the right mix and delivery schedule for you.</p>
              <Link to="/contact" className="btn btn-accent mt-8">Request a Quote <ArrowRight className="size-4" /></Link>
            </div>
            <div className="grid gap-4">
              <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="flex items-center gap-4"><Phone className="size-5 text-accent" />{contact.phone}</a>
              <a href={`mailto:${contact.email}`} className="flex items-center gap-4 break-all"><Mail className="size-5 shrink-0 text-accent" />{contact.email}</a>
              <a href={locationUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4"><MapPin className="size-5 text-accent" />Our plant location <ArrowUpRight className="size-4" /></a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
