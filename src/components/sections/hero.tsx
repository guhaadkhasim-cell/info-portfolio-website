
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Download, Mail, FolderGit2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DEVICON } from "@/lib/data";

const roles = [
  "Full Stack Web Developer",
  "System Developer",
  "Database Specialist",
];

const floatIcons = [
  { icon: DEVICON("react"), top: "10%", left: "4%", size: 40, delay: 0 },
  { icon: DEVICON("nextjs"), top: "72%", left: "6%", size: 38, delay: 0.4 },
  { icon: DEVICON("postgresql"), top: "80%", left: "88%", size: 40, delay: 0.8 },
  { icon: DEVICON("typescript"), top: "6%", left: "58%", size: 36, delay: 1.2 },
  { icon: DEVICON("nodejs"), top: "42%", left: "2%", size: 32, delay: 1.6 },
  { icon: DEVICON("mysql"), top: "20%", left: "92%", size: 34, delay: 2 },
];

function useTypewriter(words: string[], speed = 70, pause = 1400) {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[index % words.length];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && text.length < current.length) {
      timeout = setTimeout(() => setText(current.slice(0, text.length + 1)), speed);
    } else if (!deleting && text.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text.length > 0) {
      timeout = setTimeout(() => setText(current.slice(0, text.length - 1)), speed / 2);
    } else if (deleting && text.length === 0) {
      setDeleting(false);
      setIndex((i) => i + 1);
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, index, words, speed, pause]);

  return text;
}

export default function Hero() {
  const typed = useTypewriter(roles);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-grid pt-28 pb-16"
    >
      <div className="pointer-events-none absolute inset-0 bg-grad-radial" />
      <div className="pointer-events-none absolute -top-40 left-1/3 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-primary/20 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-secondary/20 blur-[100px]" />

      {floatIcons.map((f, i) => (
        <motion.img
          key={i}
          src={f.icon}
          alt=""
          aria-hidden
          width={f.size}
          height={f.size}
          className="pointer-events-none absolute hidden opacity-70 drop-shadow-lg lg:block"
          style={{ top: f.top, left: f.left }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 0.7, y: [0, -16, 0] }}
          transition={{
            opacity: { duration: 0.6, delay: f.delay },
            y: { duration: 5 + i, repeat: Infinity, ease: "easeInOut", delay: f.delay },
          }}
        />
      ))}

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="mx-auto max-w-2xl text-center lg:mx-0 lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-surface-border px-4 py-1.5 font-mono text-xs text-accent lg:mx-0"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
            Available for new projects
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-5xl font-bold leading-[1.05] sm:text-6xl md:text-7xl"
          >
            Hi, I&apos;m <span className="text-gradient">Dayah</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-5 flex h-8 items-center justify-center font-mono text-lg text-slate-300 sm:text-xl lg:justify-start"
          >
            <span>{typed}</span>
            <span className="ml-1 h-6 w-[2px] animate-blink bg-accent" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mx-auto mt-6 max-w-xl text-slate-400 lg:mx-0"
          >
            I design and build scalable, secure, user-friendly web applications and
            business systems — from the interface down to the database schema.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
          >
            <Button asChild>
              <a href="#projects">
                <FolderGit2 className="h-4 w-4" /> View Projects
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href="/dayah-cv.pdf" download>
                <Download className="h-4 w-4" /> Download CV
              </a>
            </Button>
            <Button asChild variant="ghost">
              <a href="#contact">
                <Mail className="h-4 w-4" /> Contact Me
              </a>
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-sm lg:mx-0"
        >
          <motion.div
            className="absolute -inset-3 rounded-[2rem] bg-grad-primary opacity-60 blur-2xl"
            animate={{ opacity: [0.4, 0.7, 0.4] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />

          <div className="gradient-border relative overflow-hidden rounded-[1.75rem] bg-surface-card p-2 shadow-2xl shadow-primary/20">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.4rem]">
              <img
                src="/images/dayah-photo.jpg"
                alt="Dayah — Full Stack Web Developer"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface/70 via-transparent to-transparent" />
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: -20, y: 10 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="glass absolute -left-6 bottom-8 hidden items-center gap-3 rounded-2xl px-4 py-3 sm:flex"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-grad-primary">
              <img src={DEVICON("postgresql")} alt="" className="h-5 w-5" />
            </span>
            <div>
              <div className="text-xs font-semibold text-ink">Database Specialist</div>
              <div className="text-[11px] text-slate-400">MySQL · PostgreSQL</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20, y: -10 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.6, delay: 1.1 }}
            className="glass absolute -right-4 -top-4 hidden items-center gap-2 rounded-2xl px-3.5 py-2.5 sm:flex"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            <span className="font-mono text-[11px] text-slate-200">Open to work</span>
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-slate-500 hover:text-accent"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
      >
        <ArrowDown className="h-5 w-5" />
      </motion.a>
    </section>
  );
}
