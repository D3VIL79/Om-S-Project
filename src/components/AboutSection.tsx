"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ABOUT_CONTENT, StatItem } from "@/data/siteContent";

function AnimatedCounter({ stat }: { stat: StatItem }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(stat.animateCount ? 0 : stat.value);

  useEffect(() => {
    if (!inView || !stat.animateCount) return;
    const duration = 1200;
    const start = performance.now();

    let rafId = 0;
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * stat.value));
      if (progress < 1) rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, stat.animateCount, stat.value]);

  return (
    <div ref={ref} className="relative pt-2 pb-3 pr-2">
      <div
        aria-hidden="true"
        className="absolute right-3 bottom-1 w-[46px] h-[54px] bg-[#f7f7f7] dark:bg-white/5 pointer-events-none transition-colors"
        style={{ clipPath: "polygon(100% 0, 0 65%, 0 100%, 100% 100%)" }}
      />
      <h3 className="relative font-teko text-[36px] sm:text-[54px] md:text-[58px] leading-[1] font-normal text-[#b19777] dark:text-[#d4b892] tracking-[0.5px] sm:tracking-[1px]">
        <span>{display}</span>
        {stat.suffix && (
          <sup className="text-[22px] sm:text-[32px] font-teko ml-0.5 -top-[12px] sm:-top-[18px]">
            +
          </sup>
        )}
      </h3>
      <h6 className="relative mt-2 text-[10px] sm:text-[12px] font-semibold tracking-[1.5px] sm:tracking-[2px] uppercase text-[#191514] dark:text-white/90">
        {stat.label}
      </h6>
    </div>
  );
}

export default function AboutSection() {
  const handleReadMore = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document
      .querySelector(ABOUT_CONTENT.ctaHref)
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="about"
      className="py-[70px] sm:py-[90px] md:py-[120px] bg-white dark:bg-[#0d121c] transition-colors overflow-x-clip"
    >
      <div className="max-w-[1170px] mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-8">
          {/* Left Experience Card */}
          <motion.div
            initial={{ opacity: 0.9, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="w-full lg:w-1/2"
          >
            <div
              className="relative w-full lg:w-[90%] h-[380px] sm:h-[480px] md:h-[500px] bg-cover bg-center shadow-sm"
              style={{ backgroundImage: `url('${ABOUT_CONTENT.image}')` }}
            >
              <div className="absolute inset-[18px] sm:inset-[40px] bg-white/55 dark:bg-[#0e1522]/75 flex flex-col justify-between p-5 sm:p-8 transition-colors">
                {/* Top Right Since 1990 */}
                <div className="text-right font-teko uppercase text-[#191514] dark:text-white leading-none">
                  <span className="block text-[16px] sm:text-[18px] tracking-[2px] font-medium">
                    {ABOUT_CONTENT.sinceLabel}
                  </span>
                  <span className="block text-[26px] sm:text-[34px] font-semibold tracking-[1px]">
                    {ABOUT_CONTENT.sinceYear}
                  </span>
                </div>

                {/* Bottom Left 35 Years Experience */}
                <div>
                  <h2 className="font-teko text-[96px] sm:text-[140px] font-extrabold leading-[0.82] years-clip-text select-none">
                    {ABOUT_CONTENT.yearsNumber}
                  </h2>
                  <h5 className="font-teko text-[20px] sm:text-[25px] font-medium tracking-[3px] sm:tracking-[4px] text-[#191514] dark:text-[#d4b892] mt-2 sm:mt-3">
                    {ABOUT_CONTENT.yearsText}
                  </h5>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Content & Stats */}
          <motion.div
            initial={{ opacity: 0.9, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="w-full lg:w-1/2 relative"
          >
            {/* Decorative border box behind top-right */}
            <div
              aria-hidden="true"
              className="hidden md:block absolute -top-8 right-0 w-[200px] h-[250px] border-[10px] border-[#fafafa] dark:border-white/5 pointer-events-none"
            />

            <div className="relative z-10">
              <div className="flex items-center mb-3">
                <span className="inline-block w-[50px] h-[1px] bg-[#b19777] mr-4" />
                <h6 className="font-teko text-[17px] tracking-[4px] uppercase text-[#b19777] font-normal">
                  {ABOUT_CONTENT.eyebrow}
                </h6>
              </div>

              <h2 className="text-[28px] sm:text-[36px] md:text-[40px] font-semibold leading-[1.25] text-[#191514] dark:text-white mb-5 uppercase max-w-[520px]">
                {ABOUT_CONTENT.heading}
              </h2>

              <p className="text-[15px] leading-[2] text-[#888888] dark:text-[#a3adbf] font-normal max-w-[540px]">
                {ABOUT_CONTENT.description}
              </p>

              <div className="mt-[30px]">
                <a
                  href={ABOUT_CONTENT.ctaHref}
                  onClick={handleReadMore}
                  className="btn-curve btn-curve-gold"
                >
                  {ABOUT_CONTENT.ctaLabel}
                </a>
              </div>

              <div className="mt-[48px] grid grid-cols-3 gap-4 sm:gap-6">
                {ABOUT_CONTENT.stats.map((stat) => (
                  <AnimatedCounter key={stat.label} stat={stat} />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
