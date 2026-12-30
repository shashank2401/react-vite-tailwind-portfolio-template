import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Github } from "lucide-react";
import { PROFILE } from "../data/profile";

function XIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section
      id="about"
      className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Editorial Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 flex flex-col items-start"
        >
          <p
            className="font-mono-meta text-xs uppercase tracking-[0.2em] mb-5"
            style={{ color: "var(--accent)" }}
          >
            {PROFILE.role} · {PROFILE.institution}
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-[3.55rem] font-semibold tracking-[-0.03em] leading-[1.06] text-[var(--ink)] mb-6">
            {PROFILE.headlineLead}{" "}
            <span
              className="font-serif-display italic font-normal text-[1.1em] tracking-[-0.01em]"
              style={{ color: "var(--accent)" }}
            >
              {PROFILE.headlineAccent}
            </span>
          </h1>

          <p
            className="text-base sm:text-[1.0625rem] leading-[1.75] max-w-xl mb-8"
            style={{ color: "var(--ink-secondary)" }}
          >
            {PROFILE.bio}
          </p>

          <div className="flex flex-wrap items-center gap-3 mb-9">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 hover:opacity-90 active:scale-[0.98]"
              style={{
                backgroundColor: "var(--ink)",
                color: "var(--bg)",
              }}
            >
              Explore Projects
              <ArrowDownRight className="w-4 h-4" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium border transition-colors duration-200 hover:border-[var(--border-strong)]"
              style={{
                borderColor: "var(--border-subtle)",
                backgroundColor: "var(--bg-elevated)",
                color: "var(--ink)",
              }}
            >
              Send a Message
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-5 pt-2 border-t w-full max-w-md" style={{ borderColor: "var(--border-subtle)" }}>
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium transition-colors duration-200 hover:text-[var(--ink)]"
              style={{ color: "var(--ink-secondary)" }}
            >
              <Github className="w-4 h-4" />
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
            </a>

            <a
              href={PROFILE.socials.x}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium transition-colors duration-200 hover:text-[var(--ink)]"
              style={{ color: "var(--ink-secondary)" }}
            >
              <XIcon className="w-3.5 h-3.5" />
              <span>{PROFILE.handle}</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
            </a>

            <a
              href={PROFILE.socials.codolio}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium transition-colors duration-200 hover:text-[var(--ink)]"
              style={{ color: "var(--ink-secondary)" }}
            >
              <span>Codolio</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
            </a>
          </div>
        </motion.div>

        {/* Sculptural Portrait Frame */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 flex justify-center lg:justify-end"
        >
          <div
            className="w-full max-w-[320px] sm:max-w-[340px] rounded-3xl p-3 border transition-transform duration-300 hover:-translate-y-1"
            style={{
              backgroundColor: "var(--bg-elevated)",
              borderColor: "var(--border-subtle)",
              boxShadow: "var(--shadow-portrait)",
            }}
          >
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-[#121215]">
              <img
                src={PROFILE.avatar}
                alt={PROFILE.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex items-center justify-between px-2 pt-3.5 pb-1">
              <div>
                <p className="text-sm font-semibold text-[var(--ink)] leading-tight">
                  {PROFILE.name}
                </p>
                <p
                  className="font-mono-meta text-xs mt-0.5"
                  style={{ color: "var(--ink-muted)" }}
                >
                  {PROFILE.handle}
                </p>
              </div>
              <span
                className="font-mono-meta text-[11px] px-2.5 py-1 rounded-lg border"
                style={{
                  borderColor: "var(--border-subtle)",
                  backgroundColor: "var(--bg-subtle)",
                  color: "var(--ink-secondary)",
                }}
              >
                IIT BHU &apos;27
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
