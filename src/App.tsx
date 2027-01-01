import { useStartup } from "./utils/useStartup";
import { currentProject } from "./utils/projectSeo";
﻿import { useState, useEffect, useCallback } from "react";
import { ParticleCanvasManager } from "./components/ParticleCanvasManager";
import { HeroSection } from "./components/HeroSection";
import { AboutSection } from "./components/AboutSection";
import { CompetitionsSection } from "./components/CompetitionsSection";
import { ProjectsSection } from "./components/ProjectsSection";
import { ExperienceSection } from "./components/ExperienceSection";
import { SkillsSection } from "./components/SkillsSection";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { PlaygroundModal } from "./components/PlaygroundModal";
import { ResumeModal } from "./components/ResumeModal";
import { NotFoundPage } from "./components/NotFoundPage";
import { DotCount } from "./components/ui/dot-count";
import { DEFAULT_PARTICLE_IMAGES } from "./data/portfolioData";
import { trackNewVisitor, trackParticleLabOpened } from "./utils/notificationTracker";

const INTRO_SESSION_KEY = "portfolio-intro-v1";

const hasSeenIntro = () => {
  try {
    return sessionStorage.getItem(INTRO_SESSION_KEY) === "1";
  } catch {
    return false;
  }
};



const HERO_SEQUENCE = [
  "Hi",
  "I'm Harshil",
  ...DEFAULT_PARTICLE_IMAGES,
];

// Sections whose particle word alternates with a 3D shape (GPU engine only; the 2D engine shows the word)
const SECTION_SEQUENCES: Record<string, string[]> = {
  hero: HERO_SEQUENCE,
  competitions: ["SHAPE:trophy", "RECOGNITION"],
  skills: ["SKILLS"],
};

