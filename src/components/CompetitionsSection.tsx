import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { ArrowUpRight, BookOpen, X } from "lucide-react";
import { COMPETITIONS_LIST } from "../data/portfolioData";
import type { Competition } from "../types/portfolio";
import { Reveal } from "./ScrollMotion";

const EventArchive = lazy(() => import("./EventArchive").catch(() => ({
  default: () => <p role="alert" className="text-center py-12">The archive couldn’t load. Refresh the page to try again.</p>,
})));

const highlights = COMPETITIONS_LIST.filter(event =>
  event.awardRank === "Winner" || event.awardRank === "1st" || event.awardRank === "4th"
).sort((a,b) => b.startDate.localeCompare(a.startDate));

function ArchiveDialog({ initial, close }: { initial: Competition | null; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    return () => {
      dialog.close();
      document.body.style.overflow = overflow;
    };
  }, []);
  return (
    <dialog ref={ref} aria-labelledby="archive-heading" onCancel={e => { if (e.target === e.currentTarget) close(); }}
      className="m-auto w-screen h-dvh max-w-none max-h-none open:flex open:flex-col overflow-hidden overscroll-contain bg-[#090b10] text-white backdrop:bg-black/90">
      <header className="shrink-0 z-30 flex justify-between items-center px-4 sm:px-8 py-3 mb-4 bg-[#090b10]/95 border-b border-white/10">
        <h2 id="archive-heading" className="font-semibold text-xl">Competition archive</h2>
        <button type="button" aria-label="Close archive" className="rounded-full p-3 hover:bg-white/10 cursor-pointer" onClick={close}><X size={20}/></button>
      </header>
      <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain">
      <Suspense fallback={<p role="status" className="text-center py-12 text-cyan-300">Opening archive…</p>}>
        <EventArchive initial={initial}/>
      </Suspense>
      </div>
    </dialog>
  );
}

export function CompetitionsSection() {
  const [archive, setArchive] = useState<{ initial: Competition | null } | null>(null);
  return (
    <section id="competitions" aria-labelledby="competitions-heading" className="relative z-10 mx-auto max-w-5xl px-5 py-20 sm:px-8">
      <div className="h-[36svh] min-h-52 max-h-96 pointer-events-none" aria-hidden="true" />
      <Reveal>
        <div className="bg-[#0a0b10]/95 border-y border-white/15 px-4 sm:px-9 py-8">
          <div className="flex flex-wrap gap-3 justify-between items-baseline mb-6">
            <h2 id="competitions-heading" className="text-4xl sm:text-6xl font-bold tracking-tight bg-gradient-to-b from-white via-slate-400 to-white text-transparent bg-clip-text">Recognition<span className="text-cyan-300">.</span></h2>
            <span className="font-mono uppercase text-xs text-cyan-300 tracking-widest">2025 — 2026</span>
          </div>
          {highlights.map(event => (
            <button key={event.id} type="button" onClick={() => setArchive({ initial:event })}
              className="group w-full border-t border-white/10 text-left flex gap-3 py-5 items-center cursor-pointer hover:bg-white/[.03]">
              <span className="flex-1 grid sm:grid-cols-[45%_1fr] gap-1">
                <strong className="text-[#e8c783]">{event.result}</strong>
                <span>{event.title}</span>
              </span>
              <ArrowUpRight className="text-zinc-400 group-hover:text-cyan-300" size={18}/>
            </button>
          ))}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/10">
            <button type="button" onClick={() => setArchive({initial:null})}
              className="inline-flex gap-2 items-center px-5 py-3 bg-[#00f0ff] text-zinc-950 font-bold text-sm rounded-full cursor-pointer hover:bg-cyan-200">
              <BookOpen size={18}/> Open my competition archive
            </button>
            <span className="text-sm text-zinc-400">{COMPETITIONS_LIST.length} events · Photos &amp; certificates</span>
          </div>
        </div>
      </Reveal>
      {archive && <ArchiveDialog initial={archive.initial} close={() => setArchive(null)} />}
    </section>
  );
}
