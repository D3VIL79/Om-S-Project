"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import { ModalKey } from "@/data/siteContent";

interface SiteContextValue {
  carouselIndex: number;
  setCarouselIndex: (index: number) => void;
  highlightedMilestone: string | null;
  highlightMilestone: (name: string) => void;
  activeModal: ModalKey | null;
  openModal: (key: ModalKey) => void;
  closeModal: () => void;
}

const SiteContext = createContext<SiteContextValue>({
  carouselIndex: 0,
  setCarouselIndex: () => {},
  highlightedMilestone: null,
  highlightMilestone: () => {},
  activeModal: null,
  openModal: () => {},
  closeModal: () => {},
});

export function useSite() {
  return useContext(SiteContext);
}

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [highlightedMilestone, setHighlightedMilestone] = useState<string | null>(
    null
  );
  const [activeModal, setActiveModal] = useState<ModalKey | null>(null);

  const highlightMilestone = useCallback((name: string) => {
    setHighlightedMilestone(name);
    setTimeout(() => {
      setHighlightedMilestone((prev) => (prev === name ? null : prev));
    }, 2600);
  }, []);

  const openModal = useCallback((key: ModalKey) => {
    setActiveModal(key);
  }, []);

  const closeModal = useCallback(() => {
    setActiveModal(null);
  }, []);

  return (
    <SiteContext.Provider
      value={{
        carouselIndex,
        setCarouselIndex,
        highlightedMilestone,
        highlightMilestone,
        activeModal,
        openModal,
        closeModal,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}
