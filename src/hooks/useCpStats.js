import { useEffect, useState } from "react";
import { CP_PROFILES } from "../data/profile";

function capitalizeWords(str) {
  return str
    .split(" ")
    .map((w) => (w ? w[0].toUpperCase() + w.slice(1) : ""))
    .join(" ");
}

function mergeStats(liveData) {
  return {
    codeforces: {
      ...CP_PROFILES.codeforces,
      stats: {
        ...CP_PROFILES.codeforces.fallback,
        ...(liveData?.codeforces || {}),
        rating: liveData?.codeforces?.rating ?? CP_PROFILES.codeforces.fallback.rating,
        maxRating: liveData?.codeforces?.maxRating ?? CP_PROFILES.codeforces.fallback.maxRating,
        rank: liveData?.codeforces?.rank ?? CP_PROFILES.codeforces.fallback.rank,
        maxRank: liveData?.codeforces?.maxRank ?? CP_PROFILES.codeforces.fallback.maxRank,
        solved: liveData?.codeforces?.solved ?? CP_PROFILES.codeforces.fallback.solved,
        live: Boolean(liveData?.codeforces?.live),
      },
    },
    leetcode: {
      ...CP_PROFILES.leetcode,
      stats: {
        ...CP_PROFILES.leetcode.fallback,
        ...(liveData?.leetcode || {}),
        rating: liveData?.leetcode?.rating ?? CP_PROFILES.leetcode.fallback.rating,
        maxRating:
          liveData?.leetcode?.rating && liveData.leetcode.rating > CP_PROFILES.leetcode.fallback.maxRating
            ? liveData.leetcode.rating
            : CP_PROFILES.leetcode.fallback.maxRating,
        badge: liveData?.leetcode?.badge ?? CP_PROFILES.leetcode.fallback.badge,
        solved: liveData?.leetcode?.solved ?? CP_PROFILES.leetcode.fallback.solved,
        easy: liveData?.leetcode?.easy ?? CP_PROFILES.leetcode.fallback.easy,
        medium: liveData?.leetcode?.medium ?? CP_PROFILES.leetcode.fallback.medium,
        hard: liveData?.leetcode?.hard ?? CP_PROFILES.leetcode.fallback.hard,
        live: Boolean(liveData?.leetcode?.live),
      },
    },
    codechef: {
      ...CP_PROFILES.codechef,
      stats: {
        ...CP_PROFILES.codechef.fallback,
        ...(liveData?.codechef || {}),
        rating: liveData?.codechef?.rating ?? CP_PROFILES.codechef.fallback.rating,
        maxRating: liveData?.codechef?.maxRating ?? CP_PROFILES.codechef.fallback.maxRating,
        stars: liveData?.codechef?.stars ?? CP_PROFILES.codechef.fallback.stars,
        solved: liveData?.codechef?.solved ?? CP_PROFILES.codechef.fallback.solved,
        live: Boolean(liveData?.codechef?.live),
      },
    },
  };
}

async function fetchCodeforcesDirect(handle) {
  try {
    const [infoRes, statusRes] = await Promise.all([
      fetch(`https://codeforces.com/api/user.info?handles=${encodeURIComponent(handle)}`),
      fetch(`https://codeforces.com/api/user.status?handle=${encodeURIComponent(handle)}`),
    ]);
    if (!infoRes.ok) return null;
    const infoJson = await infoRes.json();
    const user = infoJson?.result?.[0];
    if (!user) return null;

    let solved = null;
    if (statusRes.ok) {
      const statusJson = await statusRes.json();
      if (Array.isArray(statusJson?.result)) {
        const set = new Set();
        for (const sub of statusJson.result) {
          if (sub.verdict === "OK" && sub.problem) {
            set.add(
              sub.problem.contestId
                ? `${sub.problem.contestId}-${sub.problem.index}`
                : sub.problem.name
            );
          }
        }
        solved = set.size;
      }
    }

    return {
      rating: typeof user.rating === "number" ? user.rating : null,
      maxRating: typeof user.maxRating === "number" ? user.maxRating : null,
      rank: user.rank ? capitalizeWords(user.rank) : null,
      maxRank: user.maxRank ? capitalizeWords(user.maxRank) : null,
      solved,
      live: true,
    };
  } catch {
    return null;
  }
}

export function useCpStats() {
  const [data, setData] = useState(() => mergeStats(null));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const res = await fetch("/api/cp-stats");
        const contentType = res.headers.get("content-type") || "";
        if (res.ok && contentType.includes("application/json")) {
          const json = await res.json();
          if (active) {
            setData(mergeStats(json));
            setLoading(false);
          }
          return;
        }
      } catch {
        // /api/cp-stats not available in plain Vite dev server — fall through to direct CF fetch
      }

      const cfDirect = await fetchCodeforcesDirect(CP_PROFILES.codeforces.handle);
      if (active) {
        setData(mergeStats({ codeforces: cfDirect }));
        setLoading(false);
      }
    }

    load();
    return () => {
      active = false;
    };
  }, []);

  return { data, loading };
}
