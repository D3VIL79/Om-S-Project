"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";
import { AnimatePresence, motion } from "framer-motion";

export type ThemeMode = "day" | "night";

interface WaveEffectState {
  id: number;
  target: ThemeMode;
  x: number;
  y: number;
}

interface ThemeContextValue {
  theme: ThemeMode;
  toggleTheme: (e?: React.MouseEvent<HTMLElement>) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "day",
  toggleTheme: () => {},
});

export function useTheme() {
  return useContext(ThemeContext);
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>("night");
  const [wave, setWave] = useState<WaveEffectState | null>(null);

  const applyThemeClass = useCallback((next: ThemeMode) => {
    const root = document.documentElement;
    if (next === "night") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    try {
      localStorage.setItem("patil-theme-v2", next);
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("patil-theme-v2") as ThemeMode | null;
      if (saved === "day") {
        setTheme("day");
        applyThemeClass("day");
      } else {
        setTheme("night");
        applyThemeClass("night");
      }
    } catch {
      setTheme("night");
      applyThemeClass("night");
    }
  }, [applyThemeClass]);

  const toggleTheme = useCallback(
    (e?: React.MouseEvent<HTMLElement>) => {
      const next: ThemeMode = theme === "day" ? "night" : "day";
      const rect = e?.currentTarget?.getBoundingClientRect();
      const x = rect ? rect.left + rect.width / 2 : window.innerWidth - 60;
      const y = rect ? rect.top + rect.height / 2 : 40;

      const waveId = Date.now();
      setWave({ id: waveId, target: next, x, y });

      const doc = document as Document & {
        startViewTransition?: (cb: () => void) => { finished: Promise<void> };
      };

      if (typeof doc.startViewTransition === "function") {
        doc.startViewTransition(() => {
          setTheme(next);
          applyThemeClass(next);
        });
      } else {
        setTimeout(() => {
          setTheme(next);
          applyThemeClass(next);
        }, 380);
      }

      setTimeout(() => {
        setWave((prev) => (prev?.id === waveId ? null : prev));
      }, 1050);
    },
    [theme, applyThemeClass]
  );

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}

      {/* Synchronized Water Wave Crest + Droplet Ripples Overlay */}
      <AnimatePresence>
        {wave && (
          <div
            key={wave.id}
            aria-hidden="true"
            className="fixed inset-0 z-[100] pointer-events-none overflow-hidden"
          >
            {/* Concentric water ripples radiating from the Day/Night button */}
            {[0, 0.12, 0.24].map((delay, idx) => (
              <motion.span
                key={idx}
                initial={{
                  width: 16,
                  height: 16,
                  opacity: 0.75,
                  scale: 1,
                }}
                animate={{
                  opacity: 0,
                  scale: 28 + idx * 8,
                }}
                transition={{
                  duration: 0.85,
                  delay,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  left: wave.x - 8,
                  top: wave.y - 8,
                  borderColor:
                    wave.target === "night"
                      ? "rgba(56, 189, 248, 0.65)"
                      : "rgba(212, 175, 115, 0.75)",
                }}
                className="fixed rounded-full border-2"
              />
            ))}

            {/* Animated 2-layer Sinusoidal Liquid Wave Crest sweeping up across viewport */}
            <motion.div
              initial={{ y: "106vh" }}
              animate={{ y: "-32vh" }}
              transition={{
                duration: 0.95,
                ease: [0.37, 0, 0.63, 1],
              }}
              className="fixed left-0 right-0 h-[34vh] w-full"
            >
              <svg
                viewBox="0 0 1440 320"
                preserveAspectRatio="none"
                className="w-full h-full"
              >
                <defs>
                  <linearGradient
                    id={`waveGrad1-${wave.id}`}
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                  >
                    <stop
                      offset="0%"
                      stopColor={
                        wave.target === "night" ? "#38bdf8" : "#f59e0b"
                      }
                      stopOpacity="0.45"
                    />
                    <stop
                      offset="55%"
                      stopColor={
                        wave.target === "night" ? "#1e3a8a" : "#b19777"
                      }
                      stopOpacity="0.22"
                    />
                    <stop offset="100%" stopColor="transparent" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient
                    id={`waveGrad2-${wave.id}`}
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop
                      offset="0%"
                      stopColor={
                        wave.target === "night" ? "#7dd3fc" : "#fde68a"
                      }
                      stopOpacity="0.7"
                    />
                    <stop
                      offset="50%"
                      stopColor={
                        wave.target === "night" ? "#38bdf8" : "#d4b892"
                      }
                      stopOpacity="0.85"
                    />
                    <stop
                      offset="100%"
                      stopColor={
                        wave.target === "night" ? "#818cf8" : "#38bdf8"
                      }
                      stopOpacity="0.65"
                    />
                  </linearGradient>
                </defs>

                {/* Back crest */}
                <path
                  fill={`url(#waveGrad1-${wave.id})`}
                  d="M0,128 C180,42 360,210 540,128 C720,46 900,210 1080,128 C1260,46 1350,150 1440,112 L1440,320 L0,320 Z"
                />
                {/* Shimmering wave foam ribbon */}
                <path
                  fill="none"
                  stroke={`url(#waveGrad2-${wave.id})`}
                  strokeWidth="6"
                  d="M0,132 C180,46 360,214 540,132 C720,50 900,214 1080,132 C1260,50 1350,154 1440,116"
                />
              </svg>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </ThemeContext.Provider>
  );
}
