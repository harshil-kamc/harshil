import { ArrowUp } from "lucide-react";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="footer" className="relative z-10 border-t border-white/10 py-6 px-4">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-400">
        <p>© {new Date().getFullYear()} Harshil Kamchetty. All rights reserved.</p>

        <div className="flex items-center gap-4">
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

