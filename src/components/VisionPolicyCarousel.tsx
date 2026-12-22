"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { VISION_POLICY_SLIDES, CarouselSlide } from "@/data/siteContent";
import { useSite } from "./SiteContext";

function SlideCard({
  slide,
  isCenter,
  onClick,
}: {
  slide: CarouselSlide;
  isCenter: boolean;
  onClick?: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className={`relative min-h-[420px] sm:min-h-[515px] py-5 sm:py-8 bg-cover bg-center flex items-center justify-center transition-all duration-500 ${
        isCenter ? "cursor-default" : "cursor-pointer opacity-95 hover:opacity-100"
      }`}
      style={{ backgroundImage: `url('${slide.image}')` }}
    >
      <div className="w-[calc(100%-24px)] sm:w-[calc(100%-60px)] min-h-[370px] sm:min-h-[435px] bg-white/[0.84] dark:bg-[#111826]/88 backdrop-blur-[2px] px-4 sm:px-8 py-5 sm:py-6 flex flex-col justify-start shadow-sm border border-transparent dark:border-white/10 transition-colors">
        <span className="text-[13px] sm:text-[15px] font-semibold uppercase tracking-[0.5px] text-[#191514] dark:text-white/90">
          {slide.eyebrow}
        </span>
        <h2 className="text-[22px] sm:text-[31px] font-bold uppercase text-[#9a7951] dark:text-[#d4b892] leading-[1.2] mt-0.5 mb-3 sm:mb-3.5 tracking-[0.3px]">
          {slide.title}
        </h2>
        <p className="text-[12.5px] sm:text-[13.5px] leading-[1.75] text-[#191514] dark:text-[#d1d5db] font-normal">
          {slide.body}
        </p>
      </div>
    </div>
  );
}

export default function VisionPolicyCarousel() {
  const total = VISION_POLICY_SLIDES.length;
  const { carouselIndex: activeIndex, setCarouselIndex: setActiveIndex } =
    useSite();
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => {
    setActiveIndex((activeIndex + 1) % total);
  }, [activeIndex, setActiveIndex, total]);

  const prev = useCallback(() => {
    setActiveIndex((activeIndex - 1 + total) % total);
  }, [activeIndex, setActiveIndex, total]);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [paused, next]);

  const prevIndex = (activeIndex - 1 + total) % total;
  const nextIndex = (activeIndex + 1) % total;

  return (
    <section
      id="vision-policy"
      className="py-[90px] md:py-[120px] dots-bg relative overflow-hidden transition-colors"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Desktop 3-column peeking carousel matching original layout */}
      <div className="hidden lg:grid lg:grid-cols-[1fr_minmax(560px,640px)_1fr] gap-7 items-center w-full">
        <motion.div
          key={`left-${prevIndex}`}
          initial={{ opacity: 0.7, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45 }}
          className="-ml-[45%]"
        >
          <SlideCard
            slide={VISION_POLICY_SLIDES[prevIndex]}
            isCenter={false}
            onClick={prev}
          />
        </motion.div>

        <motion.div
          key={`center-${activeIndex}`}
          initial={{ opacity: 0.8, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <SlideCard slide={VISION_POLICY_SLIDES[activeIndex]} isCenter={true} />
        </motion.div>

        <motion.div
          key={`right-${nextIndex}`}
          initial={{ opacity: 0.7, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45 }}
          className="-mr-[45%]"
        >
          <SlideCard
            slide={VISION_POLICY_SLIDES[nextIndex]}
            isCenter={false}
            onClick={next}
          />
        </motion.div>
      </div>

      {/* Tablet & Mobile Single Card Carousel */}
      <div className="lg:hidden max-w-[640px] mx-auto px-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={`mobile-${activeIndex}`}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.35 }}
          >
            <SlideCard slide={VISION_POLICY_SLIDES[activeIndex]} isCenter={true} />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Subtle Controls */}
      <div className="mt-7 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous slide"
          className="w-9 h-9 rounded-full border border-[#b19777]/50 bg-white/80 dark:bg-[#161e2e] text-[#191514] dark:text-white hover:bg-[#b19777] hover:text-white transition-colors flex items-center justify-center cursor-pointer"
        >
          <ChevronLeft size={18} />
        </button>

        <div className="flex items-center gap-2">
          {VISION_POLICY_SLIDES.map((s, idx) => (
            <button
              key={s.title}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View ${s.eyebrow} ${s.title}`}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                idx === activeIndex
                  ? "w-7 bg-[#9a7951] dark:bg-[#d4b892]"
                  : "w-2 bg-[#b19777]/40 hover:bg-[#b19777]"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={next}
          aria-label="Next slide"
          className="w-9 h-9 rounded-full border border-[#b19777]/50 bg-white/80 dark:bg-[#161e2e] text-[#191514] dark:text-white hover:bg-[#b19777] hover:text-white transition-colors flex items-center justify-center cursor-pointer"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </section>
  );
}
