"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, CheckCircle2, MessageCircle } from "lucide-react";
import { MODAL_CONTENTS, WHATSAPP_NUMBER_DISPLAY } from "@/data/siteContent";
import { useSite } from "./SiteContext";

export default function InfoModal() {
  const { activeModal, closeModal } = useSite();
  const content = activeModal ? MODAL_CONTENTS[activeModal] : null;

  useEffect(() => {
    if (!activeModal) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeModal, closeModal]);

  return (
    <AnimatePresence>
      {content && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeModal}
          className="fixed inset-0 z-[80] bg-black/65 backdrop-blur-[3px] flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[580px] bg-white dark:bg-[#131a27] text-[#191514] dark:text-[#f3f4f6] border border-[#b19777]/30 shadow-2xl p-6 sm:p-8"
          >
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close modal"
              className="absolute top-5 right-5 w-9 h-9 rounded-full border border-[#b19777]/30 flex items-center justify-center text-[#888] hover:text-[#191514] dark:hover:text-white hover:border-[#b19777] transition-colors"
            >
              <X size={18} />
            </button>

            <div className="flex items-center mb-2">
              <span className="inline-block w-[36px] h-[1px] bg-[#b19777] mr-3" />
              <span className="font-teko text-[16px] tracking-[3px] uppercase text-[#b19777]">
                {content.eyebrow}
              </span>
            </div>

            <h3 className="text-[24px] sm:text-[28px] font-semibold uppercase tracking-[0.5px]">
              {content.title}
            </h3>
            <p className="text-[13px] text-[#9a7951] dark:text-[#d4b892] font-medium mt-1 mb-4">
              {content.subtitle}
            </p>

            <div className="space-y-3 text-[14px] leading-[1.8] text-[#555] dark:text-[#a8b3c5]">
              {content.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <ul className="mt-5 space-y-2 border-t border-black/10 dark:border-white/10 pt-4">
              {content.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-[13.5px] font-medium text-[#191514] dark:text-[#e5e7eb]"
                >
                  <CheckCircle2
                    size={16}
                    className="text-[#b19777] shrink-0"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-2">
              <a
                href={content.ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25d366] hover:bg-[#1ebe5d] text-white text-[13px] font-medium uppercase tracking-[1.2px] px-5 py-3 transition-colors"
              >
                <MessageCircle size={17} />
                <span>{content.ctaLabel}</span>
              </a>
              <span className="text-[12px] text-[#888] dark:text-[#9ca3af]">
                WhatsApp: {WHATSAPP_NUMBER_DISPLAY}
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
