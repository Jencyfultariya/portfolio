"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Server,
  Layers,
  Zap,
  MessageSquare,
  Bug,
  Terminal,
} from "lucide-react";

const highlights = [
  { icon: Layers, label: "Multi-Tenant Architecture" },
  { icon: Server, label: "Backend System Design" },
  { icon: MessageSquare, label: "Webhook & API Automation" },
  { icon: Bug, label: "High-Load Production Debugging" },
];

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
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

export function About() {
  return (
    <section id="about" className="py-28 bg-[#101426] relative border-t border-[#2a2347]/60">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#773CE5]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-[#FF795F]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 max-w-6xl relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={container}
          className="grid lg:grid-cols-2 gap-16 items-start"
        >
          {/* Left column */}
          <div>
            <motion.div variants={fadeUp} className="mb-2">
              <span className="text-xs font-mono text-[#E879B9] tracking-[0.25em] uppercase flex items-center gap-2">
                <Terminal size={13} />
                About // Engineering Persona
              </span>
            </motion.div>
            <motion.h2
              variants={fadeUp}
              className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight"
            >
              Engineering Robust Solutions for{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#B99AFF] via-[#E879B9] to-[#FF795F]">
                Real-World Complex Systems
              </span>
            </motion.h2>

            <motion.div
              variants={fadeUp}
              className="space-y-4 text-[#B99AFF]/85 text-base leading-relaxed"
            >
              <p>
                I am a Backend-Focused Software Engineer with hands-on production experience at{" "}
                <span className="text-white font-medium">UEST EdTech Pvt. Ltd.</span>
              </p>
              <p>
                My core expertise centers around{" "}
                <span className="text-white font-medium font-mono">PHP, Laravel, MySQL</span>
                , RESTful API development, multi-tenant architecture, database schema design,
                third-party API integrations, and webhook-based automation.
              </p>
              <p>
                I have architected and maintained backend services for enterprise School ERP systems,
                building secure workflows across academic scheduling, attendance, examinations,
                finance, and identity management.
              </p>
              <p>
                Beyond backend systems, I actively build full stack applications using React.js,
                Next.js, Node.js, Express.js, and PostgreSQL — optimizing performance, database
                queries, and architectural scalability.
              </p>
            </motion.div>

            {/* Core highlights */}
            <motion.div
              variants={fadeUp}
              className="grid grid-cols-2 gap-3 mt-8"
            >
              {highlights.map((h, i) => {
                const Icon = h.icon;
                return (
                  <div
                    key={i}
                    className="flex items-center gap-3 p-3.5 rounded-xl bg-[#17132B] border border-[#2a2347] hover:border-[#773CE5]/40 hover:shadow-[0_0_15px_rgba(119,60,229,0.15)] transition-all"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#773CE5]/15 border border-[#773CE5]/30 flex items-center justify-center shrink-0">
                      <Icon size={15} className="text-[#B99AFF]" />
                    </div>
                    <span className="text-xs font-mono text-white leading-tight">
                      {h.label}
                    </span>
                  </div>
                );
              })}
            </motion.div>
          </div>

          {/* Right column */}
          <motion.div variants={fadeUp} className="space-y-5">
            {/* Profile card with stylized portrait */}
            <div className="p-6 md:p-8 rounded-3xl bg-[#17132B] border border-[#2a2347] hover:border-[#773CE5]/40 transition-all duration-300 relative overflow-hidden group shadow-[0_15px_40px_rgba(16,20,38,0.7)]">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#E879B9]/15 to-transparent rounded-bl-full pointer-events-none" />

              <div className="flex items-center gap-4 mb-6">
                <div className="relative w-16 h-16 rounded-2xl overflow-hidden border-2 border-[#773CE5]/60 shadow-[0_0_20px_rgba(119,60,229,0.35)] shrink-0">
                  <Image
                    src="/hero-character.png"
                    alt="Jency Fultariya"
                    fill
                    sizes="64px"
                    className="object-cover object-top"
                  />
                </div>
                <div>
                  <div className="text-white font-bold text-lg">Jency Fultariya</div>
                  <div className="text-xs font-mono text-[#E879B9]">
                    Backend-Focused Software Engineer
                  </div>
                </div>
              </div>

              <div className="space-y-3 font-mono text-xs">
                {[
                  { label: "Company", value: "UEST EdTech Pvt. Ltd." },
                  { label: "Role", value: "Senior Software Engineer" },
                  { label: "Specialization", value: "Backend & Systems Architecture" },
                  { label: "Availability", value: "Open to Remote Roles" },
                  { label: "Education", value: "B.Tech CSE (CGPA 8.15)" },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between py-2.5 border-b border-[#2a2347]/60 last:border-0"
                  >
                    <span className="text-[#B99AFF]/80">{row.label}</span>
                    <span className="text-white font-medium">{row.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Focus areas */}
            <div className="p-6 rounded-3xl bg-[#17132B] border border-[#2a2347]">
              <div className="flex items-center gap-2 mb-4">
                <Zap size={14} className="text-[#FFB86B]" />
                <span className="text-xs font-mono font-semibold text-white uppercase tracking-wider">
                  Core Engineering Capabilities
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  "PHP & Laravel",
                  "RESTful APIs",
                  "Multi-Tenant Systems",
                  "MySQL & PostgreSQL",
                  "Authentication & RBAC",
                  "Webhook Automations",
                  "React.js & Next.js",
                  "Production Debugging",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 rounded-lg text-xs font-mono bg-[#101426] border border-[#2a2347] text-[#B99AFF] hover:text-white hover:border-[#773CE5]/50 transition-all cursor-default"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
