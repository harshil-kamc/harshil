import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { Reveal } from "./ScrollMotion";

const Lanyard = lazy(() => import("./Lanyard").catch(() => ({
  default: function BadgeUnavailable({ onReady }: { onReady: (ok: boolean) => void }) {
    useEffect(() => onReady(false), [onReady]);
    return null;
  },
})));

type ReadyProps = { onReady: () => void };

function LanyardBadge({ onReady }: ReadyProps) {
  const [rendered, setRendered] = useState(false);
  const [back, setBack] = useState(false);
  const finish = useCallback((success: boolean) => {
    setRendered(success);
    onReady();
  }, [onReady]);

  return (
    <div data-badge-ready={rendered} className="relative mx-auto h-[430px] w-full max-w-[390px] sm:h-[500px]">
      {!rendered && (
        <button type="button" className="absolute inset-0 flex items-center justify-center cursor-pointer"
          aria-label="Flip experience badge" onClick={() => setBack(value => !value)}>
          <img className="h-[60%] max-w-[72%] object-contain" alt="Hyderabad City Police internship ID card"
            crossOrigin="anonymous" src={back ? "/experience-card-back.svg" : "/experience-card-front.svg"} />
        </button>
      )}
      <Suspense fallback={null}>
        <Lanyard frontImage="/experience-card-front.svg" backImage="/experience-card-back.svg"
          orientation="portrait" interactive intro onReady={finish}
          style={{ visibility: rendered ? "visible" : "hidden" }} />
      </Suspense>
    </div>
  );
}

export function ExperienceSection({ onReady }: ReadyProps) {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="relative z-10 px-4 py-20 sm:px-6">
      <h2 id="experience-heading" className="sr-only">Experience</h2>
      <div className="h-32 sm:h-52 min-h-[8rem] sm:min-h-[13rem] w-full pointer-events-none" aria-hidden="true" />
      <Reveal className="mx-auto w-full">
        <article className="grid items-center gap-8 md:grid-cols-[minmax(280px,390px)_minmax(80px,1fr)_minmax(280px,420px)]">
          <div className="relative mx-auto w-full max-w-[390px] overflow-hidden rounded-3xl md:mx-0">
            <LanyardBadge onReady={onReady} />
            <p className="pb-2 text-center text-xs text-zinc-500">Drag the experience badge; tap it to turn it over.</p>
          </div>

          <div className="hidden min-h-[430px] md:block" aria-hidden="true" />

          <div className="py-2 md:justify-self-end md:py-8">
            <h3 className="text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
              Student Developer Intern
            </h3>
            <p className="mt-3 text-lg font-medium text-[#38BDF8]">
              Hyderabad City Security Council (HCSC)
            </p>

            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-1 text-sm text-zinc-300">
              <span>Nov 2026 – Present</span>
              <span>Hyderabad · On-site</span>
            </div>

            <p className="mt-6 max-w-md text-base leading-7 text-zinc-300">
              I’m developing a training dashboard for the Hyderabad City Police Training Centre. I work with officers and the technical team to plan how trainers manage batches and who can access each part of the dashboard.
            </p>

            <div className="mt-7 inline-flex items-center gap-2 rounded-full bg-cyan-300/10 px-3 py-1.5 text-xs font-medium text-[#67E8F9]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#00F0FF]" />
              React · Node.js · PostgreSQL
            </div>

            <a
              href="https://www.hyderabadpolice.gov.in/"
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-flex items-center min-h-11 text-sm font-semibold text-[#00F0FF] underline decoration-transparent underline-offset-4 transition-colors hover:text-white hover:decoration-current"
            >
              Hyderabad City Police
            </a>
          </div>
        </article>
      </Reveal>
    </section>
  );
}
