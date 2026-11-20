"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ExternalLink,
  X,
  Layers,
  Code2,
  Webhook,
  ShoppingCart,
  Sparkles,
  Terminal,
} from "lucide-react";

type Project = {
  id: string;
  number: string;
  title: string;
  category: string;
  categoryType: string;
  description: string;
  intro: string;
  tech: string[];
  contributions: string[];
  features?: string[];
  icon: React.ComponentType<{ size?: number; className?: string }>;
};

const projects: Project[] = [
  {
    id: "erp",
    number: "01",
    title: "School ERP Management Platform",
    category: "Enterprise Software",
    categoryType: "Backend & Systems Architecture",
    description:
      "An enterprise multi-tenant School ERP platform centralizing academic operations, administrative workflows, timetable generation, and role-based access control.",
    intro:
      "An enterprise multi-tenant School ERP platform engineered to centralize and automate school administration and academic operations. The platform supports robust multi-tenant data isolation with modules covering student lifecycle, staff workflows, biometric attendance, examination grading, fee processing, and administrative security.",
    tech: ["PHP", "Laravel", "MySQL", "JavaScript", "REST APIs", "Blade"],
    contributions: [
      "Backend Architecture & Feature Engineering",
      "RESTful API Development & Contract Design",
      "Normalized Relational Database Modeling",
      "Multi-Tenant Application Logic & Tenant Isolation",
      "Role-Based Access Control (RBAC) & Session Auth",
      "High-Traffic Production Debugging & Incident Mitigation",
      "SQL Query Performance Tuning & Optimization",
    ],
    features: [
      "Student Management",
      "Staff Management",
      "Attendance Management",
      "Academic Setup",
      "Academic Calendar",
      "Timetable Management",
      "Examination Management",
      "Finance & Fees",
      "Work Management",
      "Documents",
      "Gallery",
      "App Management",
      "Transport",
      "Circulars",
      "Gatepass Management",
      "Complaint Management",
      "Concerns",
      "Suppliers",
      "Canteen",
      "HeatMap",
      "Store Management",
      "Hostel Management",
    ],
    icon: Layers,
  },
  {
    id: "lms",
    number: "02",
    title: "UEST Interactive Learning Platform",
    category: "Learning Management",
    categoryType: "Full Stack Web Application",
    description:
      "A scalable learning platform featuring real-time scoring, streak gamification, authentication, notification engine, and modular microservices.",
    intro:
      "A modern, interactive learning management system designed to deliver engaging student learning experiences with real-time scoring mechanisms, streak tracking, push notifications, and granular permission access.",
    tech: ["React.js", "Next.js", "Node.js", "Express.js", "PostgreSQL"],
    contributions: [
      "Full Stack Application Feature Development",
      "Microservice API Design & Integration",
      "JWT Authentication & Session Management",
      "PostgreSQL Relational Data Modeling",
      "Deployment Support & UI Performance Tuning",
    ],
    features: [
      "Real-Time Scoring Engine",
      "Gamified Streak Tracking",
      "Secure Token Authentication",
      "Push & Event Notifications",
      "Role-Based Permission Schema",
      "Modular Microservices Architecture",
    ],
    icon: Code2,
  },
  {
    id: "whatsapp",
    number: "03",
    title: "WhatsApp Business API Automation",
    category: "Backend Automation",
    categoryType: "API & Webhook Pipeline",
    description:
      "Backend webhook-based event processing pipeline integrating WhatsApp Business API for automated message delivery, retries, and telemetry.",
    intro:
      "A resilient backend integration showcasing webhook-based event automation. Automates outbound messaging, status callback processing, and delivery retries with comprehensive error handling and logging.",
    tech: ["PHP", "Laravel", "REST APIs", "Webhooks", "WhatsApp Business API"],
    contributions: [
      "Webhook Ingestion & Validation Pipeline",
      "Third-Party API Integration & Error Retry Handlers",
      "Automated Transactional Message Dispatching",
      "Backend Event Queuing & Processing",
      "Payload Verification & Failure Telemetry",
    ],
    features: [
      "Real-Time Webhook Processing",
      "Outbound Message Dispatcher",
      "Automatic Retry & Dead-Letter Handling",
      "Payload Security & Validation",
      "Audit Logging & Status Tracking",
    ],
    icon: Webhook,
  },
  {
    id: "dessert",
    number: "04",
    title: "Dessert Shop E-Commerce Platform",
    category: "E-Commerce",
    categoryType: "Full Stack Web Application",
    description:
      "An e-commerce web platform developed using ASP.NET MVC with product catalogs, shopping cart logic, order processing, and user authentication.",
    intro:
      "A database-driven e-commerce application developed using ASP.NET MVC featuring catalog browsing, transactional cart operations, order tracking, and responsive layout.",
    tech: ["ASP.NET MVC", "C#", "SQL Server", "HTML5", "CSS3"],
    contributions: [
      "MVC Architecture & Controller Logic",
      "Database Modeling & Stored Procedures",
      "Cart Session & State Management",
      "Secure Customer Authentication",
      "Responsive UI & Form Validations",
    ],
    features: [
      "Dynamic Product Management",
      "Persistent Shopping Cart",
      "Customer Authentication System",
      "Order Placement & History Tracking",
      "Server-Side Form Validation",
      "Adaptive Mobile Layout",
    ],
    icon: ShoppingCart,
  },
];

