
import { motion } from "framer-motion";
import Reveal from "@/components/ui/reveal";
import { Card } from "@/components/ui/card";
import SectionHeading from "@/components/ui/section-heading";
import { skillGroups } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="relative py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Skills"
          title="Tools I reach for every day"
          description="A balanced stack across the browser, the server, and the database."
        />

        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {skillGroups.map((group, gi) => (
            <Reveal key={group.title} delay={gi * 0.1}>
              <Card>
                <h3 className="font-display text-lg font-semibold text-accent">
                  {group.title}
                </h3>
                <div className="mt-6 space-y-5">
                  {group.skills.map((skill, i) => (
                    <div key={skill.name}>
                      <div className="mb-2 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <img src={skill.icon} alt="" width={18} height={18} className="opacity-90" />
                          <span className="text-sm text-slate-200">{skill.name}</span>
                        </div>
                        <span className="font-mono text-xs text-slate-400">{skill.level}%</span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/5">
                        <motion.div
                          className="h-full rounded-full bg-grad-primary"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: i * 0.05, ease: "easeOut" }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
