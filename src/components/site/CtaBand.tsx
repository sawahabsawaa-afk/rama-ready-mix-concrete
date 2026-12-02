import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

export function CtaBand() {
  return (
    <section className="container-x mt-24">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-brand p-10 text-primary-foreground shadow-lift md:p-16">
        <div className="absolute -right-20 -top-20 size-72 rounded-full bg-accent/30 blur-3xl" />
        <div className="relative grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <h2 className="font-display text-3xl font-bold md:text-5xl">Planning your next pour?</h2>
            <p className="mt-4 max-w-xl opacity-85">Tell us your grade, quantity and site location — our team will plan the right mix and delivery schedule.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/contact" className="btn btn-accent">Request a Quote <ArrowRight className="size-4" /></Link>
            <Link to="/products" className="btn btn-ghost-light">View Products</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
