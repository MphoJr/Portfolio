import { useEffect, useState } from "react";

import {
  FaBars,
  FaXmark,
  FaDownload,
  FaGithub,
  FaLinkedin,
  FaArrowUpRightFromSquare,
} from "react-icons/fa6";

const navItems = [
  { name: "Home", id: "hero" },
  { name: "About", id: "about" },
  { name: "Education", id: "education" },
  { name: "Skills", id: "skills" },
  { name: "Experience", id: "experience" },
  { name: "Portfolio", id: "portfolio" },
  { name: "Contact", id: "contact" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [scrolled, setScrolled] = useState(false);

  // Track scroll position and active section
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      const sections = navItems
        .map((item) => document.getElementById(item.id))
        .filter(Boolean);

      let currentSection = "hero";

      sections.forEach((section) => {
        if (window.scrollY >= section.offsetTop - 160) {
          currentSection = section.id;
        }
      });

      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Close mobile navigation on desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Disable background scrolling when mobile menu is open
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  // Close mobile menu after selection
  const handleNavClick = (id) => {
    setActiveSection(id);
    setIsOpen(false);
  };

  return (
    <>
      {/* NAVIGATION HEADER */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 transition-all duration-500 ${
          scrolled ? "pt-3" : "pt-5"
        }`}
      >
        <nav
          aria-label="Main navigation"
          className={`relative max-w-7xl mx-auto flex items-center justify-between px-4 lg:px-6 backdrop-blur-xl border transition-all duration-500 ${
            scrolled
              ? "py-3 bg-zinc-950/95 border-cyan-500/20 shadow-2xl shadow-black/40 rounded-2xl"
              : "py-4 bg-zinc-900/75 border-white/10 rounded-3xl"
          }`}
        >
          {/* LOGO */}
          <a
            href="#hero"
            onClick={() => handleNavClick("hero")}
            className="group flex items-center gap-3 min-w-0"
          >
            <div className="relative flex-shrink-0">
              <div className="absolute inset-0 bg-cyan-500/30 blur-xl rounded-xl opacity-0 group-hover:opacity-100 transition duration-300" />

              <div className="relative w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 flex items-center justify-center shadow-lg">
                <span className="text-white text-lg font-black">
                  MM
                </span>
              </div>
            </div>

            <div className="hidden sm:block">
              <h1 className="text-white font-bold text-base lg:text-lg leading-tight">
                Mpho Maudu
              </h1>

              <p className="text-[10px] lg:text-xs text-zinc-400 tracking-wider">
                SOFTWARE DEVELOPER
              </p>
            </div>
          </a>

          {/* DESKTOP NAVIGATION */}
          <ul className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;

              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => handleNavClick(item.id)}
                    aria-current={isActive ? "location" : undefined}
                    className={`relative px-2 xl:px-3 py-2.5 text-sm font-medium rounded-xl transition-all duration-300 ${
                      isActive
                        ? "text-cyan-400 bg-cyan-500/10"
                        : "text-zinc-300 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {item.name}

                    {isActive && (
                      <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-[2px] rounded-full bg-gradient-to-r from-cyan-400 to-blue-500" />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* DESKTOP RIGHT ACTIONS */}
          <div className="hidden lg:flex items-center gap-2">
            {/* GitHub */}
            <a
              href="https://github.com/MphoJr"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="w-9 h-9 flex items-center justify-center rounded-xl text-zinc-400 hover:text-white hover:bg-white/10 transition-all duration-300"
            >
              <FaGithub size={19} />
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/mpho-tshawe-maudu-5a433a241"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="w-9 h-9 flex items-center justify-center rounded-xl text-zinc-400 hover:text-cyan-400 hover:bg-white/10 transition-all duration-300"
            >
              <FaLinkedin size={19} />
            </a>

            {/* CV Download */}
            <a
              href="/Mpho_Maudu_CV.pdf"
              download
              className="group flex items-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold hover:from-cyan-400 hover:to-blue-500 transition-all duration-300 shadow-lg shadow-cyan-500/10"
            >
              <FaDownload className="group-hover:-translate-y-0.5 transition-transform" />
              Download CV
            </a>
          </div>

          {/* MOBILE ACTIONS */}
          <div className="flex lg:hidden items-center gap-3">
            {/* Mobile CV Button */}
            <a
              href="/Mpho_Maudu_CV.pdf"
              download
              aria-label="Download CV"
              className="w-10 h-10 flex items-center justify-center rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400"
            >
              <FaDownload />
            </a>

            {/* Hamburger Button */}
            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-label={
                isOpen
                  ? "Close navigation menu"
                  : "Open navigation menu"
              }
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
              className="w-11 h-11 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all duration-300"
            >
              {isOpen ? (
                <FaXmark size={20} />
              ) : (
                <FaBars size={20} />
              )}
            </button>
          </div>
        </nav>

        {/* MOBILE DROPDOWN MENU */}
        {isOpen && (
          <div
            id="mobile-navigation"
            className="lg:hidden max-w-7xl mx-auto mt-3 rounded-3xl bg-zinc-950/95 backdrop-blur-2xl border border-white/10 shadow-2xl overflow-hidden"
          >
            <div className="p-5">
              {/* Mobile Header */}
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
                <div>
                  <h3 className="text-white font-semibold text-lg">
                    Navigation
                  </h3>

                  <p className="text-zinc-500 text-xs mt-1">
                    Explore my portfolio
                  </p>
                </div>

                <span className="text-xs text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-3 py-1 rounded-full">
                  Portfolio
                </span>
              </div>

              {/* Navigation Links */}
              <ul className="space-y-2 max-h-[50vh] overflow-y-auto">
                {navItems.map((item, index) => {
                  const isActive = activeSection === item.id;

                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={() => handleNavClick(item.id)}
                        aria-current={
                          isActive ? "location" : undefined
                        }
                        className={`flex items-center justify-between px-4 py-3.5 rounded-xl font-medium transition-all duration-300 ${
                          isActive
                            ? "bg-gradient-to-r from-cyan-500/15 to-blue-500/10 text-cyan-400 border border-cyan-500/20"
                            : "text-zinc-300 hover:bg-white/5 hover:text-white border border-transparent"
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <span className="text-xs text-zinc-500 font-mono">
                            {String(index + 1).padStart(2, "0")}
                          </span>

                          <span>{item.name}</span>
                        </div>

                        <FaArrowUpRightFromSquare
                          className={`text-xs ${
                            isActive
                              ? "text-cyan-400"
                              : "text-zinc-600"
                          }`}
                        />
                      </a>
                    </li>
                  );
                })}
              </ul>

              {/* Mobile Footer */}
              <div className="mt-6 pt-5 border-t border-white/10">
                {/* CV Download */}
                <a
                  href="/Mpho_Maudu_CV.pdf"
                  download
                  onClick={() => setIsOpen(false)}
                  className="w-full flex items-center justify-center gap-3 px-6 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold hover:opacity-90 transition-all"
                >
                  <FaDownload />
                  Download My CV
                </a>

                {/* Social Links */}
                <div className="flex items-center justify-center gap-5 mt-6">
                  <a
                    href="https://github.com/MphoJr"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="text-zinc-400 hover:text-white transition-colors"
                  >
                    <FaGithub size={23} />
                  </a>

                  <a
                    href="https://www.linkedin.com/in/mpho-tshawe-maudu-5a433a241"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="text-zinc-400 hover:text-cyan-400 transition-colors"
                  >
                    <FaLinkedin size={23} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* MOBILE BACKDROP */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}
    </>
  );
}