import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CP_RECOGNITIONS } from "../data/profile";
import { useCpStats } from "../hooks/useCpStats";

function PlatformCard({ platform, index, loading }) {
  const { name, handle, url, logo, accent, stats } = platform;

  const badgeText =
    name === "Codeforces"
      ? stats.rank || stats.maxRank
      : name === "LeetCode"
      ? stats.badge
      : stats.stars;

  const hasLcBreakdown =
    name === "LeetCode" &&
    typeof stats.easy === "number" &&
    typeof stats.medium === "number" &&
    typeof stats.hard === "number" &&
    stats.solved > 0;

  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="surface-card surface-card-interactive group rounded-2xl p-6 flex flex-col justify-between"
    >
      <div>
        <div className="flex items-start justify-between gap-3 mb-6">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center p-2 border"
              style={{
                borderColor: "var(--border-subtle)",
                backgroundColor: "var(--bg-subtle)",
              }}
            >
              <img
                src={logo}
                alt={`${name} logo`}
                className={`w-full h-full object-contain ${
                  name === "CodeChef" ? "dark:invert" : ""
                }`}
                loading="lazy"
              />
            </div>
            <div>
              <h3 className="text-base font-semibold text-[var(--ink)] leading-tight">
                {name}
              </h3>
              <p
                className="font-mono-meta text-xs mt-0.5"
                style={{ color: "var(--ink-muted)" }}
              >
                @{handle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {stats.live && (
              <span
                className="font-mono-meta text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-md"
                style={{
                  backgroundColor: "var(--bg-subtle)",
                  color: "var(--ink-secondary)",
                }}
              >
                Live
              </span>
            )}
            <ArrowUpRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              style={{ color: "var(--ink-muted)" }}
            />
          </div>
        </div>

        <div className="mb-5">
          <div className="flex items-baseline gap-2.5">
            <span
              className={`font-mono-meta text-4xl font-semibold tracking-tight tabular-nums ${
                loading ? "opacity-70" : ""
              }`}
              style={{ color: "var(--ink)" }}
            >
              {stats.rating ?? stats.maxRating}
            </span>
            {badgeText && (
              <span
                className="font-mono-meta text-xs font-medium px-2 py-0.5 rounded-md"
                style={{
                  backgroundColor: `${accent}18`,
                  color: accent,
                }}
              >
                {badgeText}
              </span>
            )}
          </div>
          <p
            className="font-mono-meta text-xs mt-1.5"
            style={{ color: "var(--ink-muted)" }}
          >
            {stats.maxRating && stats.maxRating !== stats.rating
              ? `Peak rating ${stats.maxRating}`
              : "Peak contest rating"}
          </p>
        </div>
      </div>

      <div
        className="pt-4 border-t"
        style={{ borderColor: "var(--border-subtle)" }}
      >
        {typeof stats.solved === "number" ? (
          <div>
            <div className="flex items-center justify-between text-xs mb-2">
              <span style={{ color: "var(--ink-muted)" }}>Problems solved</span>
              <span className="font-mono-meta font-semibold text-[var(--ink)] tabular-nums">
                {stats.solved}
              </span>
            </div>

            {hasLcBreakdown && (
              <div className="space-y-1.5">
                <div
                  className="h-1.5 w-full rounded-full overflow-hidden flex gap-0.5"
                  style={{ backgroundColor: "var(--bg-subtle)" }}
                >
                  <div
                    style={{
                      width: `${(stats.easy / stats.solved) * 100}%`,
                      backgroundColor: "#22C55E",
                    }}
                  />
                  <div
                    style={{
                      width: `${(stats.medium / stats.solved) * 100}%`,
                      backgroundColor: "#F59E0B",
                    }}
                  />
                  <div
                    style={{
                      width: `${(stats.hard / stats.solved) * 100}%`,
                      backgroundColor: "#EF4444",
                    }}
                  />
                </div>
                <div
                  className="flex items-center justify-between font-mono-meta text-[11px] tabular-nums"
                  style={{ color: "var(--ink-muted)" }}
                >
                  <span>E {stats.easy}</span>
                  <span>M {stats.medium}</span>
                  <span>H {stats.hard}</span>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="flex items-center justify-between text-xs">
            <span style={{ color: "var(--ink-muted)" }}>View contest profile</span>
            <span
              className="font-mono-meta font-medium"
              style={{ color: "var(--ink-secondary)" }}
            >
              {name === "CodeChef"
                ? "codechef.com"
                : name === "LeetCode"
                ? "leetcode.com"
                : "codeforces.com"}
            </span>
          </div>
        )}
      </div>
    </motion.a>
  );
}

export default function CompetitiveProgramming() {
  const { data, loading } = useCpStats();
  const platforms = [data.codeforces, data.leetcode, data.codechef];

  return (
    <section id="ratings" className="py-20 sm:py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <div className="mb-12">
          <p
            className="font-mono-meta text-xs uppercase tracking-[0.2em] mb-3"
            style={{ color: "var(--accent)" }}
          >
            01 / Competitive Programming
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[var(--ink)]">
            Ratings & Problem Solving
          </h2>
        </div>

        {/* 3-Column Platform Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
          {platforms.map((platform, idx) => (
            <PlatformCard
              key={platform.name}
              platform={platform}
              index={idx}
              loading={loading}
            />
          ))}
        </div>

        {/* Understated Contest Recognition Strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.45 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {CP_RECOGNITIONS.map((item) => (
            <div
              key={item.event}
              className="surface-card rounded-xl px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5"
            >
              <span
                className="font-mono-meta text-xs font-semibold tracking-tight"
                style={{ color: "var(--accent)" }}
              >
                {item.event}
              </span>
              <span
                className="text-xs sm:text-sm"
                style={{ color: "var(--ink-secondary)" }}
              >
                {item.detail}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
