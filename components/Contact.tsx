"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Mail, Send, ExternalLink, AlertCircle, CheckCircle, Terminal, Sparkles } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { triggerToast } from "@/components/ui/toast";

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type Status = "idle" | "loading" | "success" | "error";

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

export function Contact() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const submitRef = useRef(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.id]: e.target.value }));
    if (status === "error") setStatus("idle");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitRef.current || status === "loading") return;

    if (!form.name.trim() || form.name.trim().length < 2) {
      setErrorMsg("Please provide your name.");
      setStatus("error");
      return;
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setErrorMsg("Please provide a valid email address.");
      setStatus("error");
      return;
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      setErrorMsg("Please provide a subject.");
      setStatus("error");
      return;
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      setErrorMsg("Message must be at least 10 characters.");
      setStatus("error");
      return;
    }

    submitRef.current = true;
    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to send message.");
      }

      setStatus("success");
      setForm({ name: "", email: "", subject: "", message: "" });
      triggerToast("Message sent successfully!");
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : "Failed to send. Please try again.";
      setErrorMsg(msg);
      setStatus("error");
    } finally {
      submitRef.current = false;
    }
  };

  return (
    <section
      id="contact"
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
              Communication Link // Direct Message
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">
              Have a Project or Opportunity?{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#B99AFF] via-[#E879B9] to-[#FF795F]">
                Let&apos;s Connect.
              </span>
            </h2>
            <p className="text-[#B99AFF]/85 text-base mt-3 max-w-xl">
              I am open to discussions regarding remote software engineering positions, backend development, and high-impact technology projects.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-5 gap-10 lg:gap-16">
            {/* Contact info */}
            <motion.div
              variants={fadeUp}
              className="lg:col-span-2 space-y-4"
            >
              {[
                {
                  icon: Mail,
                  label: "Email Protocol",
                  value: "jensifultariya@gmail.com",
                  href: "mailto:jensifultariya@gmail.com",
                  onClick: (e: React.MouseEvent) => {
                    e.preventDefault();
                    navigator.clipboard.writeText("jensifultariya@gmail.com");
                    triggerToast("Email copied to clipboard!");
                  },
                },
                {
                  icon: FaLinkedin,
                  label: "LinkedIn Network",
                  value: "Jency Fultariya",
                  href: "https://www.linkedin.com/in/jency-fultariya-b927a6232/",
                },
                {
                  icon: FaGithub,
                  label: "GitHub Repositories",
                  value: "Jencyfultariya",
                  href: "https://github.com/Jencyfultariya",
                },
              ].map((contact) => {
                const Icon = contact.icon;
                return (
                  <a
                    key={contact.label}
                    href={contact.href}
                    target={contact.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    onClick={contact.onClick}
                    className="flex items-center gap-4 p-4 rounded-2xl bg-[#17132B] border border-[#2a2347] hover:border-[#773CE5]/50 hover:shadow-[0_0_20px_rgba(119,60,229,0.15)] transition-all duration-200 group cursor-pointer"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#101426] border border-[#2a2347] flex items-center justify-center group-hover:bg-[#773CE5]/20 group-hover:border-[#773CE5]/40 transition-all text-[#B99AFF] group-hover:text-white">
                      <Icon size={18} />
                    </div>
                    <div className="flex-1">
                      <p className="text-[11px] font-mono uppercase text-[#B99AFF]/70">{contact.label}</p>
                      <p className="text-sm font-mono text-white font-medium group-hover:text-[#B99AFF] transition-colors">
                        {contact.value}
                      </p>
                    </div>
                    <ExternalLink
                      size={14}
                      className="text-[#B99AFF]/50 group-hover:text-white transition-colors"
                    />
                  </a>
                );
              })}

              <div className="mt-6 p-4 rounded-2xl bg-[#17132B] border border-[#773CE5]/30 shadow-[0_0_20px_rgba(119,60,229,0.1)]">
                <div className="flex items-center gap-2 mb-1.5">
                  <Sparkles size={14} className="text-[#FFB86B]" />
                  <span className="text-xs font-mono font-semibold text-white uppercase tracking-wider">
                    Instant Ingestion
                  </span>
                </div>
                <p className="text-xs font-mono text-[#B99AFF]/80 leading-relaxed">
                  Submissions are sent directly to my primary inbox via Resend. I respond within 24 hours.
                </p>
              </div>
            </motion.div>

            {/* Contact form */}
            <motion.div variants={fadeUp} className="lg:col-span-3">
              <form
                onSubmit={handleSubmit}
                className="p-6 md:p-8 rounded-3xl bg-[#17132B] border border-[#2a2347] space-y-5 shadow-[0_15px_45px_rgba(16,20,38,0.7)]"
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="name"
                      className="text-xs font-mono uppercase text-[#B99AFF]/80"
                    >
                      Full Name *
                    </label>
                    <Input
                      id="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="e.g. Alex Morgan"
                      className="bg-[#101426] border-[#2a2347] focus-visible:ring-[#773CE5]/40 focus-visible:border-[#773CE5] text-white placeholder:text-white/20 h-11 font-mono text-sm"
                      disabled={status === "loading" || status === "success"}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="email"
                      className="text-xs font-mono uppercase text-[#B99AFF]/80"
                    >
                      Email Address *
                    </label>
                    <Input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="alex@company.com"
                      className="bg-[#101426] border-[#2a2347] focus-visible:ring-[#773CE5]/40 focus-visible:border-[#773CE5] text-white placeholder:text-white/20 h-11 font-mono text-sm"
                      disabled={status === "loading" || status === "success"}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="subject"
                    className="text-xs font-mono uppercase text-[#B99AFF]/80"
                  >
                    Subject *
                  </label>
                  <Input
                    id="subject"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Engineering role / Architecture discussion"
                    className="bg-[#101426] border-[#2a2347] focus-visible:ring-[#773CE5]/40 focus-visible:border-[#773CE5] text-white placeholder:text-white/20 h-11 font-mono text-sm"
                    disabled={status === "loading" || status === "success"}
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="message"
                    className="text-xs font-mono uppercase text-[#B99AFF]/80"
                  >
                    Message Details *
                  </label>
                  <Textarea
                    id="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Describe your technical opportunity, project scope, or requirements..."
                    className="min-h-[140px] bg-[#101426] border-[#2a2347] focus-visible:ring-[#773CE5]/40 focus-visible:border-[#773CE5] text-white placeholder:text-white/20 resize-none font-mono text-sm"
                    disabled={status === "loading" || status === "success"}
                  />
                </div>

                {/* Error message */}
                {status === "error" && errorMsg && (
                  <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-red-500/[0.1] border border-red-500/30">
                    <AlertCircle
                      size={15}
                      className="text-[#FF795F] mt-0.5 shrink-0"
                    />
                    <p className="text-xs font-mono text-[#FF795F]">{errorMsg}</p>
                  </div>
                )}

                {/* Success message */}
                {status === "success" && (
                  <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-emerald-500/[0.1] border border-emerald-500/30">
                    <CheckCircle
                      size={15}
                      className="text-emerald-400 mt-0.5 shrink-0"
                    />
                    <p className="text-xs font-mono text-emerald-400">
                      Message transmitted successfully! I will reply to your email shortly.
                    </p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === "loading" || status === "success"}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-mono font-semibold uppercase tracking-wider text-white bg-gradient-to-r from-[#773CE5] via-[#E879B9] to-[#FF795F] hover:opacity-95 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl transition-all duration-200 shadow-[0_0_25px_rgba(119,60,229,0.4)] cursor-pointer"
                >
                  {status === "loading" ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Transmitting Message...
                    </>
                  ) : status === "success" ? (
                    <>
                      <CheckCircle size={15} />
                      Transmitted Successfully
                    </>
                  ) : (
                    <>
                      <Send size={15} />
                      Transmit Message
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
