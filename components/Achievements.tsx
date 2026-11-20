"use client";

import { motion } from "framer-motion";
import { Award, Trophy, BookOpen, Star, GraduationCap, Terminal } from "lucide-react";

const achievements = [
  {
    icon: BookOpen,
    title: "Teaching Assistant – Java Programming",
    subtitle: "Darshan University · 2023",
    color: "text-[#B99AFF]",
    bg: "bg-[#773CE5]/20",
    border: "border-[#773CE5]/40",
  },
  {
    icon: Trophy,
    title: "Top 5 – Inter-College Coding Hackathon",
    subtitle: "Algorithm Design & Rapid Prototyping",
    color: "text-[#FFB86B]",
    bg: "bg-[#FFB86B]/15",
    border: "border-[#FFB86B]/30",
  },
  {
    icon: Star,
    title: "Built Production-Grade Scalable Systems",
    subtitle: "Multi-tenant ERP & High-Performance APIs",
    color: "text-[#E879B9]",
    bg: "bg-[#E879B9]/15",
    border: "border-[#E879B9]/30",
  },
  {
    icon: Award,
    title: "AI, Cloud & Web Engineering Summits",
    subtitle: "Active contributor and continuous learner",
    color: "text-[#FF795F]",
    bg: "bg-[#FF795F]/15",
    border: "border-[#FF795F]/30",
  },
];

const education = [
  {
    degree: "B.Tech – Computer Science Engineering",
    institution: "Darshan University",
    period: "2021 – 2025",
    detail: "CGPA: 8.15",
  },
  {
    degree: "Higher Secondary Education (Science)",
    institution: "Nirmal Science School",
    period: "2019 – 2021",
    detail: "",
  },
  {
    degree: "Secondary School Certificate",
    institution: "Nirmal Science School",
    period: "2019",
    detail: "",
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
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export function Achievements() {
  return (
    <section
      id="achievements"
      className="py-28 bg-[#101426] relative border-t border-[#2a2347]/60"
    >
      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={container}
        >
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Achievements */}
            <div>
              <motion.div variants={fadeUp} className="mb-10">
                <span className="text-xs font-mono text-[#E879B9] tracking-[0.25em] uppercase flex items-center gap-2">
                  <Terminal size={13} />
                  Milestones // Recognitions
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">
                  Achievements
                </h2>
              </motion.div>

              <div className="space-y-3.5">
                {achievements.map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={i}
                      variants={fadeUp}
                      className={`flex items-start gap-4 p-5 rounded-2xl border bg-[#17132B] ${item.border} hover:border-[#773CE5]/60 hover:shadow-[0_0_20px_rgba(119,60,229,0.15)] transition-all duration-200 group`}
                      whileHover={{ x: 4 }}
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    >
                      <div
                        className={`w-10 h-10 rounded-xl ${item.bg} border ${item.border} flex items-center justify-center shrink-0 shadow-[0_0_12px_rgba(119,60,229,0.2)]`}
                      >
                        <Icon size={18} className={item.color} />
                      </div>
                      <div>
                        <p className="text-sm font-mono font-medium text-white leading-tight">
                          {item.title}
                        </p>
                        <p className="text-xs font-mono text-[#B99AFF]/80 mt-1">
                          {item.subtitle}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Education */}
            <div>
              <motion.div variants={fadeUp} className="mb-10">
                <span className="text-xs font-mono text-[#E879B9] tracking-[0.25em] uppercase flex items-center gap-2">
                  <Terminal size={13} />
                  Academic // Foundation
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">
                  Education
                </h2>
              </motion.div>

              <div className="relative pl-5 space-y-5">
                <div className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-[#773CE5] via-[#E879B9] to-[#2a2347]" />

                {education.map((edu, i) => (
                  <motion.div key={i} variants={fadeUp} className="relative">
                    <div
                      className={`absolute left-[-19px] top-[10px] w-3 h-3 rounded-full border-2 ${
                        i === 0
                          ? "border-[#E879B9] bg-[#E879B9] shadow-[0_0_8px_#E879B9]"
                          : "border-[#B99AFF] bg-[#101426]"
                      }`}
                    />
                    <div className="p-5 rounded-3xl bg-[#17132B] border border-[#2a2347] hover:border-[#773CE5]/40 transition-all duration-200">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h4 className="text-sm font-mono font-semibold text-white">
                            {edu.degree}
                          </h4>
                          <div className="flex items-center gap-1.5 mt-1">
                            <GraduationCap size={13} className="text-[#B99AFF]" />
                            <span className="text-xs font-mono text-[#B99AFF]/80">
                              {edu.institution}
                            </span>
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="text-xs font-mono text-[#B99AFF]/70">
                            {edu.period}
                          </span>
                          {edu.detail && (
                            <div className="mt-1 px-2.5 py-0.5 rounded-full bg-[#773CE5]/20 border border-[#773CE5]/40">
                              <span className="text-xs font-mono font-semibold text-white">
                                {edu.detail}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
