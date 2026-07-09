
import Reveal from "@/components/ui/reveal";
import SectionHeading from "@/components/ui/section-heading";
import { experience } from "@/lib/data";
import { Briefcase } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" className="relative py-28">
      <div className="mx-auto max-w-4xl px-6">
        <SectionHeading eyebrow="Experience" title="Developer journey" />

        <div className="relative mt-16 border-l border-surface-border pl-8">
          {experience.map((e, i) => (
            <Reveal key={e.role} delay={i * 0.1} className="relative mb-12 last:mb-0">
              <span className="absolute -left-[42px] flex h-7 w-7 items-center justify-center rounded-full bg-grad-primary ring-4 ring-surface">
                <Briefcase className="h-3.5 w-3.5 text-white" />
              </span>
              <span className="font-mono text-xs uppercase tracking-wider text-accent">
                {e.period}
              </span>
              <h3 className="mt-1 font-display text-xl font-semibold">{e.role}</h3>
              <p className="mt-0.5 text-sm text-slate-400">{e.org}</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">{e.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
