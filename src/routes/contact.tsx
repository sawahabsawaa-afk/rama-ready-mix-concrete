import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import fleet from "@/assets/fleet.jpg.asset.json";
import { PageHero, Eyebrow } from "@/components/site/PageHero";
import { contact, locationUrl, mailHref, pageHead, telHref } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => pageHead("Contact Us", "Contact Shree Rama Ready Mix Concrete for quotes, grade advice and delivery scheduling. Find our plant on Google Maps."),
  component: Contact,
});

const checklist = ["Concrete grade (e.g. M20, M25)", "Approximate quantity in cubic metres", "Site location and access details", "Preferred pour date and time", "Whether a concrete pump is needed"];

const label = "flex items-center gap-3 font-display text-lg font-bold tracking-tight text-primary";
const value = "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 font-display text-xl font-semibold text-primary transition-colors hover:text-accent md:text-2xl";

function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact Us" title="Let's plan your next pour." text="Reach out for a quote, grade advice or to schedule a delivery." image={fleet.url} />
      <section className="container-x grid gap-10 py-16 md:py-20 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div>
          <Eyebrow>Talk to us</Eyebrow>
          <h2 className="mt-4 text-[clamp(1.75rem,4vw,2.5rem)] font-bold leading-tight tracking-tight text-primary">Call or write to our sales team.</h2>
          <p className="mt-4 max-w-md leading-[1.75] text-muted-foreground">Tap a number to call us straight away, or tap the email address to write to us. We reply with a quote, grade advice or a delivery time.</p>
        </div>
        <dl className="divide-y divide-border border-y border-border">
          <div className="grid gap-4 py-7 sm:grid-cols-[11rem_1fr]">
            <dt className={label}><span className="h-5 w-0.5 bg-accent" />Call us</dt>
            <dd className="grid gap-3">
              {contact.phones.map((p) => (
                <a key={p} href={telHref(p)} aria-label={`Call ${p}`} className={`${value} group`}>
                  <span className="whitespace-nowrap">{p}</span>
                  <span className="btn btn-sm btn-dark shrink-0">Call <ArrowRight className="size-3.5" /></span>
                </a>
              ))}
            </dd>
          </div>
          <div className="grid gap-4 py-7 sm:grid-cols-[11rem_1fr]">
            <dt className={label}><span className="h-5 w-0.5 bg-accent" />Email us</dt>
            <dd>
              <a href={mailHref} aria-label={`Email ${contact.email}`} className={`${value} group`}>
                <span className="min-w-0 break-all">{contact.email}</span>
                <span className="btn btn-sm btn-outline shrink-0">Email <ArrowRight className="size-3.5" /></span>
              </a>
            </dd>
          </div>
          <div className="grid gap-4 py-7 sm:grid-cols-[11rem_1fr]">
            <dt className={label}><span className="h-5 w-0.5 bg-accent" />Working hours</dt>
            <dd className="text-lg text-foreground">{contact.hours}</dd>
          </div>
        </dl>
      </section>
      <section className="container-x grid gap-5 lg:grid-cols-2">
        <div className="rounded-[2.5rem] bg-gradient-brand p-10 text-primary-foreground md:p-14">
          <MapPin className="size-10 text-accent" />
          <h2 className="mt-4 text-3xl font-bold">Visit our plant</h2>
          <p className="mt-3 opacity-85">Open our location in Google Maps for directions to the Shree Rama batching plant.</p>
          <a href={locationUrl} target="_blank" rel="noopener noreferrer" className="btn btn-accent mt-8">Open in Google Maps <ArrowUpRight className="size-4" /></a>
        </div>
        <div className="card-soft p-10 md:p-14">
          <Eyebrow>For a fast quote</Eyebrow>
          <h2 className="mt-4 text-3xl font-bold text-primary">Keep these details ready</h2>
          <ul className="mt-6 grid gap-3">
            {checklist.map((c, i) => <li key={c} className="flex items-center gap-4"><span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary text-sm font-bold text-primary-foreground">{i + 1}</span>{c}</li>)}
          </ul>
        </div>
      </section>
    </>
  );
}
