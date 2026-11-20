"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";

export function triggerToast(message: string) {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("show-toast", { detail: message }));
  }
}

export function ToastContainer() {
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const handleToast = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      setToast(customEvent.detail);
    };

    window.addEventListener("show-toast", handleToast);
    return () => {
      window.removeEventListener("show-toast", handleToast);
    };
  }, []);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        setToast(null);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          className="fixed bottom-6 right-6 z-[100] flex items-center bg-zinc-950/90 border border-primary/30 backdrop-blur-md text-white py-3.5 px-5 rounded-2xl shadow-2xl shadow-primary/5"
        >
          <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center mr-3 text-primary shrink-0">
            <Check size={12} className="stroke-[3]" />
          </div>
          <span className="text-sm font-medium">{toast}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
