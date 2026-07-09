
import { Code2, Server, Database, Sparkles } from "lucide-react";
import Reveal from "@/components/ui/reveal";
import { Card } from "@/components/ui/card";
import SectionHeading from "@/components/ui/section-heading";
import Counter from "@/components/ui/counter";
import { stats } from "@/lib/data";

const pillars = [
  {
    icon: Code2,
    title: "Frontend craftsmanship",
    desc: "Interfaces built with React and Next.js that feel fast and stay accessible.",
  },
  {
    icon: Server,
    title: "Backend reliability",
    desc: "PHP/Laravel and Node.js services designed to hold up under real traffic.",
  },
  {
    icon: Database,
    title: "Database expertise",
    desc: "Normalized, well-indexed schemas across MySQL and PostgreSQL, run through pgAdmin.",
  },
  {
    icon: Sparkles,
    title: "Clean code philosophy",
    desc: "Readable, reusable, and documented — code a teammate can pick up without a walkthrough.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="About"
          title="A developer who thinks in systems, not just screens"
          description="Every interface I build sits on top of a database and an architecture I care about just as much as the pixels."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <Card className="h-full hover:-translate-y-1">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-grad-primary">
                  <p.icon className="h-5 w-5 text-white" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm text-slate-400">{p.desc}</p>
              </Card>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <Card className="text-center">
                <div className="font-display text-4xl font-bold text-gradient">
                  <Counter value={s.value} suffix={s.suffix} />
                </div>
                <div className="mt-2 text-xs uppercase tracking-wide text-slate-400">
                  {s.label}
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
