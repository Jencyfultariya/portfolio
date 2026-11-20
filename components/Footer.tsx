"use client";

import Link from "next/link";
import Image from "next/image";
import { Mail, Download } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { triggerToast } from "@/components/ui/toast";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0c0f1e] border-t border-[#2a2347] py-16 text-white relative overflow-hidden">
      {/* Background glow accents */}
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-[#773CE5]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#E879B9]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 max-w-6xl relative z-10">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2.5 text-lg font-bold tracking-tight mb-3 group">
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
            </Link>
            <p className="text-sm font-sans text-[#B99AFF]/80 leading-relaxed max-w-xs">
              Architecting scalable backend ecosystems and intelligent web applications.
            </p>
            <p className="text-xs font-mono text-[#E879B9] mt-2">
              Backend-Focused Software Engineer
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-xs font-mono text-[#B99AFF] tracking-[0.25em] uppercase mb-4">
              Navigation Index
            </h4>
            <ul className="space-y-2.5">
              {[
                { name: "Home", href: "#home" },
                { name: "About", href: "#about" },
                { name: "Experience", href: "#experience" },
                { name: "Skills", href: "#skills" },
                { name: "Projects", href: "#projects" },
                { name: "Contact", href: "#contact" },
              ].map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-xs font-mono uppercase tracking-wider text-[#9d96be] hover:text-[#E879B9] transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-mono text-[#B99AFF] tracking-[0.25em] uppercase mb-4">
              Connect &amp; Socials
            </h4>
            <div className="space-y-3 font-mono text-xs">
              <a
                href="mailto:jensifultariya@gmail.com"
                onClick={(e) => {
                  e.preventDefault();
                  navigator.clipboard.writeText("jensifultariya@gmail.com");
                  triggerToast("Email copied to clipboard!");
                }}
                className="flex items-center gap-2.5 text-[#9d96be] hover:text-[#B99AFF] transition-colors cursor-pointer"
              >
                <Mail size={13} className="text-[#E879B9]" />
                jensifultariya@gmail.com
              </a>
              <a
                href="https://www.linkedin.com/in/jency-fultariya-b927a6232/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-[#9d96be] hover:text-[#B99AFF] transition-colors"
              >
                <FaLinkedin size={13} className="text-[#773CE5]" />
                LinkedIn Profile
              </a>
              <a
                href="https://github.com/Jencyfultariya"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-[#9d96be] hover:text-[#B99AFF] transition-colors"
              >
                <FaGithub size={13} className="text-[#773CE5]" />
                GitHub Profile
              </a>
              <a
                href="/Jency-Fultariya-Resume.pdf"
                download
                className="flex items-center gap-2.5 text-[#9d96be] hover:text-[#B99AFF] transition-colors"
              >
                <Download size={13} className="text-[#E879B9]" />
                Download Resume PDF
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-[#2a2347] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs font-mono text-[#9d96be]">
            &copy; {year} Jency Fultariya. All Rights Reserved.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/Jencyfultariya"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl bg-[#17132B] border border-[#2a2347] text-[#B99AFF] hover:text-white hover:border-[#773CE5] hover:shadow-[0_0_15px_rgba(119,60,229,0.4)] transition-all"
              aria-label="GitHub"
            >
              <FaGithub size={16} />
            </a>
            <a
              href="https://www.linkedin.com/in/jency-fultariya-b927a6232/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl bg-[#17132B] border border-[#2a2347] text-[#B99AFF] hover:text-white hover:border-[#773CE5] hover:shadow-[0_0_15px_rgba(119,60,229,0.4)] transition-all"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={16} />
            </a>
            <button
              onClick={() => {
                navigator.clipboard.writeText("jensifultariya@gmail.com");
                triggerToast("Email copied!");
              }}
              className="p-2 rounded-xl bg-[#17132B] border border-[#2a2347] text-[#B99AFF] hover:text-white hover:border-[#E879B9] hover:shadow-[0_0_15px_rgba(232,121,185,0.4)] transition-all cursor-pointer"
              aria-label="Copy email"
            >
              <Mail size={16} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
