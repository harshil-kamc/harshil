import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { ArrowUpRight, BriefcaseBusiness, CalendarDays, MapPin } from "lucide-react";
import { Reveal } from "./ScrollMotion";

const Lanyard = lazy(() => import("./Lanyard"));

function LanyardBadge() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [nearViewport, setNearViewport] = useState(false);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNearViewport(true);
          observer.disconnect();
        }
      },
      { rootMargin: "160px" }
    );
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={stageRef} className="relative mx-auto h-[430px] w-full max-w-[390px] sm:h-[500px]">
      {nearViewport && (
        <Suspense fallback={null}>
          <Lanyard
            frontImage="/experience-card-front.svg"
            backImage="/experience-card-back.svg"
            orientation="portrait"
            interactive
            intro
            className="absolute inset-0"
          />
        </Suspense>
      )}
    </div>
  );
}

export function ExperienceSection() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="relative z-10 px-4 py-20 sm:px-6">
      <div className="h-52 min-h-[13rem] w-full pointer-events-none" aria-hidden="true" />
      <Reveal className="mx-auto w-full">
       
        <article className="grid items-center gap-8 md:grid-cols-[minmax(280px,390px)_minmax(80px,1fr)_minmax(280px,420px)]">
          <div className="relative mx-auto w-full max-w-[390px] overflow-hidden rounded-3xl md:mx-0">
            <LanyardBadge />
            <p className="pb-2 text-center text-xs text-zinc-500">Drag the experience badge; tap it to turn it over.</p>
          </div>

          <div className="hidden min-h-[430px] md:block" aria-hidden="true" />

          <div className="py-2 md:justify-self-end md:py-8">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-300/20 bg-cyan-300/10 text-[#00F0FF]">
                <BriefcaseBusiness className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-500">Software Developer Intern</p>
                <h3 className="mt-1 text-xl font-semibold text-white sm:text-2xl">Hyderabad City Police Department</h3>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-zinc-400">
              <span className="inline-flex items-center gap-2">
                <CalendarDays className="h-4 w-4 text-[#00F0FF]" aria-hidden="true" />
                Nov 5, 2026 - Feb 5, 2027 (expected)
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#00F0FF]" aria-hidden="true" />
                Hyderabad, India
              </span>
            </div>

            <p className="mt-6 max-w-xl text-[15px] leading-7 text-zinc-300">
              Building a software application for City Police Training Center (CPTC).
            </p>

            <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-xs font-medium text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
              In progress • 3-month internship
            </div>

            <a
              href="https://www.hyderabadpolice.gov.in/"
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-[#00F0FF] transition-colors hover:text-white"
            >
              Hyderabad City Police
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </article>
      </Reveal>
    </section>
  );
}
