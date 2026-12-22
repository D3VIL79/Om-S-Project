"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import { Download, X, ChevronLeft, ChevronRight, ArrowLeft } from "lucide-react";
import Link from "next/link";
import Navbar from "./Navbar";
import Footer from "./Footer";
import WhatsAppFloat from "./WhatsAppFloat";
import InfoModal from "./InfoModal";
import { ProjectDetailData } from "@/data/projectsData";

const IndiraMaiNagar3DModel = dynamic(() => import("./IndiraMaiNagar3DModel"), {
  ssr: false,
  loading: () => (
    <div className="mt-10 h-[360px] sm:h-[460px] bg-[#131a27] border border-white/10 flex items-center justify-center text-white/70 text-[14px]">
      Loading interactive 3D township model...
    </div>
  ),
});

type FilterTab =
  | "all"
  | "pgallery"
  | "walkvideo"
  | "florplan"
  | "amenities"
  | "location";

export default function ProjectDetailTemplate({
  project,
}: {
  project: ProjectDetailData;
}) {
  const [activeFilter, setActiveFilter] = useState<FilterTab>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const lightboxItems = [
    ...project.galleryImages.map((g) => ({ src: g.src, title: g.alt })),
    ...project.floorPlans.map((f) => ({ src: f.image, title: f.title })),
    { src: project.masterLayoutImage, title: project.masterLayoutHeading },
    ...(project.mapPlanImage
      ? [{ src: project.mapPlanImage, title: project.mapPlanHeading || "MAP PLAN" }]
      : []),
  ];

  const openLightboxBySrc = (src: string) => {
    const idx = lightboxItems.findIndex((item) => item.src === src);
    setLightboxIndex(idx >= 0 ? idx : 0);
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight")
        setLightboxIndex((i) =>
          i === null ? null : (i + 1) % lightboxItems.length
        );
      if (e.key === "ArrowLeft")
        setLightboxIndex((i) =>
          i === null
            ? null
            : (i - 1 + lightboxItems.length) % lightboxItems.length
        );
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIndex, lightboxItems.length]);

  const filterButtons: { key: FilterTab; label: string }[] = [
    { key: "all", label: "Overview" },
    { key: "pgallery", label: "Project Gallery" },
    ...(project.showWalkthroughSection
      ? [{ key: "walkvideo" as FilterTab, label: "Walk Through" }]
      : []),
    { key: "florplan", label: "Floor Plans" },
    { key: "amenities", label: "Amenities" },
    { key: "location", label: "Location Map" },
  ];

  const showOverview = activeFilter === "all";
  const showWalkthrough =
    project.showWalkthroughSection &&
    (activeFilter === "all" || activeFilter === "walkvideo");
  const showGallery = activeFilter === "all" || activeFilter === "pgallery";
  const showFloorPlans = activeFilter === "all" || activeFilter === "florplan";
  const showAmenities = activeFilter === "all" || activeFilter === "amenities";
  const showLocation = activeFilter === "all" || activeFilter === "location";

  return (
    <main className="min-h-screen overflow-x-clip bg-white dark:bg-[#0b0f17] text-[#191514] dark:text-[#f3f4f6] transition-colors">
      <Navbar />

      {/* Hero Banner (.pages-header) */}
      <header
        className="relative h-[42vh] sm:h-[52vh] min-h-[300px] sm:min-h-[380px] flex items-center justify-center bg-cover bg-center md:bg-fixed overflow-hidden"
        style={{ backgroundImage: `url('${project.heroBackground}')` }}
      >
        <div className="absolute inset-0 bg-[#02050b]/55 dark:bg-[#02050b]/70" />
        <div className="relative z-10 text-center px-4 pt-16 sm:pt-14">
          <motion.img
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            src={project.heroLogo}
            alt={project.heroLogoAlt}
            className="w-[220px] sm:w-[330px] max-w-[80vw] max-h-[130px] sm:max-h-[150px] object-contain mx-auto"
          />
        </div>
      </header>

      {/* Paper Textured Project Section */}
      <section
        className="py-[29px] pb-[70px] bg-[#fafafa] dark:bg-[#0b0f17] bg-repeat transition-colors overflow-x-clip"
        style={{
          backgroundImage: "var(--paper-bg, url('/projects/goda-spandan/paper-texture.webp'))",
        }}
      >
        <style jsx>{`
          :global(html.dark) section {
            --paper-bg: none;
          }
        `}</style>

        <div className="max-w-[1170px] mx-auto px-4">
          {/* Back Breadcrumb */}
          <div className="mb-4">
            <Link
              href="/#ongoing-projects"
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#555] dark:text-[#a8b3c5] hover:text-[#b19777] transition-colors"
            >
              <ArrowLeft size={15} />
              <span>Back to Ongoing Projects</span>
            </Link>
          </div>

          {/* Filter Pill Bar (.filtering .filter.box) */}
          <div className="bg-white dark:bg-[#131a27] shadow-[0px_10px_30px_rgba(0,0,0,0.1)] p-[9px] mb-10 border border-transparent dark:border-white/10">
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap sm:items-center sm:justify-center gap-2 sm:gap-3">
              {filterButtons.map((btn) => {
                const isActive = activeFilter === btn.key;
                return (
                  <button
                    key={btn.key}
                    type="button"
                    onClick={() => setActiveFilter(btn.key)}
                    className={`w-full sm:w-auto sm:min-w-[165px] px-2.5 sm:px-3 py-2 rounded-[5px] text-[11px] sm:text-[13px] font-semibold tracking-[0.6px] sm:tracking-[1px] uppercase inline-flex items-center justify-center gap-1.5 sm:gap-2 transition-all cursor-pointer border ${
                      isActive
                        ? "bg-[#191514] text-white border-[#191514] dark:bg-[#b19777] dark:text-[#191514] dark:border-[#b19777]"
                        : "bg-white dark:bg-[#1a2233] text-[#191514] dark:text-white border-black/5 dark:border-white/10 hover:border-[#4db7ac]"
                    }`}
                  >
                    <span className="w-[6px] h-[6px] rounded-full bg-[#4db7ac] shrink-0" />
                    <span className="truncate">{btn.label}</span>
                  </button>
                );
              })}

              {/* Brochure Download Link */}
              <a
                href={project.brochureHref}
                target="_blank"
                rel="noopener noreferrer"
                className="col-span-2 sm:col-span-1 w-full sm:w-auto sm:min-w-[165px] px-3 py-2 rounded-[5px] text-[11px] sm:text-[13px] font-semibold tracking-[0.6px] sm:tracking-[1px] uppercase inline-flex items-center justify-center gap-2 bg-white dark:bg-[#1a2233] text-[#191514] dark:text-white border border-black/5 dark:border-white/10 hover:border-[#4db7ac] hover:text-[#4db7ac] transition-all"
              >
                <Download size={14} className="text-[#4db7ac]" />
                <span>{project.brochureLabel}</span>
              </a>
            </div>
          </div>

          {/* 1. OVERVIEW SECTION */}
          {showOverview && (
            <div className="mb-16">
              <h2 className="text-[28px] sm:text-[40px] font-semibold uppercase text-center text-[#191514] dark:text-white mb-6">
                OVERVIEW
              </h2>

              <div className="max-w-[960px] mx-auto">
                <div
                  onClick={() => openLightboxBySrc(project.overviewImage)}
                  className="cursor-pointer overflow-hidden shadow-sm"
                >
                  <img
                    src={project.overviewImage}
                    alt={project.overviewImageAlt}
                    className="w-full h-auto object-cover hover:scale-[1.01] transition-transform duration-500"
                  />
                </div>

                {/* Stats Bar (.numbers.author) */}
                <div className="mt-8 bg-white dark:bg-[#131a27] p-6 sm:p-8 shadow-sm border border-black/5 dark:border-white/10">
                  <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-6 items-center">
                    {project.stats.map((st) => (
                      <div key={st.label} className="text-left">
                        <h4 className="font-teko text-[44px] sm:text-[54px] leading-none font-normal text-[#191514] dark:text-[#d4b892]">
                          <span>{st.value}</span>
                          {st.hasPlus && (
                            <span className="text-[#4db7ac] font-bold ml-1 text-[34px]">
                              +
                            </span>
                          )}
                        </h4>
                        <p className="mt-1 text-[11px] sm:text-[12px] font-semibold uppercase tracking-[1.5px] text-[#555] dark:text-[#a8b3c5]">
                          {st.label}
                        </p>
                      </div>
                    ))}

                    {project.badgeImage && (
                      <div className="col-span-2 sm:col-span-4 lg:col-span-1 flex justify-center lg:justify-end">
                        <img
                          src={project.badgeImage}
                          alt={project.badgeAlt || "Project Certification"}
                          className="w-[120px] sm:w-[140px] h-auto object-contain"
                        />
                      </div>
                    )}
                  </div>
                </div>

                {/* Overview Narrative */}
                <div className="mt-10">
                  <h3 className="text-[22px] sm:text-[32px] font-semibold leading-[1.35] uppercase text-[#191514] dark:text-white pb-3">
                    {project.overviewHeading}
                  </h3>

                  <div className="space-y-6 text-[15px] sm:text-[16px] leading-[2] text-[#555555] dark:text-[#a8b3c5]">
                    {project.overviewParagraphs.map((para, idx) => (
                      <p key={idx}>{para}</p>
                    ))}
                  </div>
                </div>

                {/* Interactive 3D Township Model embedded in Indira Mai Nagar description */}
                {project.show3DModel && <IndiraMaiNagar3DModel />}

                {/* Site Address & Registration / Architect Card */}
                <div className="mt-10 bg-white dark:bg-[#131a27] p-6 sm:p-8 shadow-sm border border-black/5 dark:border-white/10 flex flex-col sm:flex-row items-start sm:items-center gap-6">
                  <a
                    href={project.siteAddressMapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0"
                  >
                    <img
                      src={project.siteAddressPinImage}
                      alt="Site Location Pin"
                      className="w-[50px] h-auto object-contain dark:invert"
                    />
                  </a>

                  <div className="flex-1">
                    <h6 className="text-[16px] sm:text-[18px] font-semibold uppercase text-[#191514] dark:text-white">
                      SITE ADDRESS
                    </h6>
                    <a
                      href={project.siteAddressMapLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block mt-1 text-[14px] sm:text-[15px] text-[#555] dark:text-[#a8b3c5] hover:text-[#b19777] transition-colors"
                    >
                      {project.siteAddressText}
                    </a>

                    {project.reraImage && (
                      <div className="mt-4">
                        <img
                          src={project.reraImage}
                          alt={project.reraAlt || "MahaRERA Registration"}
                          className="w-full max-w-[280px] sm:max-w-[300px] h-auto object-contain rounded-sm"
                        />
                      </div>
                    )}

                    {project.architectCredit && (
                      <p className="mt-3 text-[13px] font-semibold uppercase tracking-[1px] text-[#b19777]">
                        {project.architectCredit}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 2. ADVERTISING VIDEO & WALKTHROUGH SECTION (Indira Mai Nagar only; excluded on Goda Spandan) */}
          {showWalkthrough && project.walkthroughVideo && (
            <div className="mb-16 max-w-[960px] mx-auto">
              <h3 className="text-[24px] sm:text-[35px] font-semibold uppercase text-center text-[#191514] dark:text-white pb-5">
                {project.walkthroughVideo.sectionHeading}
              </h3>

              <div className="bg-white dark:bg-[#131a27] p-4 sm:p-6 shadow-[rgba(50,50,93,0.25)_0px_2px_5px_-1px,rgba(0,0,0,0.3)_0px_1px_3px_-1px] border border-black/5 dark:border-white/10">
                <div className="aspect-video w-full bg-black overflow-hidden rounded-sm">
                  <video
                    controls
                    playsInline
                    preload="metadata"
                    poster={project.walkthroughVideo.posterSrc}
                    className="w-full h-full object-contain"
                  >
                    <source
                      src={project.walkthroughVideo.videoSrc}
                      type="video/mp4"
                    />
                    Your browser does not support the HTML5 video player.
                  </video>
                </div>

                <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p className="text-[14px] text-[#555] dark:text-[#a8b3c5] leading-[1.7]">
                    {project.walkthroughVideo.caption}
                  </p>
                  <a
                    href={project.walkthroughVideo.videoSrc}
                    download
                    className="shrink-0 inline-flex items-center gap-2 px-4 py-2 bg-[#b19777] hover:bg-[#9a7951] text-white text-[12px] font-semibold uppercase tracking-[1px] rounded-sm transition-colors"
                  >
                    <Download size={14} />
                    <span>Download Video</span>
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* 3. PROJECT GALLERY */}
          {showGallery && (
            <div className="mb-16">
              <h3 className="text-[24px] sm:text-[35px] font-semibold uppercase text-center text-[#191514] dark:text-white pb-5">
                PROJECT GALLERY
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-5">
                {project.galleryImages.map((img, idx) => {
                  const colSpan =
                    img.span === "col-7"
                      ? "sm:col-span-7 sm:h-[320px] md:h-[400px]"
                      : img.span === "col-5"
                      ? "sm:col-span-5 sm:h-[320px] md:h-[400px]"
                      : img.span === "col-6"
                      ? "sm:col-span-6 sm:h-[260px] md:h-[340px]"
                      : "sm:col-span-12";
                  return (
                    <div
                      key={`${img.src}-${idx}`}
                      onClick={() => openLightboxBySrc(img.src)}
                      className={`${colSpan} group relative overflow-hidden bg-white dark:bg-[#131a27] shadow-sm cursor-pointer`}
                    >
                      <img
                        src={img.src}
                        alt={img.alt}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 4. FLOOR PLANS / LAYOUT PLANS */}
          {showFloorPlans && (
            <div className="mb-16">
              <h3 className="text-[24px] sm:text-[35px] font-semibold uppercase text-center text-[#191514] dark:text-white pb-5">
                {project.floorPlansHeading}
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {project.floorPlans.map((plan) => (
                  <div
                    key={plan.title}
                    onClick={() => openLightboxBySrc(plan.image)}
                    className="group bg-white dark:bg-[#131a27] shadow-sm border border-black/5 dark:border-white/10 overflow-hidden cursor-pointer"
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-[#f5f5f5] dark:bg-[#0f1623]">
                      <img
                        src={plan.image}
                        alt={plan.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      />
                    </div>
                    <h5 className="bg-white dark:bg-[#131a27] px-2 py-3 text-[16px] sm:text-[18px] font-semibold text-center text-[#191514] dark:text-white">
                      {plan.title}
                    </h5>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 5. AMENITIES */}
          {showAmenities && (
            <div className="mb-16">
              <h3 className="text-[24px] sm:text-[35px] font-semibold uppercase text-center text-[#191514] dark:text-white pb-5">
                AMENITIES
              </h3>

              <div className="space-y-8">
                {project.amenities.map((group) => (
                  <div
                    key={group.title}
                    className="bg-white dark:bg-[#131a27] p-5 sm:p-7 shadow-[rgba(50,50,93,0.25)_0px_2px_5px_-1px,rgba(0,0,0,0.3)_0px_1px_3px_-1px] border border-black/5 dark:border-white/10"
                  >
                    <h5 className="text-[18px] sm:text-[22px] font-semibold uppercase text-[#191514] dark:text-[#d4b892] pb-4">
                      {group.title}
                    </h5>
                    <ul className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-2.5">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-[14px] text-[#333] dark:text-[#d1d5db]"
                        >
                          <span className="mt-[7px] w-[6px] h-[6px] rounded-full bg-[#4db7ac] shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 6. MASTER LAYOUT PLAN & LOCATION MAP + MAP PLAN */}
          {showLocation && (
            <div className="space-y-8">
              <div className="bg-white dark:bg-[#131a27] border border-black/20 dark:border-white/15 rounded-[5px] p-5 sm:p-7">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h5 className="text-[18px] sm:text-[22px] font-semibold uppercase text-center text-[#191514] dark:text-white mb-4">
                      {project.masterLayoutHeading}
                    </h5>
                    <div
                      onClick={() => openLightboxBySrc(project.masterLayoutImage)}
                      className="cursor-pointer overflow-hidden border border-black/10 dark:border-white/10"
                    >
                      <img
                        src={project.masterLayoutImage}
                        alt={project.masterLayoutHeading}
                        className="w-full h-[230px] sm:h-[330px] object-cover hover:scale-[1.02] transition-transform duration-500"
                      />
                    </div>
                  </div>

                  <div>
                    <h5 className="text-[18px] sm:text-[22px] font-semibold uppercase text-center text-[#191514] dark:text-white mb-4">
                      LOCATION MAP
                    </h5>
                    <div className="overflow-hidden border border-black/10 dark:border-white/10 rounded-sm">
                      <iframe
                        src={project.locationMapEmbedUrl}
                        title={`${project.slug} location map`}
                        loading="lazy"
                        className="w-full h-[230px] sm:h-[330px] border-0"
                        allowFullScreen
                        referrerPolicy="no-referrer-when-downgrade"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {project.mapPlanImage && (
                <div className="bg-white dark:bg-[#131a27] border border-black/20 dark:border-white/15 rounded-[5px] p-5 sm:p-7">
                  <h5 className="text-[18px] sm:text-[22px] font-semibold uppercase text-center text-[#191514] dark:text-white mb-4">
                    {project.mapPlanHeading || "MAP PLAN"}
                  </h5>
                  <div
                    onClick={() => openLightboxBySrc(project.mapPlanImage!)}
                    className="cursor-pointer overflow-hidden"
                  >
                    <img
                      src={project.mapPlanImage}
                      alt={project.mapPlanHeading || "Map Plan"}
                      className="w-full max-w-[920px] mx-auto h-auto object-contain"
                    />
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      <Footer />
      <WhatsAppFloat />
      <InfoModal />

      {/* Fullscreen Image Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && lightboxItems[lightboxIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-[90] bg-black/90 flex items-center justify-center p-4"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
            >
              <X size={20} />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex(
                  (lightboxIndex - 1 + lightboxItems.length) %
                    lightboxItems.length
                );
              }}
              aria-label="Previous image"
              className="absolute left-4 sm:left-8 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
            >
              <ChevronLeft size={22} />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="max-w-[90vw] max-h-[85vh] flex flex-col items-center"
            >
              <img
                src={lightboxItems[lightboxIndex].src}
                alt={lightboxItems[lightboxIndex].title}
                className="max-w-full max-h-[78vh] object-contain"
              />
              <p className="mt-3 text-white/90 text-[14px] text-center">
                {lightboxItems[lightboxIndex].title} ({lightboxIndex + 1} /{" "}
                {lightboxItems.length})
              </p>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((lightboxIndex + 1) % lightboxItems.length);
              }}
              aria-label="Next image"
              className="absolute right-4 sm:right-8 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
            >
              <ChevronRight size={22} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
