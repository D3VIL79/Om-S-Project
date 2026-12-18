"use client";

import { motion } from "framer-motion";
import { HERO_CONTENT } from "@/data/siteContent";

export default function HeroSection() {
  const handleKnowMore = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document
      .querySelector(HERO_CONTENT.ctaHref)
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="top"
      className="relative w-full h-screen min-h-[680px] max-h-[960px] flex items-center justify-center bg-cover bg-center bg-no-repeat overflow-hidden"
      style={{ backgroundImage: `url('${HERO_CONTENT.backgroundImage}')` }}
    >
      {/* Overlay adapts smoothly between Day and Night */}
      <div className="absolute inset-0 bg-black/50 dark:bg-[#050811]/65 transition-colors duration-300 pointer-events-none" />

      <div className="relative z-10 max-w-[1140px] mx-auto px-5 text-center text-white pt-14">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-[26px] sm:text-[34px] md:text-[42px] font-semibold leading-[1.35] tracking-[0.5px] uppercase"
        >
          {HERO_CONTENT.headingLine1}
          <br />
          {HERO_CONTENT.headingLine2}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="mt-[12px] text-[14px] sm:text-[15px] text-[#dad6d6] font-light tracking-[0.3px]"
        >
          {HERO_CONTENT.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="mt-[30px]"
        >
          <a
            href={HERO_CONTENT.ctaHref}
            onClick={handleKnowMore}
            className="btn-curve btn-curve-light"
          >
            {HERO_CONTENT.ctaLabel}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
