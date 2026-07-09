
import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Send, CheckCircle2, User, MessageSquare, FileText } from "lucide-react";
import Reveal from "@/components/ui/reveal";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/ui/section-heading";

const fieldClass =
  "w-full rounded-xl border border-surface-border bg-white/[0.03] py-3 pl-11 pr-4 text-sm text-ink placeholder:text-slate-500 outline-none transition-colors focus:border-accent";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sent");
    setTimeout(() => setStatus("idle"), 4000);
  }

  return (
    <section id="contact" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something reliable"
          description="Have a project in mind? Tell me about it and I'll get back to you within a day or two."
        />

        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <Card className="flex h-full flex-col justify-between">
              <div className="space-y-6">
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-grad-primary">
                    <Mail className="h-4 w-4 text-white" />
                  </span>
                  <div>
                    <div className="text-sm font-semibold">Email</div>
                    <div className="text-sm text-slate-400">hello@dayah.dev</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-grad-primary">
                    <MapPin className="h-4 w-4 text-white" />
                  </span>
                  <div>
                    <div className="text-sm font-semibold">Working from</div>
                    <div className="text-sm text-slate-400">Remote — available worldwide</div>
                  </div>
                </div>
              </div>
              <p className="mt-8 text-xs leading-relaxed text-slate-500">
                Prefer email or a quick call first? Reach out directly and I&apos;ll share
                availability for a short discovery chat.
              </p>
            </Card>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-3">
            <Card>
              <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="relative">
                  <User className="pointer-events-none absolute left-4 top-3.5 h-4 w-4 text-slate-500" />
                  <input required type="text" placeholder="Your name" className={fieldClass} />
                </div>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-4 top-3.5 h-4 w-4 text-slate-500" />
                  <input required type="email" placeholder="Your email" className={fieldClass} />
                </div>
                <div className="relative sm:col-span-2">
                  <FileText className="pointer-events-none absolute left-4 top-3.5 h-4 w-4 text-slate-500" />
                  <input required type="text" placeholder="Subject" className={fieldClass} />
                </div>
                <div className="relative sm:col-span-2">
                  <MessageSquare className="pointer-events-none absolute left-4 top-3.5 h-4 w-4 text-slate-500" />
                  <textarea
                    required
                    rows={5}
                    placeholder="Tell me about your project..."
                    className={`${fieldClass} resize-none`}
                  />
                </div>
                <div className="sm:col-span-2">
                  <Button type="submit" className="w-full sm:w-auto">
                    {status === "sent" ? (
                      <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex items-center gap-2"
                      >
                        <CheckCircle2 className="h-4 w-4" /> Message Sent
                      </motion.span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Send className="h-4 w-4" /> Send Message
                      </span>
                    )}
                  </Button>
                </div>
              </form>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
