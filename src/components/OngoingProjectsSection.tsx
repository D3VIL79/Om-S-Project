"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ONGOING_PROJECTS_SECTION } from "@/data/projectsData";

export default function OngoingProjectsSection() {
  return (
    <section
      id="ongoing-projects"
      className="py-[80px] md:py-[120px] bg-[#252531] dark:bg-[#090d14] text-white transition-colors"
    >
      <div className="max-w-[1170px] mx-auto px-4">
        {/* Section Header matching .section-head.text-center */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-[600px] mx-auto mb-[56px]"
        >
          <h4 className="text-[26px] sm:text-[40px] font-medium tracking-[2px] uppercase text-white">
            {ONGOING_PROJECTS_SECTION.heading}
          </h4>
          <p className="mt-2 text-[15px] leading-[2] text-[#888888] font-normal">
            {ONGOING_PROJECTS_SECTION.subtitle}
          </p>
        </motion.div>

        {/* 2-Column Projects Grid: Goda Spandan & Indira Mai Nagar (no Prangan) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-8">
          {ONGOING_PROJECTS_SECTION.projects.map((project, idx) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0.9, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="group flex flex-col"
            >
              <Link href={project.href} className="flex-1 flex flex-col">
                <div className="w-full h-[250px] sm:h-[380px] md:h-[420px] lg:h-[480px] overflow-hidden bg-[#1b1b24]">
                  <img
                    src={project.coverImage}
                    alt={project.name}
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="mt-6 sm:mt-[30px] text-center px-2">
                  <div className="flex justify-center">
                    <img
                      src={project.logoImage}
                      alt={`${project.name} Logo`}
                      className="h-[68px] sm:h-[84px] w-[240px] sm:w-[300px] max-w-full object-contain mx-auto transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>

                  <h5 className="mt-4 text-[14px] sm:text-[16px] font-semibold leading-[1.6] tracking-[0.4px] uppercase text-white group-hover:text-[#b19777] transition-colors">
                    {project.taglineLine1}
                    <br />
                    {project.taglineLine2}
                  </h5>

                  <p className="mt-[15px] pb-[10px] text-[15px] leading-[1.8] text-[#888888] font-normal">
                    <strong className="font-semibold text-[#a5a5a5]">
                      LOCATION :{" "}
                    </strong>
                    {project.location}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
