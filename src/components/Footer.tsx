import { ArrowUp, Github, Linkedin } from "lucide-react";
import { HARSHIL_BIO } from "../data/portfolioData";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="footer" className="relative z-10 border-t border-white/10 py-6 px-4">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-400">
        <p>© {new Date().getFullYear()} Harshil Kamchetty. All rights reserved.</p>

        <div className="flex items-center gap-4">
          <a href={HARSHIL_BIO.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="min-h-11 min-w-11 inline-flex items-center justify-center rounded-full hover:text-white transition-colors">
            <Github className="w-4 h-4" />
          </a>
          <a href={HARSHIL_BIO.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="min-h-11 min-w-11 inline-flex items-center justify-center rounded-full hover:text-white transition-colors">
            <Linkedin className="w-4 h-4" />
          </a>
          <button
            onClick={scrollToTop}
            aria-label="Back to Top"
            title="Back to Top"
            className="w-11 h-11 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 text-zinc-300 hover:text-white flex items-center justify-center transition-all hover:scale-110 cursor-pointer"
          >
            <ArrowUp className="w-3.5 h-3.5 text-[#00F0FF]" />
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