const container = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section
      id="projects"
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
              Portfolio // Selected Systems
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">
              Featured Engineering Projects
            </h2>
            <p className="text-[#B99AFF]/85 text-base mt-3 max-w-xl">
              Production architectures, full-stack applications, and automation pipelines built with modern engineering standards.
            </p>
          </motion.div>

          {/* Projects list */}
          <div className="space-y-5">
            {projects.map((project) => {
              const Icon = project.icon;
              return (
                <motion.div
                  key={project.id}
                  variants={fadeUp}
                  className="group relative p-6 md:p-8 rounded-3xl bg-[#17132B] border border-[#2a2347] hover:border-[#773CE5]/60 hover:shadow-[0_15px_45px_rgba(119,60,229,0.2)] transition-all duration-300 cursor-pointer overflow-hidden"
                  onClick={() => setSelectedProject(project)}
                  whileHover={{ y: -3 }}
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
                    <div className="flex items-start gap-5 flex-1">
                      {/* Number */}
                      <span className="text-5xl font-mono font-bold text-[#2a2347] group-hover:text-[#B99AFF]/30 leading-none shrink-0 select-none transition-colors">
                        {project.number}
                      </span>

                      <div className="flex-1">
                        <div className="flex items-center gap-2.5 mb-2.5">
                          <div className="w-8 h-8 rounded-xl bg-[#773CE5]/20 border border-[#773CE5]/40 flex items-center justify-center text-[#B99AFF]">
                            <Icon size={16} />
                          </div>
                          <span className="text-xs font-mono font-medium text-[#E879B9]">
                            {project.category} · {project.categoryType}
                          </span>
                        </div>

                        <h3 className="text-xl md:text-2xl font-bold text-white mb-2.5 group-hover:text-[#B99AFF] transition-colors duration-200">
                          {project.title}
                        </h3>
                        <p className="text-sm text-[#B99AFF]/80 leading-relaxed mb-5 max-w-2xl font-sans">
                          {project.description}
                        </p>

                        <div className="flex flex-wrap gap-2">
                          {project.tech.map((t) => (
                            <span
                              key={t}
                              className="px-2.5 py-1 rounded-lg text-xs font-mono bg-[#101426] border border-[#2a2347] text-white/90 group-hover:border-[#773CE5]/40 transition-colors"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* View Details Pill */}
                    <div className="flex items-center gap-2 self-start md:self-center px-4 py-2 rounded-xl bg-[#101426] border border-[#2a2347] group-hover:border-[#773CE5]/50 group-hover:bg-[#773CE5]/10 text-xs font-mono text-[#B99AFF] group-hover:text-white transition-all">
                      <span>System Specs</span>
                      <ExternalLink size={13} />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-[#101426]/85 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto bg-[#17132B] border border-[#773CE5]/40 rounded-3xl z-10 shadow-[0_25px_60px_rgba(0,0,0,0.8),0_0_35px_rgba(119,60,229,0.3)]"
            >
              {/* Modal Header */}
              <div className="sticky top-0 z-10 flex items-center justify-between p-6 bg-[#17132B]/95 backdrop-blur-xl border-b border-[#2a2347]">
                <div>
                  <span className="text-xs font-mono text-[#E879B9]">
                    {selectedProject.category} · {selectedProject.categoryType}
                  </span>
                  <h3 className="text-xl md:text-2xl font-bold text-white mt-1">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-2 rounded-xl bg-[#101426] border border-[#2a2347] hover:border-[#773CE5]/50 text-[#B99AFF] hover:text-white transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-6 md:p-8 space-y-7">
                {/* Intro */}
                <div>
                  <h4 className="text-xs font-mono text-[#FFB86B] uppercase tracking-widest mb-2 flex items-center gap-2">
                    <Sparkles size={13} className="text-[#FF795F]" />
                    Project Overview
                  </h4>
                  <p className="text-[#B99AFF]/85 text-sm leading-relaxed">
                    {selectedProject.intro}
                  </p>
                </div>

                {/* Tech stack */}
                <div>
                  <h4 className="text-xs font-mono text-[#FFB86B] uppercase tracking-widest mb-3">
                    Technology Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tech.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1.5 rounded-xl text-xs font-mono bg-[#773CE5]/20 text-white border border-[#773CE5]/40"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Features/Modules */}
                {selectedProject.features && (
                  <div>
                    <h4 className="text-xs font-mono text-[#FFB86B] uppercase tracking-widest mb-3">
                      Architectural Modules &amp; Subsystems
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.features.map((f) => (
                        <span
                          key={f}
                          className="px-3 py-1 rounded-lg text-xs font-mono bg-[#101426] border border-[#2a2347] text-white/90"
                        >
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* My contributions */}
                <div>
                  <h4 className="text-xs font-mono text-[#FFB86B] uppercase tracking-widest mb-3">
                    Key Contributions &amp; Engineering Scope
                  </h4>
                  <ul className="space-y-2.5">
                    {selectedProject.contributions.map((c, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="mt-[6px] w-1.5 h-1.5 rounded-full bg-[#E879B9] shadow-[0_0_6px_#E879B9] shrink-0" />
                        <span className="text-sm text-white/90">{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
