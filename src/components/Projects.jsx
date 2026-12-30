import { motion } from "framer-motion";
import { ArrowUpRight, Code2 } from "lucide-react";
import { PROJECTS } from "../data/profile";

export default function Projects() {
  return (
    <section id="projects" className="py-20 sm:py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p
              className="font-mono-meta text-xs uppercase tracking-[0.2em] mb-3"
              style={{ color: "var(--accent)" }}
            >
              02 / Selected Work
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[var(--ink)]">
              Projects
            </h2>
          </div>
          <p
            className="text-sm sm:text-base max-w-md"
            style={{ color: "var(--ink-secondary)" }}
          >
            Selected engineering builds — more on the way.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PROJECTS.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="surface-card surface-card-interactive group rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span
                    className="font-mono-meta text-xs"
                    style={{ color: "var(--ink-muted)" }}
                  >
                    {project.id} · {project.category}
                  </span>
                  <div className="flex items-center gap-3">
                    {project.code && (
                      <a
                        href={project.code}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} source code`}
                        className="inline-flex items-center gap-1 text-xs font-medium transition-colors duration-200 hover:text-[var(--ink)]"
                        style={{ color: "var(--ink-secondary)" }}
                      >
                        <Code2 className="w-3.5 h-3.5" />
                        <span>Code</span>
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} live demo`}
                        className="inline-flex items-center gap-1 text-xs font-semibold transition-colors duration-200"
                        style={{ color: "var(--accent)" }}
                      >
                        <span>Live</span>
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    )}
                  </div>
                </div>

                <h3 className="text-lg font-semibold tracking-[-0.015em] text-[var(--ink)] mb-2.5">
                  {project.title}
                </h3>

                <p
                  className="text-sm leading-relaxed mb-6"
                  style={{ color: "var(--ink-secondary)" }}
                >
                  {project.description}
                </p>
              </div>

              <div
                className="flex flex-wrap gap-1.5 pt-4 border-t"
                style={{ borderColor: "var(--border-subtle)" }}
              >
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono-meta text-[11px] px-2.5 py-1 rounded-md"
                    style={{
                      backgroundColor: "var(--bg-subtle)",
                      color: "var(--ink-secondary)",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}