function PortfolioApp() {
  const [introState, setIntroState] = useState<"playing" | "revealing" | "done">(() =>
    currentProject() || hasSeenIntro() ? "done" : "playing"
  );
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [formationPulse, setFormationPulse] = useState(0);
  const [isPlaygroundOpen, setIsPlaygroundOpen] = useState<boolean>(false);
  const [isResumeOpen, setIsResumeOpen] = useState<boolean>(false);
  const [customSequence, setCustomSequence] = useState<string[] | null>(null);
  const [currentWord, setCurrentWord] = useState<string>("Hi");
  const [particleMode, setParticleMode] = useState<"text" | "image">("text");
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [imageErrorMessage, setImageErrorMessage] = useState<string | null>(null);
  const [imageParticleSize, setImageParticleSize] = useState<number>(3);
  const [imageParticleCount, setImageParticleCount] = useState<number>(160);

  // Track initial visitor session (once per session, no PII, no referrer)
  useEffect(() => {
    trackNewVisitor();
  }, []);

  useEffect(() => {
    if (introState !== "revealing") return;
    try {
      sessionStorage.setItem(INTRO_SESSION_KEY, "1");
    } catch {}
  }, [introState]);

  // Track Particle Lab opening
  const handleOpenPlayground = () => {
    trackParticleLabOpened();
    setIsPlaygroundOpen(true);
  };

  // Scroll Section Intersection Observer
  useEffect(() => {
    const sectionIds = ["hero", "about", "projects", "experience", "skills", "competitions", "contact"];

    const handleScroll = () => {
      if (customSequence || particleMode === "image") return; // Don't override if custom sequence or image mode active

      const contact = document.getElementById("contact");
      const atContact = contact && contact.getBoundingClientRect().top <= window.innerHeight * .62;
      const scrollPosition = window.innerHeight / 3;

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.getBoundingClientRect().top;
          const height = el.offsetHeight;

          if (atContact ? id === "contact" : scrollPosition >= top && scrollPosition < top + height) {
            if (activeSection !== id) {
              setActiveSection(id);
              setFormationPulse((pulse) => pulse + 1);

              // Update particle canvas word based on section
              switch (id) {
                case "hero":
                  setCurrentWord("HI");
                  break;
                case "about":
                  setCurrentWord("ABOUT");
                  break;
                case "competitions":
                  setCurrentWord("RECOGNITION");
                  break;
                case "projects":
                  setCurrentWord("PROJECTS");
                  break;
                case "experience":
                  setCurrentWord("EXPERIENCE");
                  break;
                case "skills":
                  setCurrentWord("SKILLS");
                  break;
                case "contact":
                  setCurrentWord("SHAPE:plane");
                  break;
              }
            }
            break;
          }
        }
      }
    };

    handleScroll();
    window.addEventListener("resize", handleScroll);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => { window.removeEventListener("scroll", handleScroll); window.removeEventListener("resize", handleScroll); };
  }, [activeSection, customSequence, particleMode, introState]);

  const closeResume = useCallback(() => setIsResumeOpen(false), []);

  const handleApplyCustomWord = (words: string[]) => {
    setParticleMode("text");
    setImageUrl(null);
    setImageErrorMessage(null);
    setCustomSequence(words);
    if (words.length > 0) {
      setCurrentWord(words[0] || "HARSHIL");
    }
  };

  const handleApplyImage = (url: string) => {
    setParticleMode("image");
    setImageUrl(url);
    setImageErrorMessage(null);
  };

  const handleSwitchToTextMode = () => {
    setParticleMode("text");
    setImageUrl(null);
    setImageErrorMessage(null);
  };

  const handleResetCustom = () => {
    setCustomSequence(null);
    setParticleMode("text");
    setImageUrl(null);
    setImageErrorMessage(null);
    setActiveSection("hero");
    setCurrentWord("HI");
  };

  const introVisible = introState !== "done";
  const playing = introState === "playing";
  const startup = useStartup(playing);

  return (
    <div className="relative min-h-[100dvh] overflow-x-clip bg-black text-[#F5F5F5] selection:bg-[#00F0FF] selection:text-zinc-950 font-sans">
      <div inert={playing} className="contents">
          {/* Background Interactive Particle Canvas */}
          <ParticleCanvasManager
            currentWord={currentWord}
            wordSequence={customSequence || SECTION_SEQUENCES[activeSection]}
            autoCycle={!playing && !!(customSequence || SECTION_SEQUENCES[activeSection])}
            cycleInterval={260}
            interactiveMode={true}
            mode={particleMode}
            showBackdrop={activeSection === "hero" && currentWord !== "ABOUT" && particleMode === "text"}
            imageUrl={imageUrl}
            onImageError={(err) => setImageErrorMessage(err)}
            imageParticleSize={imageParticleSize}
            imageParticleCount={imageParticleCount}
            holdOnLast={activeSection === "hero" && !customSequence && particleMode === "text"}
            restartKey={activeSection === "hero" ? "hero" : activeSection}
            formationPulse={formationPulse}
          />

          {/* Override Banner if Custom Text Sequence or Image Mode Active */}
          {(customSequence || particleMode === "image") && (
            <div className="fixed top-20 left-1/2 -translate-x-1/2 z-40 bg-[#0891B2]/25 backdrop-blur-md border border-[#00F0FF]/40 px-4 py-1.5 rounded-full text-[11px] sm:text-xs font-mono text-[#38BDF8] flex items-center gap-3 shadow-2xl max-w-[calc(100vw-2rem)]">
              {particleMode === "image" ? (
                <span>Image Particle Mode Active</span>
              ) : (
                <span>Custom Sequence Active: [{customSequence?.join(", ")}]</span>
              )}
              <button
                onClick={handleResetCustom}
                className="underline hover:text-white font-bold cursor-pointer shrink-0 min-h-11 px-1"
              >
                Reset Scroll Mode
              </button>
            </div>
          )}

          {/* Error notification if image load or CORS fails */}
          {imageErrorMessage && (
            <div className="fixed top-32 left-1/2 -translate-x-1/2 z-40 bg-rose-950/40 backdrop-blur-md border border-rose-500/40 px-4 py-2 rounded-2xl text-xs text-rose-300 shadow-2xl flex items-center gap-3 w-[calc(100vw-2rem)] max-w-md">
              <span className="min-w-0 flex-1">{imageErrorMessage}</span>
              <button
                onClick={() => setImageErrorMessage(null)}
                className="font-bold underline text-white cursor-pointer shrink-0 min-h-11 px-2"
              >
                Dismiss
              </button>
            </div>
          )}

          {/* Main Content Sections (Overlays over the particle canvas) */}
          <main className="relative z-10">
            <HeroSection
              onOpenPlayground={handleOpenPlayground}
              onOpenResume={() => setIsResumeOpen(true)}
            />
            <AboutSection />
            <ProjectsSection />
            <ExperienceSection onReady={startup.badgeReady} />
            <SkillsSection />
            <CompetitionsSection />
            <ContactSection />
            <Footer />
          </main>

          {/* Particle Lab Playground Modal */}
          <PlaygroundModal
            isOpen={isPlaygroundOpen}
            onClose={() => setIsPlaygroundOpen(false)}
            onApplyCustomWord={handleApplyCustomWord}
            onApplyImage={handleApplyImage}
            onSwitchToTextMode={handleSwitchToTextMode}
            currentWordSequence={customSequence || HERO_SEQUENCE}
            activeMode={particleMode}
            currentImageUrl={imageUrl}
            imageParticleSize={imageParticleSize}
            imageParticleCount={imageParticleCount}
            onImageParticleSizeChange={setImageParticleSize}
            onImageParticleCountChange={setImageParticleCount}
          />

          {/* Read-only RÃ©sumÃ© Viewer */}
          <ResumeModal isOpen={isResumeOpen} onClose={closeResume} />
      </div>

      {introVisible && (
        <div style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
          <DotCount
            mark="Ready"
            progress={startup.progress}
            color="#00F0FF"
            ground="#0a0a0f"
            weight={700}
            onReveal={() => setIntroState("revealing")}
            onDone={() => setIntroState("done")}
          />
        </div>
      )}
    </div>
  );
}

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  if (path !== "/" && !currentProject()) return <NotFoundPage />;
  return <PortfolioApp />;
}
