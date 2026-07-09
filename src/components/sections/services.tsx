
import * as Icons from "lucide-react";
import Reveal from "@/components/ui/reveal";
import { Card } from "@/components/ui/card";
import SectionHeading from "@/components/ui/section-heading";
import { services } from "@/lib/data";

export default function Services() {
  return (
    <section id="services" className="relative py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Services"
          title="How I can help"
          description="From a single feature to a full business system, built end to end."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => {
            const Icon = (Icons as any)[s.icon] ?? Icons.Sparkles;
            return (
              <Reveal key={s.title} delay={i * 0.06}>
                <Card className="group h-full hover:-translate-y-1.5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-surface-border bg-white/5 text-accent transition-colors group-hover:bg-grad-primary group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm text-slate-400">{s.desc}</p>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
