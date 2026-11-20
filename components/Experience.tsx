"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, ChevronRight, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const responsibilities = [
  "Architected and developed backend features for a multi-tenant enterprise School ERP platform.",
  "Engineered core modules covering academic scheduling, attendance, examinations, fee processing, and student management.",
  "Designed, tested, and integrated secure, scalable RESTful APIs for mission-critical operations.",
  "Optimized database queries, indexes, and transactional data pipelines using MySQL and PostgreSQL.",
  "Implemented robust authentication, granular Role-Based Access Control (RBAC), and token session security.",
  "Built and enhanced dynamic learning platform features using React.js, Next.js, Node.js, and Express.js.",
  "Identified, debugged, and resolved high-priority production incidents to ensure uninterrupted uptime.",
  "Collaborated with cross-functional QA and design engineering teams via Git, GitHub, and Postman.",
];

const positions = [
  {
    role: "Senior Software Engineer",
    period: "December 2025 – Present",
    type: "Current",
    color: "text-[#B99AFF]",
    bgColor: "bg-[#773CE5]/15",
    borderColor: "border-[#773CE5]/40",
  },
  {
    role: "Junior Software Engineer",
    period: "May 2025 – November 2025",
    type: "Previous",
    color: "text-[#B99AFF]/70",
    bgColor: "bg-[#17132B]",
    borderColor: "border-[#2a2347]",
  },
];

const container = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

export function Experience() {
  return (
    <section
      id="experience"
      className="py-28 bg-[#101426] relative border-t border-[#2a2347]/60"
    >
      <div className="container mx-auto px-4 md:px-6 max-w-5xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={container}
        >
          {/* Section Header */}
          <motion.div variants={fadeUp} className="mb-14">
            <span className="text-xs font-mono text-[#E879B9] tracking-[0.25em] uppercase flex items-center gap-2">
              <Sparkles size={13} />
              Career Timeline // Industry Experience
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">
              Professional Experience
            </h2>
          </motion.div>

          {/* Company card */}
          <motion.div
            variants={fadeUp}
            className="relative p-6 md:p-8 rounded-3xl bg-[#17132B] border border-[#2a2347] hover:border-[#773CE5]/40 transition-all duration-300 mb-10 shadow-[0_15px_40px_rgba(16,20,38,0.7)]"
          >
            {/* Company header */}
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#773CE5]/20 border border-[#773CE5]/40 flex items-center justify-center shrink-0 text-[#B99AFF] shadow-[0_0_15px_rgba(119,60,229,0.3)]">
                  <Briefcase size={22} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white tracking-wide">
                    UEST EdTech Pvt. Ltd.
                  </h3>
                  <p className="text-xs font-mono text-[#B99AFF]/80 mt-1">
                    EdTech Systems · Enterprise Platforms
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#773CE5]/20 border border-[#773CE5]/40 self-start md:self-auto">
                <span className="w-2 h-2 rounded-full bg-[#E879B9] animate-pulse" />
                <span className="text-xs font-mono font-medium text-white">
                  Full-Time Active Role
                </span>
              </div>
            </div>

            {/* Positions timeline */}
            <div className="relative pl-6 space-y-4 mb-8">
              <div className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-[#773CE5] via-[#E879B9] to-[#2a2347]" />
              {positions.map((pos, i) => (
                <div key={i} className="relative">
                  <div
                    className={`absolute left-[-19px] top-[7px] w-3 h-3 rounded-full border-2 ${
                      i === 0
                        ? "border-[#E879B9] bg-[#E879B9] shadow-[0_0_10px_#E879B9]"
                        : "border-[#B99AFF]/60 bg-[#17132B]"
                    }`}
                  />
                  <div
                    className={`p-4 rounded-2xl border ${pos.borderColor} ${pos.bgColor} transition-all`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                      <span className={`font-mono font-semibold text-sm ${pos.color}`}>
                        {pos.role}
                      </span>
                      <div className="flex items-center gap-1.5 text-xs font-mono text-[#B99AFF]/70">
                        <Calendar size={12} />
                        {pos.period}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Responsibilities */}
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-[#FFB86B] mb-4 flex items-center gap-2">
                <ChevronRight size={14} className="text-[#E879B9]" />
                Key Contributions &amp; Architectural Ownership
              </h4>
              <ul className="grid md:grid-cols-2 gap-3">
                {responsibilities.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 group">
                    <span className="mt-[6px] w-1.5 h-1.5 rounded-full bg-[#E879B9] shrink-0 group-hover:shadow-[0_0_8px_#E879B9] transition-all" />
                    <span className="text-sm text-[#FFFFFF]/85 leading-relaxed">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech badges */}
            <div className="mt-8 pt-6 border-t border-[#2a2347] flex flex-wrap gap-2">
              {[
                "PHP",
                "Laravel",
                "MySQL",
                "PostgreSQL",
                "React.js",
                "Next.js",
                "Node.js",
                "Express.js",
                "RESTful APIs",
                "RBAC Security",
                "Git & GitHub",
                "Postman",
              ].map((tech) => (
                <Badge
                  key={tech}
                  variant="secondary"
                  className="bg-[#101426] text-[#B99AFF] border-[#2a2347] hover:border-[#773CE5]/50 hover:text-white transition-all text-xs font-mono cursor-default"
                >
                  {tech}
                </Badge>
              ))}
            </div>
          </motion.div>

          {/* Quick stats / Highlights summary */}
          <motion.div
            variants={fadeUp}
            className="grid grid-cols-3 gap-4"
          >
            {[
              { value: "Full Stack", label: "End-to-End Capabilities" },
              { value: "Production", label: "Enterprise Scale Systems" },
              { value: "Full-Time", label: "Active Professional" },
            ].map((item, i) => (
              <div
                key={i}
                className="flex flex-col items-center p-4 rounded-2xl bg-[#17132B] border border-[#2a2347] text-center hover:border-[#773CE5]/40 transition-all"
              >
                <span className="text-sm font-mono font-bold text-white">
                  {item.value}
                </span>
                <span className="text-xs font-mono text-[#B99AFF]/80 mt-1">
                  {item.label}
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
