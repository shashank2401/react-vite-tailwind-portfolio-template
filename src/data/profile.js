// Single source of truth for your portfolio content.
// Update projects, bio, skills, or fallback stats here anytime.

export const PROFILE = {
  name: "Shashank",
  handle: "@ryuzaki2401",
  avatar: "/assets/avatar.png",
  role: "Competitive Programmer & Software Developer",
  institution: "IIT (BHU) Varanasi",
  headlineLead: "Building clean software &",
  headlineAccent: "solving hard problems.",
  bio: "Undergrad at IIT (BHU) Varanasi obsessed with algorithms, systems thinking, and crafting fast, uncluttered web interfaces. I spend my time competing on Codeforces, LeetCode, and CodeChef — and turning ideas into focused software.",
  socials: {
    github: "https://github.com/shashank2401",
    x: "https://x.com/ryuzaki2401",
    codolio: "https://codolio.com/profile/shashank24",
  },
};

export const EDUCATION = {
  institution: "Indian Institute of Technology (BHU) Varanasi",
  shortName: "IIT (BHU) Varanasi",
  degree: "B.Tech in Civil Engineering",
  period: "2023 — 2027",
  cgpa: "8.14 / 10",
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

export const CP_HIGHLIGHTS = [
  {
    metric: "900+",
    label: "Problems solved across competitive programming platforms",
    href: "https://codolio.com/profile/shashank24",
  },
  {
    metric: "100+",
    label: "Rated contests participated across CF, CC & LeetCode",
    href: "https://codolio.com/profile/shashank24",
  },
  {
    metric: "Rank 99",
    label: "Top 100 finish in CodeChef Starters 154 (Div. 4)",
    href: "https://www.codechef.com/rankings/START154D?itemsPerPage=100&order=asc&page=1&sortBy=rank",
  },
  {
    metric: "Rank 120",
    label: "Global finish in CodeChef Starters 187 (Div. 2)",
    href: "https://www.codechef.com/rankings/START187B?itemsPerPage=100&order=asc&page=1&sortBy=rank",
  },
  {
    metric: "Rank 755",
    label: "Global finish in Codeforces Round 1027 (Div. 3)",
    href: "https://codeforces.com/contest/2114/standings/participant/211255102#p211255102",
  },
  {
    metric: "Rank 849",
    label: "Global finish in Codeforces Round 1012 (Div. 2)",
    href: "https://codeforces.com/contest/2090/standings/participant/206688395#p206688395",
  },
];

export const PROJECTS = [
  {
    id: "01",
    title: "Codeforces Visualizer",
    category: "Web App",
    description:
      "Minimal web app to inspect and compare Codeforces profiles side-by-side with rating trajectories, verdict breakdowns, and problem difficulty charts.",
    tags: ["React", "Vite", "Tailwind CSS", "Codeforces API"],
    demo: "https://cf-visualizer-rho.vercel.app",
    code: "https://github.com/shashank2401/cf-visualizer",
  },
  {
    id: "02",
    title: "GitHub Profile Visualizer",
    category: "Web App",
    description:
      "Interactive explorer for GitHub accounts featuring repository insights, language distributions, activity timelines, and side-by-side profile comparisons.",
    tags: ["React", "Vite", "Tailwind CSS", "GitHub API"],
    demo: "https://github-profile-visualizer-six.vercel.app/",
    code: "https://github.com/shashank2401/github-profile-visualizer",
  },
  {
    id: "03",
    title: "Pathfinding Visualizer",
    category: "Systems & Graphics",
    description:
      "Real-time C++ and SFML visualizer for Dijkstra's and A* pathfinding with interactive obstacle drawing, diagonal traversal, and priority-queue optimization.",
    tags: ["C++", "SFML", "A*", "Dijkstra", "DSA"],
    code: "https://github.com/shashank2401/pathfinding-visualizer-in-cpp",
  },
  {
    id: "04",
    title: "LZW Text File Compressor",
    category: "Algorithms",
    description:
      "Lossless file compression utility implemented from scratch in C++ using the Lempel–Ziv–Welch dictionary algorithm, achieving ~44% size reduction on text corpora.",
    tags: ["C++", "LZW", "Compression", "OOP"],
    code: "https://github.com/shashank2401/file-compressor-in-cpp",
  },
  {
    id: "05",
    title: "SWCC Prediction with ANNs",
    category: "Machine Learning",
    description:
      "Artificial Neural Network pipeline predicting Soil-Water Characteristic Curve parameters from geotechnical soil properties for slope stability modeling.",
    tags: ["Python", "TensorFlow", "Neural Networks", "Data Analysis"],
    code: "https://github.com/shashank2401/swcc-prediction-using-ann",
  },
  {
    id: "06",
    title: "Weather App",
    category: "Frontend",
    description:
      "Responsive weather client with city autocomplete, geolocation forecasts, and instant Celsius/Fahrenheit toggling.",
    tags: ["JavaScript", "HTML", "CSS", "Weather API"],
    demo: "https://weather-app-zeta-three-62.vercel.app/",
    code: "https://github.com/shashank2401/weather-app",
  },
];

export const SKILLS = [
  {
    group: "Languages",
    items: ["C++", "C", "Python", "JavaScript", "Java", "HTML / CSS"],
  },
  {
    group: "Frameworks & Libraries",
    items: ["React", "Tailwind CSS", "Framer Motion", "SFML", "NumPy", "Pandas"],
  },
  {
    group: "Tools & Focus",
    items: [
      "Git & GitHub",
      "VS Code",
      "Jupyter",
      "Competitive Programming",
      "Data Structures & Algorithms",
      "Machine Learning",
    ],
  },
];

// Contact form uses Web3Forms (https://web3forms.com) — 100% free, no backend needed.
// Add VITE_WEB3FORMS_KEY in Vercel Environment Variables (or paste your key below).
export const CONTACT_CONFIG = {
  web3formsAccessKey: import.meta.env.VITE_WEB3FORMS_KEY || "",
};
