import { lazy, Suspense, useEffect, useRef, useState } from "react";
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
      <h2 id="experience-heading" className="sr-only">Experience</h2>
      <div className="h-32 sm:h-52 min-h-[8rem] sm:min-h-[13rem] w-full pointer-events-none" aria-hidden="true" />
      <Reveal className="mx-auto w-full">
        <article className="grid items-center gap-8 md:grid-cols-[minmax(280px,390px)_minmax(80px,1fr)_minmax(280px,420px)]">
          <div className="relative mx-auto w-full max-w-[390px] overflow-hidden rounded-3xl md:mx-0">
            <LanyardBadge />
            <p className="pb-2 text-center text-xs text-zinc-500">Drag the experience badge; tap it to turn it over.</p>
          </div>

          <div className="hidden min-h-[430px] md:block" aria-hidden="true" />

          <div className="py-2 md:justify-self-end md:py-8">
            <h3 className="text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
              Software Developer Intern
            </h3>
            <p className="mt-3 text-lg font-medium text-[#38BDF8]">
              Hyderabad City Police Department
            </p>

            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-1 text-sm text-zinc-300">
              <span>Nov 5, 2026 – Feb 5, 2027 (expected)</span>
              <span>Hyderabad, India</span>
            </div>

            <p className="mt-6 max-w-md text-base leading-7 text-zinc-300">
              Building a software application for the City Police Training Center (CPTC).
            </p>

            <div className="mt-7 inline-flex items-center gap-2 rounded-full bg-cyan-300/10 px-3 py-1.5 text-xs font-medium text-[#67E8F9]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#00F0FF]" />
              In progress · 3-month internship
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
