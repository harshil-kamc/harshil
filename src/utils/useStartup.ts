import { useCallback, useEffect, useState } from "react";
import { DEFAULT_PARTICLE_IMAGES } from "../data/portfolioData";

// Completion is weighted by feature, never by elapsed time or downloaded bytes.
const weights = { fonts: 15, artwork: 25, projects: 25, badge: 35 };
type Task = keyof typeof weights;

export function useStartup(playing: boolean) {
  const [ready, setReady] = useState<Partial<Record<Task, boolean>>>({});
  const [expired, setExpired] = useState(false);
  const complete = useCallback((task: Task) => {
    setReady(prev => prev[task] ? prev : { ...prev, [task]: true });
  }, []);
  const badgeReady = useCallback(() => complete("badge"), [complete]);

  useEffect(() => {
    if (!playing) return;
    let alive = true;
    const finish = (task: Task) => { if (alive) complete(task); };
    // Prefer a usable static badge over holding the intro on a slow connection.
    const deadline = window.setTimeout(() => setExpired(true), 3000);
    // Do not gate the portfolio on third-party thumbnails or private certificates.
    const decode = (selector: string) => Array.from(document.querySelectorAll<HTMLImageElement>(selector), img => {
      img.loading = "eager";
      return img.decode();
    });
    const portrait = new Image();
    portrait.src = DEFAULT_PARTICLE_IMAGES[0];
    Promise.allSettled([portrait.decode(), ...decode("#skills img")]).then(() => finish("artwork"));
    Promise.allSettled(decode('#projects img[src^="/projects/"]')).then(() => finish("projects"));
    Promise.allSettled([
      document.fonts.load('700 32px "Space Grotesk"'),
      document.fonts.load('500 32px Fraunces'),
      document.fonts.load('italic 300 32px Fraunces'),
    ]).then(() => finish("fonts"));
    return () => { alive = false; clearTimeout(deadline); };
  }, [playing, complete]);

  const progress = expired ? 100 : (Object.keys(weights) as Task[])
    .reduce((total, key) => total + (ready[key] ? weights[key] : 0), 0);
  return { progress, badgeReady };
}
