// Vercel Serverless Function: /api/cp-stats
// Fetches live ratings & solved problem counts for Codeforces, LeetCode, and CodeChef.
// Cached at the Vercel Edge CDN for 1 hour (stale-while-revalidate 24h) for instant page loads.

const HANDLES = {
  codeforces: "shashank2401",
  leetcode: "shashank2401",
  codechef: "shashankraj24",
};

async function fetchWithTimeout(url, options = {}, timeoutMs = 6500) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function fetchCodeforces(handle) {
  const [infoRes, statusRes] = await Promise.all([
    fetchWithTimeout(`https://codeforces.com/api/user.info?handles=${encodeURIComponent(handle)}`),
    fetchWithTimeout(`https://codeforces.com/api/user.status?handle=${encodeURIComponent(handle)}`),
  ]);

  if (!infoRes.ok) return null;
  const infoJson = await infoRes.json();
  if (infoJson.status !== "OK" || !infoJson.result?.[0]) return null;

  const user = infoJson.result[0];
  let solved = null;

  if (statusRes.ok) {
    try {
      const statusJson = await statusRes.json();
      if (statusJson.status === "OK" && Array.isArray(statusJson.result)) {
        const solvedSet = new Set();
        for (const sub of statusJson.result) {
          if (sub.verdict === "OK" && sub.problem) {
            const key = sub.problem.contestId
              ? `${sub.problem.contestId}-${sub.problem.index}`
              : sub.problem.name;
            solvedSet.add(key);
          }
        }
        solved = solvedSet.size;
      }
    } catch {
      // keep solved as null if status payload fails to parse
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
}

async function fetchLeetCode(handle) {
  const query = `
    query getUserProfile($username: String!) {
      matchedUser(username: $username) {
        submitStatsGlobal {
          acSubmissionNum {
            difficulty
            count
          }
        }
      }
      userContestRanking(username: $username) {
        rating
        attendedContestsCount
        topPercentage
        badge {
          name
        }
      }
    }
  `;

  const res = await fetchWithTimeout("https://leetcode.com/graphql", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Referer: "https://leetcode.com",
      "User-Agent": "Mozilla/5.0 (compatible; PortfolioBot/1.0)",
    },
    body: JSON.stringify({ query, variables: { username: handle } }),
  });

  if (!res.ok) return null;
  const json = await res.json();
  const matched = json?.data?.matchedUser;
  const contest = json?.data?.userContestRanking;
  if (!matched && !contest) return null;

  const counts = { All: null, Easy: null, Medium: null, Hard: null };
  const acList = matched?.submitStatsGlobal?.acSubmissionNum;
  if (Array.isArray(acList)) {
    for (const item of acList) {
      if (item.difficulty in counts) {
        counts[item.difficulty] = item.count;
      }
    }
  }

  return {
    rating: typeof contest?.rating === "number" ? Math.round(contest.rating) : null,
    badge: contest?.badge?.name || null,
    topPercentage: typeof contest?.topPercentage === "number" ? Number(contest.topPercentage.toFixed(1)) : null,
    contests: contest?.attendedContestsCount ?? null,
    solved: counts.All,
    easy: counts.Easy,
    medium: counts.Medium,
    hard: counts.Hard,
    live: true,
  };
}

async function fetchCodeChef(handle) {
  const res = await fetchWithTimeout(`https://www.codechef.com/users/${encodeURIComponent(handle)}`, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
      Accept: "text/html,application/xhtml+xml",
    },
  });

  if (!res.ok) return null;
  const html = await res.text();

  const ratingMatch = html.match(/class="rating-number"[^>]*>\s*(\d+)/i);
  const maxRatingMatch = html.match(/Highest Rating\s*(\d+)/i);
  const solvedMatch = html.match(/Total Problems Solved:\s*(\d+)/i);

  const rating = ratingMatch ? Number(ratingMatch[1]) : null;
  const maxRating = maxRatingMatch ? Number(maxRatingMatch[1]) : null;
  const solved = solvedMatch ? Number(solvedMatch[1]) : null;

  if (rating === null && maxRating === null && solved === null) {
    return null;
  }

  const effectiveRating = rating ?? maxRating;
  const stars = effectiveRating ? codechefStars(effectiveRating) : null;

  return {
    rating,
    maxRating,
    stars,
    solved,
    live: true,
  };
}

function codechefStars(rating) {
  if (rating >= 2500) return "7★";
  if (rating >= 2200) return "6★";
  if (rating >= 2000) return "5★";
  if (rating >= 1800) return "4★";
  if (rating >= 1600) return "3★";
  if (rating >= 1400) return "2★";
  return "1★";
}

function capitalizeWords(str) {
  return str
    .split(" ")
    .map((w) => (w ? w[0].toUpperCase() + w.slice(1) : ""))
    .join(" ");
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
  res.setHeader("Content-Type", "application/json; charset=utf-8");

  const [cfResult, lcResult, ccResult] = await Promise.allSettled([
    fetchCodeforces(HANDLES.codeforces),
    fetchLeetCode(HANDLES.leetcode),
    fetchCodeChef(HANDLES.codechef),
  ]);

  res.status(200).json({
    codeforces: cfResult.status === "fulfilled" ? cfResult.value : null,
    leetcode: lcResult.status === "fulfilled" ? lcResult.value : null,
    codechef: ccResult.status === "fulfilled" ? ccResult.value : null,
    updatedAt: new Date().toISOString(),
  });
}
