
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import Reveal from "@/components/ui/reveal";
import { Card } from "@/components/ui/card";
import SectionHeading from "@/components/ui/section-heading";

const highlights = [
  "Database Design",
  "ER Diagrams",
  "SQL Queries",
  "CRUD Operations",
  "Normalization",
  "PostgreSQL",
  "MySQL",
  "pgAdmin Administration",
];

const tables = [
  { name: "users", x: 40, y: 30, cols: ["id", "name", "email"] },
  { name: "orders", x: 300, y: 20, cols: ["id", "user_id", "total"] },
  { name: "products", x: 300, y: 190, cols: ["id", "name", "stock"] },
];

export default function DatabaseSection() {
  return (
    <section id="database" className="relative py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Database"
          title="Where the real architecture lives"
          description="Before a single component renders, I map the data: entities, relationships, and constraints that keep everything consistent."
        />

        <div className="mt-16 grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <Card className="overflow-hidden">
              <div className="mb-3 flex items-center gap-2 font-mono text-xs text-slate-400">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
                <span className="ml-2">schema.sql — ER preview</span>
              </div>
              <svg viewBox="0 0 620 320" className="h-auto w-full">
                <defs>
                  <marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                    <path d="M0,0 L8,4 L0,8 z" fill="#06B6D4" />
                  </marker>
                </defs>
                <motion.path
                  d="M180,60 C240,60 240,60 300,45"
                  stroke="#06B6D4"
                  strokeWidth="2"
                  fill="none"
                  markerEnd="url(#arrow)"
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.3 }}
                />
                <motion.path
                  d="M180,110 C240,150 240,190 300,210"
                  stroke="#7C3AED"
                  strokeWidth="2"
                  fill="none"
                  markerEnd="url(#arrow)"
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.5 }}
                />
                {tables.map((t, ti) => (
                  <motion.g
                    key={t.name}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: ti * 0.15 }}
                  >
                    <rect
                      x={t.x}
                      y={t.y}
                      width="150"
                      height={22 + t.cols.length * 22}
                      rx="10"
                      fill="#1E293B"
                      stroke="#293548"
                    />
                    <rect x={t.x} y={t.y} width="150" height="26" rx="10" fill="#2563EB" opacity="0.35" />
                    <text x={t.x + 12} y={t.y + 18} fill="#F8FAFC" fontSize="13" fontFamily="monospace" fontWeight="700">
                      {t.name}
                    </text>
                    {t.cols.map((c, ci) => (
                      <text
                        key={c}
                        x={t.x + 12}
                        y={t.y + 44 + ci * 22}
                        fill="#94A3B8"
                        fontSize="11"
                        fontFamily="monospace"
                      >
                        {c}
                      </text>
                    ))}
                  </motion.g>
                ))}
              </svg>
              <div className="mt-4 rounded-lg bg-black/30 p-4 font-mono text-xs leading-relaxed text-cyan-300">
                <span className="text-purple-300">SELECT</span> u.name, o.total{"\n"}
                <span className="text-purple-300">FROM</span> users u{"\n"}
                <span className="text-purple-300">JOIN</span> orders o <span className="text-purple-300">ON</span> o.user_id = u.id;
              </div>
            </Card>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="grid grid-cols-2 gap-3">
              {highlights.map((h) => (
                <div
                  key={h}
                  className="flex items-center gap-2 rounded-xl border border-surface-border bg-white/[0.02] px-4 py-3 text-sm text-slate-200"
                >
                  <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-accent" />
                  {h}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
