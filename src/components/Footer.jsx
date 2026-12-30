import { ArrowUp, Github } from "lucide-react";
import { PROFILE } from "../data/profile";

function XIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      className="py-10 px-4 sm:px-6 border-t"
      style={{ borderColor: "var(--border-subtle)" }}
    >
      <div className="mx-auto max-w-5xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-mono-meta text-xs" style={{ color: "var(--ink-muted)" }}>
          © {new Date().getFullYear()} {PROFILE.name}
        </p>

        <div className="flex items-center gap-5">
          <a
            href={PROFILE.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="transition-colors duration-200 hover:text-[var(--ink)]"
            style={{ color: "var(--ink-secondary)" }}
          >
            <Github className="w-4 h-4" />
          </a>

          <a
            href={PROFILE.socials.x}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X"
            className="transition-colors duration-200 hover:text-[var(--ink)]"
            style={{ color: "var(--ink-secondary)" }}
          >
            <XIcon className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-1 font-mono-meta text-xs transition-colors duration-200 hover:text-[var(--ink)] hover:cursor-pointer"
            style={{ color: "var(--ink-secondary)" }}
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}