"use client";

import { motion } from "framer-motion";
import { FOOTER_CONTENT, WHATSAPP_NUMBER_DISPLAY } from "@/data/siteContent";

export default function WhatsAppFloat() {
  return (
    <motion.a
      href={FOOTER_CONTENT.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat on WhatsApp (${WHATSAPP_NUMBER_DISPLAY})`}
      title={`WhatsApp: ${WHATSAPP_NUMBER_DISPLAY}`}
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="group fixed bottom-[20px] right-[20px] sm:bottom-[40px] sm:right-[40px] z-50 w-[46px] h-[46px] sm:w-[50px] sm:h-[50px] rounded-full bg-[#25d366] text-white shadow-[2px_2px_6px_rgba(0,0,0,0.28)] flex items-center justify-center"
    >
      <span className="pointer-events-none absolute right-[60px] whitespace-nowrap rounded bg-[#191514] text-white text-[12px] px-2.5 py-1 opacity-0 group-hover:opacity-100 transition-opacity shadow-md">
        {WHATSAPP_NUMBER_DISPLAY}
      </span>

      <svg
        viewBox="0 0 32 32"
        className="w-[26px] h-[26px] fill-current"
        aria-hidden="true"
      >
        <path d="M16.01 3.2c-7.07 0-12.8 5.73-12.8 12.8 0 2.26.59 4.46 1.71 6.4L3.2 28.8l6.58-1.72a12.76 12.76 0 0 0 6.23 1.62h.01c7.07 0 12.8-5.73 12.8-12.8s-5.74-12.7-12.81-12.7zm7.45 18.18c-.31.88-1.8 1.68-2.5 1.78-.64.1-1.45.14-2.34-.14-.54-.17-1.23-.4-2.12-.78-3.73-1.61-6.16-5.38-6.35-5.63-.18-.25-1.52-2.02-1.52-3.86 0-1.84.96-2.74 1.3-3.11.34-.37.75-.46 1-.46h.72c.23 0 .54-.09.85.65.31.74 1.06 2.58 1.15 2.77.09.19.15.41.03.66-.12.25-.18.41-.37.63-.18.22-.39.49-.55.66-.18.19-.37.39-.16.76.22.37.96 1.58 2.06 2.56 1.42 1.26 2.61 1.65 2.98 1.84.37.19.59.16.8-.09.22-.25.92-1.08 1.17-1.45.25-.37.49-.31.83-.19.34.12 2.15 1.01 2.52 1.2.37.19.62.28.71.43.09.16.09.9-.22 1.78z" />
      </svg>
    </motion.a>
  );
}
