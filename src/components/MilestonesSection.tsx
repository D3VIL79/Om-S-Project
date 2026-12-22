"use client";

import { motion } from "framer-motion";
import { MILESTONES_CONTENT, MilestoneItem } from "@/data/siteContent";
import { useSite } from "./SiteContext";

function MilestoneLogo({
  item,
  hasRightBorder,
  highlighted,
}: {
  item: MilestoneItem;
  hasRightBorder: boolean;
  highlighted: boolean;
}) {
  return (
    <motion.div
      whileHover={{ scale: 1.04 }}
      transition={{ duration: 0.25 }}
      className={`flex items-center justify-center py-4 sm:py-2 px-6 rounded-sm transition-all duration-500 ${
        hasRightBorder ? "sm:border-r sm:border-white/75" : ""
      } ${
        highlighted
          ? "ring-2 ring-[#b19777] bg-white/10 shadow-[0_0_24px_rgba(177,151,119,0.5)] scale-105"
          : ""
      }`}
    >
      <img
        src={item.image}
        alt={item.alt}
        className="max-h-[72px] w-auto object-contain opacity-95 hover:opacity-100 transition-opacity"
      />
    </motion.div>
  );
}

export default function MilestonesSection() {
  const { highlightedMilestone } = useSite();

  return (
    <section
      id="milestones"
      className="py-[87px] milestone-bg text-white relative"
    >
      <div className="max-w-[1170px] mx-auto px-4">
        <motion.div
          initial={{ opacity: 0.9, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-[820px] mx-auto mb-12"
        >
          <h3 className="text-[28px] sm:text-[35px] font-semibold uppercase tracking-[0.5px] text-white">
            {MILESTONES_CONTENT.heading}
          </h3>
          <p className="mt-3 text-[14px] sm:text-[15px] leading-[1.8] text-white/90 font-normal">
            {MILESTONES_CONTENT.subtitle}
          </p>
        </motion.div>

        {/* 3x3 Grid + Centered 2-item bottom row matching reference layout */}
        <div className="max-w-[960px] mx-auto space-y-5 sm:space-y-8">
          {MILESTONES_CONTENT.rows.map((row, rIdx) => (
            <div
              key={rIdx}
              className="grid grid-cols-1 sm:grid-cols-3 items-center gap-y-4 border-b border-white/10 sm:border-b-0 pb-4 sm:pb-0 last:border-b-0"
            >
              {row.map((item, cIdx) => (
                <MilestoneLogo
                  key={item.name}
                  item={item}
                  hasRightBorder={cIdx < row.length - 1}
                  highlighted={highlightedMilestone === item.name}
                />
              ))}
            </div>
          ))}

          <div className="grid grid-cols-2 items-center max-w-[640px] mx-auto gap-y-4 pt-1">
            {MILESTONES_CONTENT.bottomRow.map((item, cIdx) => (
              <MilestoneLogo
                key={item.name}
                item={item}
                hasRightBorder={cIdx < MILESTONES_CONTENT.bottomRow.length - 1}
                highlighted={highlightedMilestone === item.name}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
