"use client";

import { motion } from "framer-motion";
import { Terminal } from "lucide-react";

const skillCategories = [
  {
    category: "Backend Engineering",
    description: "Core architectural domain",
    skills: [
      "PHP",
      "Laravel",
      "RESTful APIs",
      "Node.js",
      "Express.js",
      "Blade Templates",
    ],
    accent: true,
  },
  {
    category: "Frontend Development",
    description: "Modern interactive UI",
    skills: ["JavaScript", "React.js", "Next.js", "HTML5", "CSS3 / Tailwind"],
    accent: false,
  },
  {
    category: "Databases & Storage",
    description: "Schema design & query tuning",
    skills: ["MySQL", "PostgreSQL", "SQL Server", "Query Optimization"],
    accent: false,
  },
  {
    category: "Programming Languages",
    description: "Multi-language foundation",
    skills: ["PHP", "JavaScript", "Java", "Python", "C#"],
    accent: false,
  },
  {
    category: "Tools & DevOps",
    description: "Modern engineering tooling",
    skills: ["Git", "GitHub", "Postman", "Linux", "MAMP", "Vercel"],
    accent: false,
  },
  {
    category: "Core Knowledge",
    description: "Computer science fundamentals",
    skills: [
      "Data Structures & Algorithms",
      "OOP",
      "DBMS",
      "Operating Systems",
      "Authentication & RBAC",
      "Multi-Tenant Systems",
    ],
    accent: false,
  },
];

const container = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export function Skills() {
  return (
    <section
      id="skills"
      className="py-28 bg-[#101426] relative border-t border-[#2a2347]/60"
    >
      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={container}
        >
          {/* Header */}
          <motion.div variants={fadeUp} className="mb-14">
            <span className="text-xs font-mono text-[#E879B9] tracking-[0.25em] uppercase flex items-center gap-2">
              <Terminal size={13} />
              Stack &amp; Frameworks // Capabilities
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">
              Technical Arsenal
            </h2>
            <p className="text-[#B99AFF]/85 text-base mt-3 max-w-xl">
              Languages, frameworks, and architecture patterns battle-tested in real-world production environments.
            </p>
          </motion.div>

          {/* Skills grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {skillCategories.map((cat) => (
              <motion.div
                key={cat.category}
                variants={fadeUp}
                className={`p-6 rounded-3xl border transition-all duration-300 hover:border-[#773CE5]/60 hover:shadow-[0_10px_35px_rgba(119,60,229,0.2)] group ${
                  cat.accent
                    ? "bg-[#17132B] border-[#773CE5]/40 shadow-[0_0_25px_rgba(119,60,229,0.15)]"
                    : "bg-[#17132B]/80 border-[#2a2347]"
                }`}
              >
                <div className="mb-5">
                  <div className="flex items-center justify-between">
                    <h3
                      className={`font-mono font-semibold text-sm ${
                        cat.accent ? "text-white" : "text-white"
                      }`}
                    >
                      {cat.category}
                    </h3>
                    <span className="w-2 h-2 rounded-full bg-[#E879B9] group-hover:shadow-[0_0_8px_#E879B9] transition-all" />
                  </div>
                  <p className="text-xs font-mono text-[#B99AFF]/70 mt-1">
                    {cat.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all duration-200 cursor-default ${
                        cat.accent
                          ? "bg-[#773CE5]/20 text-white hover:bg-[#773CE5]/35 border border-[#773CE5]/40 shadow-sm"
                          : "bg-[#101426] text-[#B99AFF] hover:text-white hover:border-[#773CE5]/40 border border-[#2a2347]"
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
