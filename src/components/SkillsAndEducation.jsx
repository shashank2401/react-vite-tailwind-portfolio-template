import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { EDUCATION, EXPERIENCE, SKILLS } from "../data/profile";

export default function SkillsAndEducation() {
  return (
    <section id="skills" className="py-20 sm:py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <div className="mb-12">
          <p
            className="font-mono-meta text-xs uppercase tracking-[0.2em] mb-3"
            style={{ color: "var(--accent)" }}
          >
            03 / Background & Stack
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[var(--ink)]">
            Skills & Background
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Experience & Education Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 surface-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-7"
          >
            {/* Experience */}
            <div>
              <span
                className="block font-mono-meta text-xs uppercase tracking-[0.16em] mb-4"
                style={{ color: "var(--ink-muted)" }}
              >
                Experience
              </span>
              {EXPERIENCE.map((exp) => (
                <div key={exp.company} className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-lg font-semibold text-[var(--ink)] leading-snug">
                      {exp.company}
                    </p>
                    <p
                      className="text-sm mt-0.5"
                      style={{ color: "var(--ink-secondary)" }}
                    >
                      {exp.role}
                    </p>
                  </div>
                  <span
                    className="font-mono-meta text-[11px] px-2.5 py-1 rounded-lg border flex-shrink-0"
                    style={{
                      borderColor: "var(--border-subtle)",
                      backgroundColor: "var(--bg-subtle)",
                      color: "var(--accent)",
                    }}
                  >
                    {exp.tag}
                  </span>
                </div>
              ))}
            </div>

            {/* Education — IIT (BHU) Varanasi (no CGPA) */}
            <div
              className="pt-6 border-t"
              style={{ borderColor: "var(--border-subtle)" }}
            >
              <div className="flex items-center justify-between gap-3 mb-4">
                <span
                  className="font-mono-meta text-xs uppercase tracking-[0.16em]"
                  style={{ color: "var(--ink-muted)" }}
                >
                  Education
                </span>
                <span
                  className="font-mono-meta text-xs"
                  style={{ color: "var(--ink-secondary)" }}
                >
                  {EDUCATION.period}
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div
                  className="w-11 h-11 rounded-xl overflow-hidden flex-shrink-0 flex items-center justify-center p-1.5 border bg-white"
                  style={{ borderColor: "var(--border-subtle)" }}
                >
                  <img
                    src={EDUCATION.logo}
                    alt={EDUCATION.shortName}
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </div>
                <div>
                  <a
                    href={EDUCATION.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-base font-semibold leading-snug text-[var(--ink)] hover:underline underline-offset-4"
                  >
                    <span>{EDUCATION.shortName}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-60 flex-shrink-0" />
                  </a>
                  <p
                    className="text-sm mt-0.5"
                    style={{ color: "var(--ink-secondary)" }}
                  >
                    {EDUCATION.degree}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Technical Toolkit */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7 surface-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6"
          >
            {SKILLS.map((section, idx) => (
              <div
                key={section.group}
                className={idx !== 0 ? "pt-5 border-t" : ""}
                style={{ borderColor: "var(--border-subtle)" }}
              >
                <h3
                  className="font-mono-meta text-xs uppercase tracking-[0.16em] mb-3"
                  style={{ color: "var(--ink-muted)" }}
                >
                  {section.group}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {section.items.map((item) => (
                    <span
                      key={item}
                      className="text-sm px-3 py-1.5 rounded-lg border transition-colors duration-200 hover:border-[var(--border-strong)]"
                      style={{
                        borderColor: "var(--border-subtle)",
                        backgroundColor: "var(--bg-subtle)",
                        color: "var(--ink)",
                      }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
