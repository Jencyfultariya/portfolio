"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Download, Sparkles } from "lucide-react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = navLinks.map((l) => l.href.replace("#", ""));
      for (const section of [...sections].reverse()) {
        const el = document.getElementById(section);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(section);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Neon Gradient Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#773CE5] via-[#E879B9] to-[#FF795F] origin-left z-[60] shadow-[0_0_15px_#773CE5]"
        style={{ scaleX }}
      />

      <nav
        className={cn(
          "fixed top-0 w-full z-50 transition-all duration-300",
          scrolled
            ? "bg-[#101426]/85 backdrop-blur-xl border-b border-[#773CE5]/20 py-3.5 shadow-[0_4px_30px_rgba(16,20,38,0.7)]"
            : "bg-transparent py-5"
        )}
      >
        <div className="container mx-auto px-4 md:px-6 max-w-7xl">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-2.5 text-lg font-bold tracking-tight group"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              <div className="relative w-8 h-8 rounded-xl overflow-hidden border border-[#773CE5]/40 shadow-[0_0_15px_rgba(119,60,229,0.35)] group-hover:scale-105 transition-all">
                <Image
                  src="/hero-character.png"
                  alt="Jency"
                  fill
                  sizes="32px"
                  className="object-cover object-top"
                />
              </div>
              <span className="font-mono text-base tracking-wider">
                <span className="text-white font-bold">JENCY</span>
                <span className="text-[#E879B9]">.</span>
                <span className="text-[#B99AFF]">DEV</span>
              </span>
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E879B9] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E879B9]"></span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1 bg-[#17132B]/80 border border-[#2a2347] p-1.5 rounded-full backdrop-blur-md shadow-inner">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.replace("#", "");
                return (
                  <button
                    key={link.name}
                    onClick={() => handleNavClick(link.href)}
                    className={cn(
                      "relative px-4 py-1.5 text-xs font-mono uppercase tracking-wider transition-all rounded-full cursor-pointer",
                      isActive
                        ? "text-white font-semibold"
                        : "text-[#B99AFF]/80 hover:text-white"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-[#773CE5]/40 to-[#E879B9]/30 border border-[#773CE5]/60 shadow-[0_0_15px_rgba(119,60,229,0.3)]"
                        transition={{ type: "spring", stiffness: 350, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{link.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Right side actions */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href="/Jency-Fultariya-Resume.pdf"
                download
                className="flex items-center gap-2 px-4 py-2 text-xs font-mono uppercase tracking-wider text-[#B99AFF] hover:text-white border border-[#2a2347] hover:border-[#773CE5]/50 rounded-xl transition-all duration-200 hover:bg-[#773CE5]/10 hover:shadow-[0_0_15px_rgba(119,60,229,0.2)]"
              >
                <Download size={13} />
                Resume
              </a>
              <button
                onClick={() => handleNavClick("#contact")}
                className="relative group overflow-hidden flex items-center gap-2 px-5 py-2 text-xs font-mono font-semibold uppercase tracking-wider text-white bg-gradient-to-r from-[#773CE5] via-[#E879B9] to-[#FF795F] hover:opacity-95 rounded-xl transition-all duration-200 shadow-[0_0_20px_rgba(119,60,229,0.4)] cursor-pointer"
              >
                <Sparkles size={13} className="text-white" />
                <span>Let&apos;s Talk</span>
              </button>
            </div>

            {/* Mobile toggle */}
            <button
              className="lg:hidden p-2 text-[#B99AFF] hover:text-white transition-colors"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden overflow-hidden bg-[#17132B]/95 backdrop-blur-2xl border-b border-[#773CE5]/25"
            >
              <div className="container mx-auto px-4 py-6 flex flex-col gap-1">
                {navLinks.map((link) => (
                  <button
                    key={link.name}
                    onClick={() => handleNavClick(link.href)}
                    className="text-left px-4 py-3 text-sm font-mono uppercase tracking-wider text-[#B99AFF] hover:text-white hover:bg-[#773CE5]/10 rounded-xl transition-all"
                  >
                    {link.name}
                  </button>
                ))}
                <div className="flex flex-col gap-3 mt-4 pt-4 border-t border-[#2a2347]">
                  <a
                    href="/Jency-Fultariya-Resume.pdf"
                    download
                    className="flex items-center justify-center gap-2 px-4 py-3 text-xs font-mono uppercase tracking-wider text-white border border-[#2a2347] rounded-xl hover:bg-[#773CE5]/10 transition-all"
                    onClick={() => setIsOpen(false)}
                  >
                    <Download size={14} />
                    Download Resume
                  </a>
                  <button
                    onClick={() => handleNavClick("#contact")}
                    className="flex items-center justify-center gap-2 px-4 py-3 text-xs font-mono font-semibold uppercase tracking-wider text-white bg-gradient-to-r from-[#773CE5] to-[#E879B9] rounded-xl transition-all shadow-[0_0_20px_rgba(119,60,229,0.35)]"
                  >
                    <Sparkles size={14} />
                    Let&apos;s Talk
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
