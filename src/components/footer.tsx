import { Github, Linkedin, Facebook, Mail } from "lucide-react";
import { nav, socials } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="relative border-t border-surface-border py-14">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-center justify-between gap-8 sm:flex-row">
          <a href="#home" className="font-display text-xl font-bold">
            <span className="text-gradient">Dayah</span>
            <span className="text-slate-400">.dev</span>
          </a>

          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs text-slate-400 transition-colors hover:text-accent"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {[
              { icon: Github, href: socials.github, label: "GitHub" },
              { icon: Linkedin, href: socials.linkedin, label: "LinkedIn" },
              { icon: Facebook, href: socials.facebook, label: "Facebook" },
              { icon: Mail, href: socials.email, label: "Email" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-surface-border text-slate-400 transition-colors hover:border-accent hover:text-accent"
              >
                <s.icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 border-t border-surface-border pt-6 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} Dayah. Built with React, Next.js & Tailwind CSS.
        </div>
      </div>
    </footer>
  );
}
