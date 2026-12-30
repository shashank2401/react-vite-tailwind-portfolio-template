import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { PROFILE } from "../data/profile";

const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "ratings", label: "Ratings" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export default function Navbar({ theme, toggleTheme }) {
  const [activeId, setActiveId] = useState("about");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map(({ id }) => document.getElementById(id)).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.3, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    setActiveId(id);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-6 pt-4">
      <div
        className={`mx-auto max-w-5xl flex items-center justify-between px-4 sm:px-5 h-14 rounded-2xl transition-all duration-300 ${
          scrolled
            ? "backdrop-blur-xl border shadow-sm"
            : "border border-transparent"
        }`}
        style={{
          backgroundColor: scrolled
            ? theme === "dark"
              ? "rgba(14, 14, 17, 0.78)"
              : "rgba(255, 255, 255, 0.8)"
            : "transparent",
          borderColor: scrolled ? "var(--border-subtle)" : "transparent",
        }}
      >
        <a
          href="#about"
          onClick={() => handleNavClick("about")}
          className="group inline-flex items-baseline gap-0.5 select-none"
          aria-label="Shashank home"
        >
          <span className="font-serif-display italic text-2xl sm:text-[1.7rem] tracking-tight text-[var(--ink)]">
            {PROFILE.name}
          </span>
          <span
            className="inline-block w-1.5 h-1.5 rounded-full ml-0.5 transition-transform duration-200 group-hover:scale-125"
            style={{ backgroundColor: "var(--accent)" }}
          />
        </a>

        <nav className="hidden md:flex items-center gap-1" aria-label="Primary navigation">
          {NAV_ITEMS.map(({ id, label }) => {
            const isActive = activeId === id;
            return (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => handleNavClick(id)}
                className="relative px-3.5 py-1.5 text-sm font-medium rounded-lg transition-colors duration-200"
                style={{
                  color: isActive ? "var(--ink)" : "var(--ink-secondary)",
                }}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-lg -z-10"
                    style={{ backgroundColor: "var(--bg-subtle)" }}
                  />
                )}
                {label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            className="w-9 h-9 rounded-xl flex items-center justify-center border transition-colors duration-200 hover:cursor-pointer"
            style={{
              borderColor: "var(--border-subtle)",
              backgroundColor: "var(--bg-elevated)",
              color: "var(--ink-secondary)",
            }}
          >
            {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="md:hidden w-9 h-9 rounded-xl flex items-center justify-center border transition-colors duration-200"
            style={{
              borderColor: "var(--border-subtle)",
              backgroundColor: "var(--bg-elevated)",
              color: "var(--ink)",
            }}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            aria-label="Mobile navigation"
            className="md:hidden mx-auto max-w-5xl mt-2 p-2 rounded-2xl border backdrop-blur-xl"
            style={{
              backgroundColor:
                theme === "dark" ? "rgba(18, 18, 21, 0.96)" : "rgba(255, 255, 255, 0.96)",
              borderColor: "var(--border-subtle)",
            }}
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map(({ id, label }) => {
                const isActive = activeId === id;
                return (
                  <a
                    key={id}
                    href={`#${id}`}
                    onClick={() => handleNavClick(id)}
                    className="px-4 py-2.5 rounded-xl text-sm font-medium transition-colors"
                    style={{
                      backgroundColor: isActive ? "var(--bg-subtle)" : "transparent",
                      color: isActive ? "var(--ink)" : "var(--ink-secondary)",
                    }}
                  >
                    {label}
                  </a>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
