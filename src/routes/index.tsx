import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Clock, Gem, Handshake, Mail, MapPin, Phone, Quote } from "lucide-react";
import heroBg from "@/assets/mixer_truck_silos.jpg.asset.json";
import pour from "@/assets/pour.jpg.asset.json";
import lab from "@/assets/lab.jpg.asset.json";
import slab from "@/assets/slab.jpg.asset.json";
import fleet from "@/assets/fleet.jpg.asset.json";
import skyline from "@/assets/skyline.jpg.asset.json";
import lightBg from "@/assets/light_background.jpg.asset.json";
import { Eyebrow } from "@/components/site/PageHero";
import { TruckBand } from "@/components/site/TruckBand";
import { contact, locationUrl, pageHead, mailHref, telHref } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => pageHead("Ready Mix Concrete in Mahabubnagar", "Shree Rama Ready Mix Concrete supplies quality-tested grades M10 to M40 and customised grades, with concrete pumping, dispatch services and mix consultation. Many projects completed across homes, commercial and infrastructure."),
  component: Index,
});

const highlights = [
  { icon: Gem, title: "Superior Quality Concrete" },
  { icon: Clock, title: "On-Time Delivery" },
  { icon: Handshake, title: "Trusted by Builders" },
];

const sectors = [
  { title: "Residential", text: "Individual homes, villas and apartment blocks — footings, columns, beams and slabs." },
  { title: "Commercial", text: "Offices, retail and commercial complexes with large, tightly scheduled pours." },
  { title: "Industrial", text: "Warehouses, sheds and heavy-duty floors that need high-strength, durable mixes." },
  { title: "Infrastructure", text: "Roads, bridges and public works supplied to specification, pour after pour." },
];

const steps = [
  ["Share your requirement", "Tell us the grade, quantity, site location and pour date."],
  ["Mix design & quote", "We confirm the right mix for your structure and send a clear quotation."],
  ["Batching & testing", "Concrete is batched by computer and checked before it leaves the plant."],
  ["Delivery & pour", "Transit mixers arrive in a planned sequence, with pump support if needed."],
] as const;

