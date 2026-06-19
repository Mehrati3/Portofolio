"use client";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const sections = ["home", "about", "experience", "skills", "projects", "education", "contact"];

  // Sync state configuration with theme state mapping
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark" || (!savedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
      setIsDarkMode(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleTheme = () => {
    if (isDarkMode) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setIsDarkMode(false);
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setIsDarkMode(true);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;
      sections.forEach((section) => {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const bottom = top + el.offsetHeight;
          if (scrollPos >= top && scrollPos < bottom) setActiveSection(section);
        }
      });
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-bg-main/80 backdrop-blur border-b border-line transition-colors duration-300">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
        <span className="font-display font-black tracking-tight text-xl bg-gradient-to-r from-electric to-neon-pink bg-clip-text text-transparent">
          Méhrati Sameh
        </span>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          {sections.slice(1).map((item) => (
            <a
              key={item}
              href={`#${item}`}
              className={`capitalize pb-1 border-b-2 transition-all ${
                activeSection === item
                  ? "text-electric border-electric font-bold"
                  : "text-ink-muted border-transparent hover:text-ink"
              }`}
            >
              {item}
            </a>
          ))}

          {/* Theme Switcher Button */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg bg-line/50 hover:bg-line text-ink transition-colors cursor-pointer"
            aria-label="Toggle Theme"
          >
            {isDarkMode ? "☀️" : "🌙"}
          </button>
        </div>

        {/* Mobile controls alignment wrapper */}
        <div className="flex items-center gap-4 md:hidden">
          <button onClick={toggleTheme} className="p-2 rounded-lg bg-line/50 text-ink text-sm">
            {isDarkMode ? "☀️" : "🌙"}
          </button>
          <button onClick={() => setMobileOpen(!mobileOpen)} className="focus:outline-none">
            <span className="block w-6 h-0.5 bg-ink mb-1.5 transition-transform" style={{ transform: mobileOpen ? "rotate(45deg) translateY(7px)" : "none" }}></span>
            <span className="block w-6 h-0.5 bg-ink mb-1.5 transition-opacity" style={{ opacity: mobileOpen ? 0 : 1 }}></span>
            <span className="block w-6 h-0.5 bg-ink transition-transform" style={{ transform: mobileOpen ? "rotate(-45deg) translateY(-7px)" : "none" }}></span>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden px-6 pb-4 flex flex-col gap-1 bg-bg-main border-t border-line">
          {sections.slice(1).map((item) => (
            <a
              key={item}
              href={`#${item}`}
              className={`capitalize py-2.5 text-sm font-medium ${activeSection === item ? "text-electric font-bold" : "text-ink-muted"}`}
              onClick={() => setMobileOpen(false)}
            >
              {item}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}