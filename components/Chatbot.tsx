"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, User, Loader2, Sparkles } from "lucide-react";

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

let msgCounter = 0;
const getMessageId = () => `msg_${++msgCounter}`;

const SUGGESTED_QUESTIONS = [
  "What is Jency's backend expertise?",
  "Tell me about her Laravel experience.",
  "What is the School ERP project?",
  "What technologies does she use?",
  "How can I contact Jency?",
];

const WELCOME_MESSAGE: Message = {
  id: "welcome",
  role: "assistant",
  content:
    "Hi! I'm Jency AI. I can help you learn about Jency's technical expertise, professional experience, projects, and availability for remote opportunities.",
};

function formatContent(content: string): React.ReactNode {
  const lines = content.split("\n");
  return lines.map((line, i) => {
    const parts = line.split(/(\*\*[^*]+\*\*)/g).map((part, j) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong key={j} className="text-[#B99AFF] font-semibold font-mono">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return part;
    });

    if (line.startsWith("- ") || line.startsWith("• ")) {
      return (
        <div key={i} className="flex items-start gap-2 my-0.5">
          <span className="text-[#E879B9] mt-1 shrink-0">•</span>
          <span>{parts}</span>
        </div>
      );
    }

    if (line.trim() === "") return <div key={i} className="h-2" />;

    return <div key={i}>{parts}</div>;
  });
}

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
        inputRef.current?.focus();
      }, 100);
    }
  }, [isOpen, messages]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;

    const userMessage: Message = {
      id: getMessageId(),
      role: "user",
      content: trimmed,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed }),
      });

      const data = await res.json();

      const assistantMessage: Message = {
        id: getMessageId(),
        role: "assistant",
        content:
          data.reply ||
          data.error ||
          "Sorry, I encountered an issue. Please try again.",
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: getMessageId(),
          role: "assistant",
          content:
            "Sorry, something went wrong. Please try again or reach Jency directly at jensifultariya@gmail.com",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <>
      {/* Premium Glassmorphic Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed bottom-24 right-4 md:right-8 z-50 w-[calc(100vw-2rem)] max-w-sm sm:max-w-md"
          >
            <div className="flex flex-col bg-[#17132B]/95 backdrop-blur-2xl border border-[#773CE5]/40 rounded-3xl shadow-[0_20px_60px_rgba(16,20,38,0.9),0_0_40px_rgba(119,60,229,0.3)] overflow-hidden h-[540px] max-h-[82vh]">
              {/* Header with Robot Avatar & Jency Profile Tag */}
              <div className="flex items-center justify-between px-5 py-4 bg-gradient-to-r from-[#17132B] via-[#101426] to-[#17132B] border-b border-[#2a2347] shrink-0">
                <div className="flex items-center gap-3">
                  {/* Futuristic Purple Robot Avatar */}
                  <div className="relative w-10 h-10 rounded-2xl overflow-hidden border border-[#E879B9]/50 shadow-[0_0_15px_rgba(232,121,185,0.4)] bg-[#101426]">
                    <Image
                      src="/robot-avatar.png"
                      alt="Jency AI Robot"
                      fill
                      sizes="40px"
                      className="object-cover"
                    />
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-mono font-bold text-white tracking-wide">
                        Jency AI
                      </p>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-gradient-to-r from-[#773CE5] to-[#E879B9] text-white shadow-sm">
                        v2.0
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E879B9] opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E879B9]"></span>
                      </span>
                      <span className="text-[11px] font-mono text-[#B99AFF]">
                        Assistant for Jency Fultariya
                      </span>
                    </div>
                  </div>
                </div>

                {/* Mini Jency Portrait & Close */}
                <div className="flex items-center gap-2">
                  <div className="relative w-7 h-7 rounded-full overflow-hidden border border-[#773CE5]/50 shadow-sm" title="Jency Fultariya">
                    <Image
                      src="/hero-character.png"
                      alt="Jency"
                      fill
                      sizes="28px"
                      className="object-cover object-top"
                    />
                  </div>

                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-1.5 rounded-xl bg-[#101426] border border-[#2a2347] hover:border-[#773CE5]/60 text-[#B99AFF] hover:text-white transition-colors cursor-pointer"
                    aria-label="Close chat"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>

              {/* Chat Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 font-sans text-xs">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex gap-3 ${
                      msg.role === "user" ? "flex-row-reverse" : "flex-row"
                    }`}
                  >
                    <div className="shrink-0 mt-0.5">
                      {msg.role === "assistant" ? (
                        <div className="relative w-7 h-7 rounded-xl overflow-hidden border border-[#773CE5]/50 shadow-[0_0_10px_rgba(119,60,229,0.3)] bg-[#101426]">
                          <Image
                            src="/robot-avatar.png"
                            alt="Jency AI"
                            fill
                            sizes="28px"
                            className="object-cover"
                          />
                        </div>
                      ) : (
                        <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-[#773CE5] to-[#E879B9] flex items-center justify-center text-white shadow-sm">
                          <User size={13} />
                        </div>
                      )}
                    </div>

                    <div
                      className={`max-w-[82%] rounded-2xl px-4 py-3 leading-relaxed shadow-md ${
                        msg.role === "user"
                          ? "bg-gradient-to-r from-[#773CE5] to-[#E879B9] text-white font-medium ml-auto shadow-[0_0_20px_rgba(119,60,229,0.25)]"
                          : "bg-[#101426]/90 border border-[#2a2347] text-[#FFFFFF]/90"
                      }`}
                    >
                      {msg.role === "assistant"
                        ? formatContent(msg.content)
                        : msg.content}
                    </div>
                  </div>
                ))}

                {/* Loading indicator */}
                {isLoading && (
                  <div className="flex gap-3">
                    <div className="relative w-7 h-7 rounded-xl overflow-hidden border border-[#773CE5]/50 bg-[#101426] shrink-0">
                      <Image
                        src="/robot-avatar.png"
                        alt="Jency AI"
                        fill
                        sizes="28px"
                        className="object-cover"
                      />
                    </div>
                    <div className="bg-[#101426] border border-[#2a2347] rounded-2xl px-4 py-2.5 flex items-center gap-2 text-[#B99AFF]">
                      <Loader2 size={13} className="text-[#E879B9] animate-spin" />
                      <span className="text-[11px] font-mono">Synthesizing response...</span>
                    </div>
                  </div>
                )}

                {/* Suggested Questions */}
                {messages.length === 1 && (
                  <div className="space-y-2 mt-4 pt-2 border-t border-[#2a2347]/60">
                    <p className="text-[10px] text-[#FFB86B] font-mono uppercase tracking-wider flex items-center gap-1.5">
                      <Sparkles size={11} className="text-[#FF795F]" />
                      Suggested Queries:
                    </p>
                    {SUGGESTED_QUESTIONS.map((q) => (
                      <button
                        key={q}
                        onClick={() => sendMessage(q)}
                        className="w-full text-left text-xs font-mono text-[#B99AFF] hover:text-white px-3.5 py-2.5 rounded-xl bg-[#101426]/70 border border-[#2a2347] hover:border-[#773CE5]/50 hover:bg-[#773CE5]/10 transition-all duration-150 leading-snug cursor-pointer shadow-sm"
                      >
                        ⚡ {q}
                      </button>
                    ))}
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Input Form */}
              <form
                onSubmit={handleSubmit}
                className="flex items-center gap-2 px-3.5 py-3 bg-[#101426] border-t border-[#2a2347] shrink-0"
              >
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask Jency AI anything..."
                  disabled={isLoading}
                  className="flex-1 bg-[#17132B] border border-[#2a2347] rounded-xl px-4 py-2 text-xs font-mono text-white placeholder:text-[#B99AFF]/40 focus:outline-none focus:border-[#773CE5] disabled:opacity-50 transition-colors"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className="w-9 h-9 rounded-xl bg-gradient-to-r from-[#773CE5] to-[#E879B9] hover:opacity-90 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center transition-all shrink-0 text-white shadow-[0_0_15px_rgba(119,60,229,0.35)] cursor-pointer"
                  aria-label="Send message"
                >
                  <Send size={14} />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Robot Chat Launcher Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 md:right-8 z-50 p-1.5 rounded-2xl bg-gradient-to-tr from-[#773CE5] via-[#E879B9] to-[#FF795F] shadow-[0_10px_35px_rgba(119,60,229,0.5),0_0_20px_rgba(232,121,185,0.4)] flex items-center justify-center transition-all duration-200 cursor-pointer group"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        aria-label="Open Jency AI chat assistant"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="w-12 h-12 rounded-xl bg-[#17132B] flex items-center justify-center text-white"
            >
              <X size={22} className="text-[#FF795F]" />
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="w-12 h-12 rounded-xl bg-[#17132B] flex items-center justify-center overflow-hidden relative"
            >
              <Image
                src="/robot-avatar.png"
                alt="Jency AI Avatar"
                fill
                sizes="48px"
                className="object-cover p-1 group-hover:scale-110 transition-transform"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </>
  );
}
