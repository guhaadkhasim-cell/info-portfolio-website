
import SectionHeading from "@/components/ui/section-heading";
import { technologies } from "@/lib/data";

export default function Technologies() {
  const loopItems = [...technologies, ...technologies];

  return (
    <section id="technologies" className="relative py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Technologies"
          title="The stack behind the work"
        />
      </div>

      <div className="relative mt-14 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-surface to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-surface to-transparent" />
        <div className="flex w-max animate-marquee gap-10">
          {loopItems.map((t, i) => (
            <div
              key={`${t.name}-${i}`}
              className="flex w-28 flex-shrink-0 flex-col items-center gap-3 opacity-80 transition-opacity hover:opacity-100"
            >
              <img src={t.icon} alt={t.name} width={44} height={44} />
              <span className="text-xs text-slate-400">{t.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
