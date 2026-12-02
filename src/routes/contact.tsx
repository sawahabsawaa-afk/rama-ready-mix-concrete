import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import fleet from "@/assets/fleet.jpg.asset.json";
import { PageHero, Eyebrow } from "@/components/site/PageHero";
import { contact, locationUrl, pageHead } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => pageHead("Contact Us", "Contact Shree Rama Ready Mix Concrete for quotes, grade advice and delivery scheduling. Find our plant on Google Maps."),
  component: Contact,
});

const checklist = ["Concrete grade (e.g. M20, M25)", "Approximate quantity in cubic metres", "Site location and access details", "Preferred pour date and time", "Whether a concrete pump is needed"];

function Contact() {
  const cards = [
    { icon: Phone, t: "Call us", v: contact.phone, href: `tel:${contact.phone.replace(/\s/g, "")}` },
    { icon: Mail, t: "Email us", v: contact.email, href: `mailto:${contact.email}` },
    { icon: Clock, t: "Working hours", v: contact.hours },
  ];
  return (
    <>
      <PageHero eyebrow="Contact Us" title="Let's plan your next pour." text="Reach out for a quote, grade advice or to schedule a delivery." image={fleet.url} />
      <section className="container-x grid gap-5 py-20 md:grid-cols-3">
        {cards.map(({ icon: I, t, v, href }) => (
          <div key={t} className="card-soft p-8">
            <span className="grid size-14 place-items-center rounded-full bg-accent-soft text-accent"><I className="size-6" /></span>
            <h2 className="mt-5 text-lg font-bold text-primary">{t}</h2>
            {href ? <a href={href} className="mt-1 block text-muted-foreground hover:text-accent">{v}</a> : <p className="mt-1 text-muted-foreground">{v}</p>}
          </div>
        ))}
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
