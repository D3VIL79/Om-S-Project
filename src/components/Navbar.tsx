"use client";

import React, { useState, useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sun, Moon, ChevronDown } from "lucide-react";
import { NAV_ITEMS, DropdownSubItem, NavItem } from "@/data/siteContent";
import { useTheme } from "./ThemeProvider";
import { useSite } from "./SiteContext";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const router = useRouter();

  const { theme, toggleTheme } = useTheme();
  const { setCarouselIndex, highlightMilestone, openModal } = useSite();

  useEffect(() => {
    const onScroll = () => {
      const y =
        window.scrollY ||
        document.documentElement.scrollTop ||
        document.body.scrollTop ||
        0;
      setScrolled(y > 20);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true, capture: true });
    return () =>
      window.removeEventListener("scroll", onScroll, { capture: true });
  }, []);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const scrollToSection = (selector: string) => {
    if (selector === "#contact-footer") {
      document
        .querySelector(selector)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    if (pathname !== "/") {
      router.push(selector === "#top" ? "/" : `/${selector}`);
      return;
    }
    if (selector === "#top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleSubItemClick = (sub: DropdownSubItem) => {
    setOpenDropdown(null);
    setMobileOpen(false);
    const { action } = sub;
    if (action.type === "route") {
      router.push(action.href);
    } else if (action.type === "scroll") {
      scrollToSection(action.target);
    } else if (action.type === "slide") {
      setCarouselIndex(action.slideIndex);
      scrollToSection(action.target);
    } else if (action.type === "milestone") {
      highlightMilestone(action.milestoneName);
      scrollToSection("#milestones");
    } else if (action.type === "modal") {
      openModal(action.modalKey);
    }
  };

  const handleTopItemClick = (
    e: React.MouseEvent,
    item: NavItem,
    isMobile = false
  ) => {
    if (item.dropdownItems) {
      e.preventDefault();
      if (isMobile) {
        setMobileExpanded((prev) => (prev === item.label ? null : item.label));
      } else {
        setOpenDropdown((prev) => (prev === item.label ? null : item.label));
      }
      return;
    }
    if (item.modalKey) {
      e.preventDefault();
      setOpenDropdown(null);
      setMobileOpen(false);
      openModal(item.modalKey);
      return;
    }
    if (item.href) {
      e.preventDefault();
      setOpenDropdown(null);
      setMobileOpen(false);
      scrollToSection(item.href);
    }
  };

  const isLightHeader = scrolled && theme === "day" && !mobileOpen;

  return (
    <header
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        mobileOpen
          ? "bg-[#1b2232] text-white border-b border-white/10 py-2"
          : scrolled
          ? theme === "night"
            ? "bg-[#101624]/95 backdrop-blur-md text-white shadow-[0px_10px_30px_rgba(0,0,0,0.45)] border-b border-white/10 py-2"
            : "bg-white text-[#191514] shadow-[0px_10px_30px_rgba(37,37,49,0.1)] py-2"
          : "bg-transparent text-white border-b border-white/15 py-2.5"
      }`}
    >
      <div className="max-w-[1170px] mx-auto px-4 flex items-center justify-between min-h-[64px] sm:min-h-[70px]">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection("#top");
          }}
          className="flex items-center shrink-0"
        >
          <img
            src="/images/logo-patil-group.png"
            alt="Patil Group Since 1982"
            className={`h-[48px] sm:h-[56px] xl:h-[62px] w-auto object-contain transition-all duration-300 ${
              isLightHeader ? "brightness-0" : ""
            }`}
          />
        </a>

        {/* Desktop Nav + Theme Switcher */}
        <div className="hidden lg:flex items-center gap-3 xl:gap-5">
          <nav className="flex items-center gap-3.5 xl:gap-6">
            {NAV_ITEMS.map((item) => {
              const isOpen = openDropdown === item.label;
              const isWideGrid =
                item.dropdownItems && item.dropdownItems.length > 6;

              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => {
                    if (item.dropdownItems) setOpenDropdown(item.label);
                  }}
                  onMouseLeave={() => {
                    if (item.dropdownItems) setOpenDropdown(null);
                  }}
                >
                  <button
                    type="button"
                    onClick={(e) => handleTopItemClick(e, item)}
                    aria-expanded={item.dropdownItems ? isOpen : undefined}
                    className={`group inline-flex items-center gap-1 py-2 text-[12px] xl:text-[13px] font-medium tracking-[0.4px] xl:tracking-[0.7px] transition-colors duration-200 hover:text-[#b19777] whitespace-nowrap cursor-pointer ${
                      isLightHeader ? "text-[#191514]" : "text-white"
                    } ${isOpen ? "text-[#b19777]" : ""}`}
                  >
                    <span>{item.label}</span>
                    {item.dropdownItems && (
                      <span
                        aria-hidden="true"
                        className={`inline-block w-0 h-0 ml-0.5 border-l-[3.5px] border-l-transparent border-r-[3.5px] border-r-transparent border-t-[4px] border-t-current opacity-85 transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    )}
                  </button>

                  {/* Dropdown Panel */}
                  <AnimatePresence>
                    {item.dropdownItems && isOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.18 }}
                        className={`absolute left-0 top-full pt-1.5 z-50 ${
                          isWideGrid ? "w-[380px]" : "w-[260px]"
                        }`}
                      >
                        <div
                          className={`rounded-sm shadow-xl border p-2 ${
                            theme === "night"
                              ? "bg-[#131a27] border-white/10 text-[#e5e7eb]"
                              : "bg-white border-black/10 text-[#191514]"
                          } ${
                            isWideGrid
                              ? "grid grid-cols-2 gap-1"
                              : "flex flex-col gap-0.5"
                          }`}
                        >
                          {item.dropdownItems.map((sub) => (
                            <button
                              key={sub.label}
                              type="button"
                              onClick={() => handleSubItemClick(sub)}
                              className={`text-left px-3 py-2 rounded-sm transition-colors cursor-pointer ${
                                theme === "night"
                                  ? "hover:bg-white/5"
                                  : "hover:bg-[#f8f4f3]"
                              } ${
                                sub.action.type === "scroll" && isWideGrid
                                  ? "col-span-2 border-b border-black/10 dark:border-white/10 mb-1"
                                  : ""
                              }`}
                            >
                              <div className="text-[13px] font-medium hover:text-[#b19777] transition-colors">
                                {sub.label}
                              </div>
                              {sub.description && (
                                <div
                                  className={`text-[11px] mt-0.5 ${
                                    theme === "night"
                                      ? "text-[#9ca3af]"
                                      : "text-[#777]"
                                  }`}
                                >
                                  {sub.description}
                                </div>
                              )}
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          {/* Day / Night Water-Wave Theme Toggle */}
          <button
            type="button"
            onClick={(e) => toggleTheme(e)}
            aria-label={
              theme === "day"
                ? "Switch to Night theme"
                : "Switch to Day theme"
            }
            title={
              theme === "day"
                ? "Switch to Night theme"
                : "Switch to Day theme"
            }
            className={`relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[12px] font-medium tracking-[0.5px] transition-all duration-300 cursor-pointer shrink-0 ${
              isLightHeader
                ? "border-[#191514]/20 bg-[#f8f4f3] text-[#191514] hover:border-[#b19777]"
                : "border-white/25 bg-white/10 text-white hover:bg-white/20"
            }`}
          >
            {theme === "day" ? (
              <>
                <Moon size={14} className="text-[#b19777]" />
                <span>Night</span>
              </>
            ) : (
              <>
                <Sun size={14} className="text-[#fde68a]" />
                <span>Day</span>
              </>
            )}
          </button>
        </div>

        {/* Mobile Controls (Theme + Hamburger) */}
        <div className="lg:hidden flex items-center gap-2">
          <button
            type="button"
            onClick={(e) => toggleTheme(e)}
            aria-label={
              theme === "day"
                ? "Switch to Night theme"
                : "Switch to Day theme"
            }
            className={`p-2 rounded-full border transition-colors ${
              isLightHeader
                ? "border-[#191514]/20 text-[#191514]"
                : "border-white/25 text-white"
            }`}
          >
            {theme === "day" ? (
              <Moon size={18} className="text-[#b19777]" />
            ) : (
              <Sun size={18} className="text-[#fde68a]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className={`p-2 rounded transition-colors ${
              isLightHeader ? "text-[#191514]" : "text-white"
            }`}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer with Working Accordions */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden bg-[#1b2232] text-white border-t border-white/10 overflow-hidden max-h-[80vh] overflow-y-auto"
          >
            <div className="max-w-[1170px] mx-auto px-6 py-4 flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isExpanded = mobileExpanded === item.label;
                return (
                  <div
                    key={item.label}
                    className="border-b border-white/10 last:border-b-0"
                  >
                    <button
                      type="button"
                      onClick={(e) => handleTopItemClick(e, item, true)}
                      className="w-full py-2.5 text-[14px] font-medium tracking-[1px] hover:text-[#b19777] transition-colors flex items-center justify-between text-left"
                    >
                      <span>{item.label}</span>
                      {item.dropdownItems && (
                        <ChevronDown
                          size={16}
                          className={`text-[#b19777] transition-transform duration-200 ${
                            isExpanded ? "rotate-180" : ""
                          }`}
                        />
                      )}
                    </button>

                    {item.dropdownItems && isExpanded && (
                      <div className="pl-3 pb-2.5 flex flex-col gap-1.5">
                        {item.dropdownItems.map((sub) => (
                          <button
                            key={sub.label}
                            type="button"
                            onClick={() => handleSubItemClick(sub)}
                            className="text-left py-1.5 text-[13px] text-white/80 hover:text-[#b19777] transition-colors"
                          >
                            {sub.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
