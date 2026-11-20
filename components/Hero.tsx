"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Download,
  ArrowRight,
  Database,
  Sparkles,
  Terminal,
  Code2,
  Zap,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { triggerToast } from "@/components/ui/toast";

const technologies = [
  "PHP",
  "Laravel",
  "MySQL",
  "REST APIs",
  "React.js",
  "Next.js",
];

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

export function Hero() {
  const handleNavClick = (href: string) => {
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-20 overflow-hidden bg-[#101426]"
    >
      {/* Animated Gradient Lighting Orbs (Purple, Lavender, Peach, Coral) */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Electric Purple Orb */}
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[500px] bg-[#773CE5]/15 rounded-full blur-[140px] animate-pulse-glow" />
        {/* Lavender Orb */}
        <div className="absolute top-1/3 right-1/4 w-[550px] h-[450px] bg-[#B99AFF]/15 rounded-full blur-[140px] animate-float-orb" />
        {/* Peach & Coral Lighting */}
        <div className="absolute bottom-10 left-1/3 w-[450px] h-[350px] bg-[#FF795F]/10 rounded-full blur-[130px]" />
        <div className="absolute top-20 right-10 w-[300px] h-[300px] bg-[#FFB86B]/10 rounded-full blur-[110px]" />
      </div>

      {/* Cyber Grid Lines */}
      <div
        className="absolute inset-0 z-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(185, 154, 255, 0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(185, 154, 255, 0.15) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
          maskImage: "radial-gradient(ellipse 70% 60% at 50% 45%, #000 50%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 70% 60% at 50% 45%, #000 50%, transparent 100%)",
        }}
      />

      <div className="container relative z-10 mx-auto px-4 md:px-6 max-w-7xl">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center min-h-[75vh]">
          {/* LEFT SIDE: Brand, Intro, Technologies, CTA Buttons */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="visible"
            className="lg:col-span-6 flex flex-col items-start text-left"
          >
            {/* Availability Pill */}
            <motion.div variants={fadeUp} className="mb-6">
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#17132B]/90 border border-[#773CE5]/40 shadow-[0_0_20px_rgba(119,60,229,0.25)] backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E879B9] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E879B9]"></span>
                </span>
                <span className="text-xs font-mono font-medium text-[#B99AFF] tracking-wider uppercase">
                  Available for Remote Opportunities
                </span>
              </div>
            </motion.div>

            {/* Name */}
            <motion.div variants={fadeUp} className="mb-2">
              <span className="text-xs font-mono tracking-[0.25em] text-[#FFB86B] uppercase flex items-center gap-2">
                <Terminal size={14} className="text-[#B99AFF]" />
                JENCY FULTARIYA
              </span>
            </motion.div>

            {/* Professional Title */}
            <motion.p
              variants={fadeUp}
              className="text-lg md:text-xl font-mono text-[#B99AFF] mb-4 font-semibold"
            >
              Backend-Focused Software Engineer
            </motion.p>

            {/* Main Heading */}
            <motion.h1
              variants={fadeUp}
              className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-white mb-6 leading-[1.15]"
            >
              Building Scalable{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#B99AFF] via-[#E879B9] to-[#FF795F]">
                Backend Systems
              </span>{" "}
              &amp; Intelligent Web Applications.
            </motion.h1>

            {/* Technologies List */}
            <motion.div variants={fadeUp} className="mb-8 w-full">
              <div className="text-xs font-mono uppercase tracking-wider text-[#B99AFF]/80 mb-3 flex items-center gap-2">
                <Sparkles size={12} className="text-[#FF795F]" />
                <span>Core Engineering Stack:</span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-lg text-xs font-mono bg-[#17132B] border border-[#773CE5]/30 text-white shadow-sm hover:border-[#E879B9]/50 hover:text-[#B99AFF] transition-all cursor-default"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Buttons */}
            <motion.div
              variants={fadeUp}
              className="flex flex-col sm:flex-row items-center gap-4 mb-10 w-full sm:w-auto"
            >
              <button
                onClick={() => handleNavClick("#projects")}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5 text-sm font-mono font-semibold uppercase tracking-wider text-white bg-gradient-to-r from-[#773CE5] via-[#E879B9] to-[#FF795F] hover:opacity-95 rounded-xl transition-all duration-200 shadow-[0_0_25px_rgba(119,60,229,0.4)] cursor-pointer"
              >
                <span>Explore My Work</span>
                <ArrowRight size={16} />
              </button>
              <a
                href="/Jency-Fultariya-Resume.pdf"
                download
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-mono uppercase tracking-wider text-[#B99AFF] border border-[#2a2347] hover:border-[#773CE5]/50 hover:bg-[#773CE5]/10 rounded-xl transition-all duration-200 hover:text-white"
              >
                <Download size={15} />
                <span>Download Resume</span>
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div variants={fadeUp} className="flex items-center gap-4">
              <a
                href="https://github.com/Jencyfultariya"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-[#17132B] border border-[#2a2347] text-[#B99AFF] hover:text-white hover:border-[#773CE5]/50 hover:shadow-[0_0_15px_rgba(119,60,229,0.25)] transition-all"
                aria-label="GitHub"
              >
                <FaGithub size={18} />
              </a>
              <a
                href="https://www.linkedin.com/in/jency-fultariya-b927a6232/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-[#17132B] border border-[#2a2347] text-[#B99AFF] hover:text-white hover:border-[#773CE5]/50 hover:shadow-[0_0_15px_rgba(119,60,229,0.25)] transition-all"
                aria-label="LinkedIn"
              >
                <FaLinkedin size={18} />
              </a>
              <button
                onClick={() => {
                  navigator.clipboard.writeText("jensifultariya@gmail.com");
                  triggerToast("Email copied to clipboard!");
                }}
                className="p-3 rounded-xl bg-[#17132B] border border-[#2a2347] text-[#B99AFF] hover:text-white hover:border-[#773CE5]/50 hover:shadow-[0_0_15px_rgba(119,60,229,0.25)] transition-all cursor-pointer"
                aria-label="Copy email"
              >
                <Terminal size={18} />
              </button>
            </motion.div>
          </motion.div>

          {/* RIGHT SIDE: 3D Female Developer Character Surrounded by Floating UI Elements */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-6 relative flex items-center justify-center min-h-[480px] lg:min-h-[580px]"
          >
            {/* Ambient Background Aura */}
            <div className="absolute w-[360px] sm:w-[480px] h-[360px] sm:h-[480px] rounded-full bg-gradient-to-tr from-[#773CE5]/30 via-[#E879B9]/20 to-[#FF795F]/20 blur-3xl pointer-events-none" />

            {/* Central 3D Character Illustration */}
            <div className="relative z-10 w-[300px] sm:w-[420px] lg:w-[460px] aspect-square rounded-3xl overflow-hidden border border-[#773CE5]/40 shadow-[0_20px_50px_rgba(16,20,38,0.8),0_0_35px_rgba(119,60,229,0.3)] animate-float-gentle">
              <Image
                src="/hero-character.png"
                alt="Jency Fultariya - Software Developer"
                fill
                priority
                sizes="(max-width: 768px) 300px, (max-width: 1200px) 420px, 460px"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#101426]/70 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* FLOATING UI ELEMENT 1: Code Editor Window (Top Left) */}
            <div className="absolute -top-4 sm:top-2 left-0 sm:-left-4 z-20 p-3 sm:p-3.5 rounded-2xl bg-[#17132B]/90 border border-[#773CE5]/40 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.5),0_0_20px_rgba(119,60,229,0.2)] animate-float-card-1">
              <div className="flex items-center gap-2 mb-2 pb-1.5 border-b border-[#2a2347]">
                <div className="flex gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FF795F]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FFB86B]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#773CE5]" />
                </div>
                <span className="text-[10px] font-mono text-[#B99AFF]">
                  ApiController.php
                </span>
              </div>
              <div className="font-mono text-[11px] leading-tight space-y-1">
                <p className="text-[#E879B9]">class <span className="text-white">TenantController</span> &#123;</p>
                <p className="text-[#B99AFF] pl-2.5">public function <span className="text-[#FFB86B]">route()</span> &#123;</p>
                <p className="text-[#94a3b8] pl-5">return <span className="text-[#773CE5]">Response::json()</span>;</p>
                <p className="text-[#B99AFF] pl-2.5">&#125;</p>
                <p className="text-[#E879B9]">&#125;</p>
              </div>
            </div>

            {/* FLOATING UI ELEMENT 2: API & Webhook Node (Top Right) */}
            <div className="absolute -top-2 sm:top-4 right-0 sm:-right-4 z-20 flex items-center gap-3 p-3 rounded-2xl bg-[#17132B]/90 border border-[#E879B9]/40 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.5),0_0_20px_rgba(232,121,185,0.2)] animate-float-card-2">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#E879B9]/20 to-[#773CE5]/30 border border-[#E879B9]/50 flex items-center justify-center text-[#E879B9]">
                <Zap size={18} />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[10px] font-mono text-[#B99AFF]">
                    REST API 200 OK
                  </span>
                </div>
                <p className="text-xs font-mono font-bold text-white">
                  Multi-Tenant Pipeline
                </p>
              </div>
            </div>

            {/* FLOATING UI ELEMENT 3: Database & Cluster Card (Bottom Left) */}
            <div className="absolute -bottom-6 sm:bottom-4 left-2 sm:-left-6 z-20 flex items-center gap-3 p-3 sm:p-3.5 rounded-2xl bg-[#17132B]/90 border border-[#773CE5]/40 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.5),0_0_20px_rgba(119,60,229,0.2)] animate-float-card-2">
              <div className="w-9 h-9 rounded-xl bg-[#773CE5]/20 border border-[#773CE5]/50 flex items-center justify-center text-[#B99AFF]">
                <Database size={18} />
              </div>
              <div>
                <p className="text-[10px] font-mono text-[#B99AFF]">Relational DBs</p>
                <p className="text-xs font-mono font-bold text-white">
                  MySQL &amp; PostgreSQL
                </p>
              </div>
            </div>

            {/* FLOATING UI ELEMENT 4: React & Laravel Component Card (Bottom Right) */}
            <div className="absolute -bottom-6 sm:bottom-2 right-2 sm:-right-6 z-20 flex items-center gap-3 p-3 sm:p-3.5 rounded-2xl bg-[#17132B]/90 border border-[#FF795F]/40 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.5),0_0_20px_rgba(255,121,95,0.2)] animate-float-card-1">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#FF795F]/20 to-[#FFB86B]/20 border border-[#FF795F]/50 flex items-center justify-center text-[#FFB86B]">
                <Code2 size={18} />
              </div>
              <div>
                <p className="text-[10px] font-mono text-[#FFB86B]">Full Stack Engine</p>
                <p className="text-xs font-mono font-bold text-white">
                  Laravel + React / Next.js
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