const guide = [
  ["What it is", "Ready-mix concrete is concrete that is made in a batching plant instead of on your site. Cement, sand, aggregates, water and admixtures are weighed by a computer to a fixed recipe, mixed, and loaded into a transit mixer. The drum keeps turning on the road so the concrete reaches you fresh, uniform and ready to place.", "Because every batch follows the same recipe, the strength you are promised is the strength you get — in the first truck and in the last."],
  ["How it differs from mixing on site", "Site mixing depends on the people and the day: materials are measured by eye or by volume, water is added by feel, and quality changes from one batch to the next. It also needs space for cement bags, sand and aggregates, and it leaves dust and waste behind.", "With ready-mix, nothing is stored on your site, large pours finish in hours rather than days, and the mix is checked before it leaves the plant. You pay for the concrete you use, not for the material you lose."],
  ["Understanding the grades", "The grade tells you how strong the concrete will be after 28 days. In M20, the number means a strength of 20 newtons per square millimetre. Lower grades such as M10 and M15 are used for levelling and base layers. M20 and M25 are common for house slabs, beams, columns and footings. M30 to M40 are used where loads are heavy — commercial buildings, industrial floors and other demanding structures.", "Your structural engineer decides the grade. We design the mix to reach it."],
  ["What we need to plan your pour", "To give you an accurate quotation we need four things: the grade, the quantity in cubic metres, the location of your site, and the date and time you want to pour. It also helps to know how the concrete will be placed — directly from the truck or with a pump — and whether the truck can reach the pour point."],
  ["After the concrete is placed", "Concrete gains its strength over time, and only if it stays moist. Keep the surface wet for at least seven days, and longer in hot, dry weather. Do not remove the supports under slabs and beams until your engineer says the concrete is strong enough. Good curing costs very little and makes the difference between a surface that lasts and one that cracks."],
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
      {/* Hero — matches the owner's reference design */}
      <section className="bg-hero">
        <div className="relative isolate overflow-hidden lg:min-h-[clamp(27rem,60svh,32rem)]">
          <div aria-hidden="true" className="hero-dots pointer-events-none absolute inset-0 -z-10 lg:hidden" />
          <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0 -z-10 hidden lg:block" />
          <div aria-hidden="true" className="hero-grain pointer-events-none absolute inset-0 -z-10 hidden lg:block" />
          <div aria-hidden="true" className="pointer-events-none absolute -top-24 -right-24 -z-10 size-64 rounded-full border border-accent/25 lg:top-auto lg:right-auto lg:-bottom-40 lg:-left-40 lg:size-96">
            <span className="absolute inset-8 rounded-full border border-accent/20" />
            <span className="absolute inset-16 rounded-full border border-accent/15" />
          </div>
          <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-[50%] lg:[clip-path:polygon(28%_0,100%_0,100%_100%,0_100%)]">
            <img
              src={heroBg.url}
              alt="Shree Rama transit mixer truck in front of the cement silos at the batching plant"
              fetchPriority="high"
              width={1536}
              height={1024}
              className="hero-fade hidden size-full object-cover object-[72%_60%] lg:block"
            />
          </div>
          <div className="container-x relative pt-11 pb-10 md:pt-20 md:pb-14 lg:max-w-none lg:px-[5%] lg:flex lg:min-h-[clamp(27rem,60svh,32rem)] lg:items-center lg:py-12">
            <div className="lg:max-w-[56%]">
              <h1 className="hero-rise text-[clamp(2.6rem,4vw,4rem)] font-bold leading-[1.08] tracking-[-0.03em] text-ink">
                Shree Rama<br />
                <span className="lg:whitespace-nowrap"><span className="hero-underline text-accent">Ready Mix</span> Concrete</span>
              </h1>
              <ul className="hero-rise mt-6 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-base text-ink/75 [animation-delay:120ms] sm:gap-x-3 md:mt-6 md:text-lg lg:flex-nowrap lg:whitespace-nowrap">
                {["Superior Quality", "On-Time Delivery", "Stronger Construction"].map((t, i) => (
                  <li key={t} className="flex items-center gap-2 sm:gap-3">
                    <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-accent sm:hidden" />
                    {i > 0 && <span aria-hidden="true" className="hidden h-5 w-px bg-ink/35 sm:block" />}
                    {t}
                  </li>
                ))}
              </ul>
              <Link to="/contact" className="hero-rise btn btn-ink btn-pill mt-8 [animation-delay:240ms] md:mt-10">
                Get a Quote
                <span className="grid size-7 place-items-center rounded-full bg-accent text-accent-foreground"><ArrowRight className="size-3.5" /></span>
              </Link>
            </div>
          </div>
          <img
            src={heroBg.url}
            alt=""
            aria-hidden="true"
            width={1536}
            height={1024}
            className="hero-fade block aspect-[3/2] w-full object-contain lg:hidden"
          />
        </div>

        {/* Feature strip */}
        <div className="relative isolate overflow-hidden border-t border-border/60 bg-card">
          <ul className="container-x grid grid-cols-3 gap-3 pt-6 pb-14 sm:gap-6 lg:flex lg:py-8 lg:max-w-none lg:gap-0 lg:px-[5%]">
            {highlights.map(({ icon: Icon, title }, i) => (
              <li key={title} className={`flex flex-col items-center gap-2 text-center sm:flex-row sm:gap-4 sm:text-left lg:pr-12 ${i > 0 ? "sm:border-l sm:border-border sm:pl-6 lg:pl-12" : ""}`}>
                <Icon className="size-8 shrink-0 text-accent md:size-10" strokeWidth={1.6} />
                <span className="text-sm font-medium leading-snug text-ink md:text-lg">{title}</span>
              </li>
            ))}
          </ul>
          <div aria-hidden="true" className="pointer-events-none absolute right-0 bottom-0 -z-10 h-10 w-3/4 lg:h-full lg:w-[48%]">
            <span className="absolute inset-0 bg-accent [clip-path:polygon(42%_100%,100%_0,100%_100%)]" />
            <span className="absolute inset-0 bg-ink [clip-path:polygon(4%_100%,100%_30%,100%_100%)]" />
          </div>
        </div>
      </section>

      {/* Service area */}
      <section className="container-x pt-20 md:pt-24">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <div>
            <Eyebrow>Where we deliver</Eyebrow>
            <h2 className="mt-4 text-[clamp(1.75rem,4vw,2.5rem)] font-bold leading-tight text-primary">Every kind of build, across Mahabubnagar.</h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">We supply ready-mix concrete for homes, commercial buildings, industrial floors and public works. All of our services are available to sites within Mahabubnagar district and the nearby areas around it.</p>
            <p className="mt-4 leading-relaxed text-muted-foreground">If your site is in or around Mahabubnagar, tell us where it is and we will confirm delivery and plan the pour with you.</p>
          </div>
          <dl className="divide-y divide-border border-y border-border">
            {sectors.map(({ title, text }) => (
              <div key={title} className="py-5 md:py-6">
                <dt className="flex items-center gap-3 font-display text-xl font-bold tracking-tight text-primary md:text-2xl"><span aria-hidden="true" className="h-5 w-0.5 shrink-0 bg-accent" />{title}</dt>
                <dd className="mt-3 leading-relaxed text-muted-foreground">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <TruckBand />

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

      {/* Reading guide */}
      <section className="container-x pb-20 md:pb-24">
        <div className="grid gap-10 border-t border-border pt-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 md:pt-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Eyebrow>About ready-mix concrete</Eyebrow>
            <h2 className="mt-4 text-[clamp(1.75rem,4vw,2.5rem)] font-bold leading-tight text-primary">What ready-mix concrete is, and what it does for your build.</h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">A short guide for owners, engineers and contractors who want to understand what they are ordering before the first truck arrives.</p>
          </div>
          <div className="divide-y divide-border">
            {guide.map(([title, ...paras], i) => (
              <article key={title} className="py-9 first:pt-0 last:pb-0 md:py-10">
                <p className="font-display text-sm font-bold tracking-[0.2em] text-accent">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 text-[clamp(1.5rem,3vw,1.875rem)] font-bold leading-tight tracking-tight text-primary">{title}</h3>
                <span aria-hidden="true" className="mt-4 block h-0.5 w-12 bg-accent" />
                {paras.map((t, j) => (
                  <p key={t} className={`leading-[1.75] text-muted-foreground ${j === 0 ? "mt-5" : "mt-4"}`}>{t}</p>
                ))}
              </article>
            ))}
          </div>
        </div>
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
          <p className="mt-5 leading-relaxed text-muted-foreground">We supply standard grades <strong className="text-primary">M10 to M25</strong> for PCC, levelling, residential slabs, beams, columns and footings, and high-strength grades <strong className="text-primary">M30 to M40</strong> for commercial buildings, heavy slabs and industrial floors.</p>
          <p className="mt-4 leading-relaxed text-muted-foreground">For demanding work we also produce specialty mixes — pump mix, self-compacting, waterproof, fibre-reinforced, early-strength and lightweight concrete — each designed for the job it has to do. If your structure needs something different, we also supply <strong className="text-primary">customised grades</strong> made to your engineer's specification.</p>
          <p className="mt-4 leading-relaxed text-muted-foreground">Concrete is only part of what we do. We also offer <strong className="text-primary">concrete pumping</strong>, <strong className="text-primary">dispatch services</strong> that plan and track every truck, and <strong className="text-primary">mix consultation</strong> to help you choose the right mix before you order.</p>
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
            <p className="mt-5 leading-relaxed text-muted-foreground">We use carefully selected raw materials and computerised batching, so every truck carries the same consistent mix. Our deliveries are scheduled around your crew, which means no idle labour and no cold joints. Ready-mix also saves you the cost of storing cement and aggregates on site, reduces wastage and gives you a cleaner, safer workplace.</p>
            <p className="mt-4 leading-relaxed text-muted-foreground">Above all, we treat every customer as a long-term partner — offering honest advice on grade selection, curing and placement whenever you need it.</p>
          </div>
          <div>
            <Eyebrow>Achievements</Eyebrow>
            <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-8">
              {[["Many", "Projects completed"], ["M10–M40", "Grades produced"], ["100%", "Batch-tested mixes"], ["On-time", "Planned deliveries"]].map(([v, l]) => (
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
              {contact.phones.map((p) => (
                <a key={p} href={telHref(p)} className="flex items-center gap-4 hover:text-accent"><Phone className="size-5 shrink-0 text-accent" />{p}</a>
              ))}
              <a href={mailHref} className="flex items-center gap-4 break-all hover:text-accent"><Mail className="size-5 shrink-0 text-accent" />{contact.email}</a>
              <a href={locationUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4"><MapPin className="size-5 text-accent" />Our plant location <ArrowUpRight className="size-4" /></a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
