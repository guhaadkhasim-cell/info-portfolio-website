
import Reveal from "@/components/ui/reveal";
import SectionHeading from "@/components/ui/section-heading";
import { education } from "@/lib/data";
import { GraduationCap } from "lucide-react";

export default function Education() {
  return (
    <section id="education" className="relative py-28">
      <div className="mx-auto max-w-4xl px-6">
        <SectionHeading eyebrow="Education" title="Learning path" />

        <div className="relative mt-16 border-l border-surface-border pl-8">
          {education.map((e, i) => (
            <Reveal key={e.title} delay={i * 0.1} className="relative mb-12 last:mb-0">
              <span className="absolute -left-[42px] flex h-7 w-7 items-center justify-center rounded-full bg-grad-primary ring-4 ring-surface">
                <GraduationCap className="h-3.5 w-3.5 text-white" />
              </span>
              <span className="font-mono text-xs uppercase tracking-wider text-accent">
                {e.period}
              </span>
              <h3 className="mt-1 font-display text-xl font-semibold">{e.title}</h3>
              <p className="mt-0.5 text-sm text-slate-400">{e.org}</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">{e.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
