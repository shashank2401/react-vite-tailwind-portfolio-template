// Single source of truth for your portfolio content.
// Update projects, bio, skills, or fallback stats here anytime.

export const PROFILE = {
  name: "Shashank",
  handle: "@ryuzaki2401",
  avatar: "/assets/avatar.png",
  subtitle: "Software Developer",
  headlineLead: "Engineering systems &",
  headlineAccent: "agentic software.",
  bio: "Upcoming SDE and former Software Engineering Intern at Microsoft. Currently focused on AI agents, developer tools, and building fast, thoughtful software — with roots in competitive programming.",
  socials: {
    github: "https://github.com/shashank2401",
    x: "https://x.com/ryuzaki2401",
  },
};

export const EXPERIENCE = [
  {
    company: "Microsoft",
    role: "Software Engineering Intern",
    tag: "SWE Intern",
  },
];

export const EDUCATION = {
  institution: "Indian Institute of Technology (BHU) Varanasi",
  shortName: "IIT (BHU) Varanasi",
  degree: "B.Tech in Civil Engineering",
  period: "2023 — 2027",
  logo: "/assets/logos/iit_bhu.png",
  url: "https://iitbhu.ac.in",
};

// Static fallbacks used immediately on paint and whenever a live API is unavailable.
export const CP_PROFILES = {
  codeforces: {
    name: "Codeforces",
    handle: "shashank2401",
    url: "https://codeforces.com/profile/shashank2401",
    logo: "/assets/logos/codeforces.png",
    accent: "#60A5FA",
    fallback: {
      rating: 1651,
      maxRating: 1710,
      rank: "Expert",
      maxRank: "Expert",
      solved: 1012,
    },
  },
  leetcode: {
    name: "LeetCode",
    handle: "shashank2401",
    url: "https://leetcode.com/u/shashank2401/",
    logo: "/assets/logos/leetcode.png",
    accent: "#F59E0B",
    fallback: {
      rating: 2022,
      maxRating: 2022,
      badge: "Knight",
      solved: null,
      easy: null,
      medium: null,
      hard: null,
    },
  },
  codechef: {
    name: "CodeChef",
    handle: "shashankraj24",
    url: "https://www.codechef.com/users/shashankraj24",
    logo: "/assets/logos/codechef.svg",
    accent: "#D97706",
    fallback: {
      rating: 1954,
      maxRating: 1954,
      stars: "4★",
      solved: null,
    },
  },
};

export const CP_RECOGNITIONS = [
  {
    event: "Meta Hacker Cup '25",
    detail: "Global Rank 1209 in Round 2 · Top 2000 prize bracket",
  },
  {
    event: "IICPC CodeFest '26",
    detail: "Rank 1920 of 13,000+ in Global Prelims",
  },
];

export const PROJECTS = [
  {
    id: "01",
    title: "Codeforces Visualizer",
    category: "Web App",
    description:
      "Fast, distraction-free web app to inspect and compare Codeforces profiles side-by-side with rating trajectories, verdict breakdowns, and difficulty analytics.",
    tags: ["React", "Vite", "Tailwind CSS", "Codeforces API"],
    demo: "https://cf-visualizer-rho.vercel.app",
    code: "https://github.com/shashank2401/cf-visualizer",
  },
  {
    id: "02",
    title: "Pathfinding Visualizer",
    category: "Systems & Graphics",
    description:
      "Interactive C++ and SFML visualizer for Dijkstra's and A* pathfinding with dynamic obstacles, diagonal traversal, and priority-queue optimization.",
    tags: ["C++", "SFML", "A*", "Dijkstra", "DSA"],
    code: "https://github.com/shashank2401/pathfinding-visualizer-in-cpp",
  },
  {
    id: "03",
    title: "LZW Text File Compressor",
    category: "Algorithms",
    description:
      "Lossless text compression utility built from scratch in C++ using the Lempel–Ziv–Welch dictionary algorithm, achieving ~44% size reduction on real-world files.",
    tags: ["C++", "LZW", "Compression", "OOP"],
    code: "https://github.com/shashank2401/file-compressor-in-cpp",
  },
];

export const SKILLS = [
  {
    group: "Languages",
    items: ["C++", "Python", "TypeScript", "JavaScript", "Java", "C"],
  },
  {
    group: "Frameworks & Stack",
    items: ["React", "Node.js", "Vite", "Tailwind CSS", "AI Agents", "REST APIs"],
  },
  {
    group: "Tools & Fundamentals",
    items: ["Git & GitHub", "Linux", "Docker", "Data Structures & Algorithms", "System Design"],
  },
];

// Contact form uses Web3Forms (https://web3forms.com) — 100% free, no backend needed.
// Add VITE_WEB3FORMS_KEY in Vercel Environment Variables (or paste your key below).
export const CONTACT_CONFIG = {
  web3formsAccessKey: import.meta.env.VITE_WEB3FORMS_KEY || "",
};
