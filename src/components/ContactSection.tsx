import { useState } from "react";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { HARSHIL_BIO } from "../data/portfolioData";
import { Reveal } from "./ScrollMotion";

const CONVERSATIONS = [
  { id: "opportunity", label: "Talk about an opportunity", subject: "A role or opportunity" },
  { id: "collaboration", label: "Build something together", subject: "A project collaboration" },
  { id: "hello", label: "Just say hello", subject: "Hello" },
] as const;

export function ContactSection() {
  const [selected, setSelected] = useState<(typeof CONVERSATIONS)[number]["id"]>("opportunity");
  const conversation = CONVERSATIONS.find((item) => item.id === selected) ?? CONVERSATIONS[0];
  const mailto = `mailto:${HARSHIL_BIO.email}?subject=${encodeURIComponent(conversation.subject)}`;

  return (
    <section id="contact" aria-labelledby="contact-heading" className="relative z-10 px-4 py-20 sm:px-6">
      <Reveal className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#0B0C11]/90 p-6 shadow-2xl backdrop-blur-xl sm:p-10 lg:p-14">
          <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl" aria-hidden="true" />
          <div className="relative grid gap-10 lg:grid-cols-[1fr_0.85fr] lg:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#00F0FF]">Contact · Open channel</p>
              <h2 id="contact-heading" className="mt-3 max-w-xl text-3xl font-bold tracking-tight text-white sm:text-5xl">
                Good work starts with a good conversation.
              </h2>
              <p className="mt-4 max-w-lg text-zinc-400">
                Pick what brought you here. I’ll open a direct email with a relevant subject—no form, no waiting room.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href={HARSHIL_BIO.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 min-h-[44px] rounded-full border border-white/10 px-4 py-2 text-sm text-zinc-300 transition hover:border-white/30 hover:text-white">
                  <Github className="h-4 w-4" aria-hidden="true" /> GitHub
                </a>
                <a href={HARSHIL_BIO.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 min-h-[44px] rounded-full border border-white/10 px-4 py-2 text-sm text-zinc-300 transition hover:border-white/30 hover:text-white">
                  <Linkedin className="h-4 w-4" aria-hidden="true" /> LinkedIn
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-black/30 p-4 sm:p-5">
              <p className="px-1 text-xs font-mono uppercase tracking-[0.16em] text-zinc-500">Choose a conversation</p>
              <div className="mt-3 space-y-2">
                {CONVERSATIONS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={selected === item.id}
                    onClick={() => setSelected(item.id)}
                    className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left text-sm transition ${
                      selected === item.id
                        ? "border-cyan-300/40 bg-cyan-300/10 text-white"
                        : "border-white/5 bg-white/[0.02] text-zinc-400 hover:border-white/20 hover:text-white"
                    }`}
                  >
                    {item.label}
                    <span className={`h-2 w-2 rounded-full ${selected === item.id ? "bg-[#00F0FF]" : "bg-zinc-700"}`} />
                  </button>
                ))}
              </div>
              <a href={mailto} className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#00F0FF] px-5 py-3 font-semibold text-zinc-950 transition hover:bg-cyan-200">
                <Mail className="h-4 w-4" aria-hidden="true" />
                Start the conversation
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
