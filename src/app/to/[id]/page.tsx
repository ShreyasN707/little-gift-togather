"use client";

import { useEffect, useState, use, useSyncExternalStore } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Heart, PenLine } from "lucide-react";
import { themes, letterStyles } from "@/lib/themes";
import { EnvelopeCard } from "@/components/EnvelopeCard";
import { MemoryPuzzle } from "@/components/puzzles/MemoryPuzzle";
import { UnscramblePuzzle } from "@/components/puzzles/UnscramblePuzzle";
import { FindRosePuzzle } from "@/components/puzzles/FindRosePuzzle";
import { RetroRadioLetter } from "@/components/RetroRadioLetter";
import { AudioToggle } from "@/components/AudioToggle";
import { sounds } from "@/lib/audio";

interface LetterState {
  name: string;
  theme: string;
  envelopeStyle?: string;
  letterStyle?: string;
  waxSeal?: string;
  selectedBadges?: string[];
  puzzle: string;
  puzzleQuestion?: string;
  puzzleAnswer?: string;
  letterText?: string;
  fontChoice?: string;
  message?: string;
  image?: string | null;
  occasion?: string;
}

const DEFAULT_DEMO: LetterState = {
  name: "Eleanor",
  theme: "linen-natural",
  envelopeStyle: "botanical-herbarium",
  letterStyle: "love-poem-folio",
  waxSeal: "forest-botanical",
  selectedBadges: ["eternal-rose", "keeper-of-heart", "secret-keeper"],
  puzzle: "memory",
  puzzleQuestion: "The wild blossom preserved in our memories:",
  puzzleAnswer: "ROSE",
  letterText:
    "Among all the rare blooms gathered in the gardens of memory, your friendship is the one that never withers.\n\nPress play on the receiver above, let the warm melody fill the room, and know that your presence brings constant comfort and wonder to my thoughts. Thank you for making every ordinary day feel worth remembering.",
  fontChoice: "editorial",
  message: "With timeless tenderness and fond remembrance, always.",
  image: "/vintage_keepsake.jpg",
  occasion: "Botanical Herbarium Keepsake (1912)",
};

function getThemeMeta(envelopeStyle?: string, letterStyleId?: string) {
  const isAurora = envelopeStyle === "twilight-aurora" || letterStyleId === "twilight-aurora";
  const isVictorian = envelopeStyle === "victorian-gilded" || letterStyleId === "royal-decree";
  const isCelestial = envelopeStyle === "celestial-noir" || letterStyleId === "celestial-parchment";
  const isBotanical = envelopeStyle === "botanical-herbarium" || letterStyleId === "love-poem-folio";
  const isTwine = envelopeStyle === "parchment-twine" || letterStyleId === "aged-parchment";
  const isArtDeco = envelopeStyle === "art-deco-noir" || letterStyleId === "art-deco-gold";
  const isVinyl = envelopeStyle === "retro-vinyl-gold" || letterStyleId === "vintage-liner-notes";
  const isCyber = envelopeStyle === "cyber-holo-foil" || letterStyleId === "cyber-datapad";

  if (isBotanical) {
    return {
      icon: "⚘",
      defaultOccasion: "Botanical Conservatory Keepsake • 1912",
      subtitle: "A sealed botanical envelope with pressed wild rose and conservatory wireless note.",
      footer: "KEEPSAKE • BOTANICAL HERBARIUM ARCHIVE",
    };
  }
  if (isTwine) {
    return {
      icon: "⚜",
      defaultOccasion: "Rustic Archival Keepsake • 1884",
      subtitle: "A twine-bound parchment envelope carrying an archival telegraph receiver and penned letter.",
      footer: "KEEPSAKE • OVERLAND ARCHIVAL DISPATCH",
    };
  }
  if (isVictorian) {
    return {
      icon: "👑",
      defaultOccasion: "Royal Victorian Dispatch • 1890",
      subtitle: "A sealed gilded vellum envelope bearing an imperial royal receiver and penned letter.",
      footer: "KEEPSAKE • ROYAL CHANCELLERY ARCHIVE",
    };
  }
  if (isCelestial) {
    return {
      icon: "✧",
      defaultOccasion: "Midnight Constellation Folio • Astronomical",
      subtitle: "A midnight starlight envelope carrying a celestial receiver and stardust note.",
      footer: "KEEPSAKE • OBSERVATORY DISPATCH",
    };
  }
  if (isArtDeco) {
    return {
      icon: "🪶",
      defaultOccasion: "1925 Art Deco Speakeasy • Jazz Age",
      subtitle: "A glossy obsidian envelope with 24K gold foil chevrons carrying a speakeasy wireless letter.",
      footer: "KEEPSAKE • NEW YORK SALON 1925",
    };
  }
  if (isVinyl) {
    return {
      icon: "♫",
      defaultOccasion: "1974 Golden Vinyl Hi-Fi • Analog Studio",
      subtitle: "A warm vinyl record album sleeve carrying a solid-state walnut hi-fi receiver and liner note.",
      footer: "KEEPSAKE • ANALOG MASTER 1974",
    };
  }
  if (isAurora) {
    return {
      icon: "✦",
      defaultOccasion: "Twilight Aurora Folio • Ethereal",
      subtitle: "A velvet envelope illuminated by auroral tones, carrying a wireless letter.",
      footer: "KEEPSAKE • TWILIGHT ATELIER",
    };
  }
  if (isCyber) {
    return {
      icon: "⏣",
      defaultOccasion: "Quantum Folio • 2084",
      subtitle: "An iridescent foil envelope carrying an orbital transceiver and note.",
      footer: "KEEPSAKE • ORBITAL RELAY",
    };
  }
  return {
    icon: "✉",
    defaultOccasion: "Transatlantic Airmail Dispatch • 1924",
    subtitle: "A sealed airmail envelope carrying a transatlantic wireless receiver and penned note.",
    footer: "KEEPSAKE • TRANSATLANTIC AIRMAIL",
  };
}

export default function ViewPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const id = resolvedParams?.id;

  const [state, setState] = useState<LetterState | null>(null);
  const [scene, setScene] = useState<"intro" | "envelope" | "puzzle" | "reveal">("intro");
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [gamePopped, setGamePopped] = useState(false);
  const [popcornParticles, setPopcornParticles] = useState<
    { id: number; x: number; y: number; scale: number; rot: number; symbol: string; color: string }[]
  >([]);
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const [emberSparks, setEmberSparks] = useState<{ id: number; x: number; y: number; dx: number }[]>([]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    let cancelled = false;
    const loadLetter = async () => {
      if (window.location.hash.startsWith("#data=")) {
        try {
          const raw = window.location.hash.replace("#data=", "");
          const decoded = JSON.parse(decodeURIComponent(atob(raw)));
          if (!cancelled) setState(decoded);
          return;
        } catch (e) {
          console.error("Failed to parse hash state", e);
        }
      }

      if (id === "preview") {
        const stored = localStorage.getItem("little_gift_preview");
        if (stored) {
          try {
            const parsed = JSON.parse(stored);
            if (!cancelled) setState(parsed);
            return;
          } catch {}
        }
      }

      if (id && id !== "demo") {
        try {
          const res = await fetch(`/api/letters/${encodeURIComponent(id)}`);
          if (res.ok) {
            const data = await res.json();
            if (!cancelled) setState(data);
            return;
          }
        } catch {}

        try {
          const res = await fetch(`https://bytebin.lucko.me/${id}`);
          if (!res.ok) throw new Error("Not found");
          const data = await res.json();
          if (!cancelled) setState(data);
        } catch (e) {
          console.warn("Could not load letter, loading sample:", e);
          if (!cancelled) setState(DEFAULT_DEMO);
        }
      } else {
        if (!cancelled) setState(DEFAULT_DEMO);
      }
    };

    void loadLetter();
    return () => {
      cancelled = true;
    };
  }, [id]);

  const currentTheme = themes.find((t) => t.id === state?.theme) || themes[0];
  const currentLetterStyle =
    letterStyles.find((ls) => ls.id === state?.letterStyle) || letterStyles[0];
  const themeMeta = getThemeMeta(state?.envelopeStyle, state?.letterStyle);

  const handleEnvelopeOpen = () => {
    if (envelopeOpen) return;
    setEnvelopeOpen(true);

    setTimeout(() => {
      sounds.playPopcornPop();
      setGamePopped(true);

      const particles = Array.from({ length: 18 }).map((_, i) => {
        const angle = (Math.PI / 18) * (i + 1) + (Math.random() * 0.12 - 0.06);
        const distance = 85 + Math.random() * 140;
        const x = Math.cos(angle) * (i % 2 === 0 ? distance : -distance) * 1.3;
        const y = -Math.sin(angle) * distance - 75;
        const symbols = ["✦", "⚘", "•", "⚜", "✧"];
        const colors = ["#B84A39", "#3F624D", "#A67C46", "#1C1917"];
        return {
          id: Date.now() + i,
          x,
          y,
          scale: 0.85 + Math.random() * 1.1,
          rot: Math.random() * 360 - 180,
          symbol: symbols[i % symbols.length],
          color: colors[i % colors.length],
        };
      });
      setPopcornParticles(particles);

      setTimeout(() => {
        setPopcornParticles([]);
      }, 1500);
    }, 420);
  };

  const handlePuzzleComplete = () => {
    setScene("reveal");
  };

  const handleSendWarmth = () => {
    sounds.playChime();
    const sparks = Array.from({ length: 8 }).map((_, i) => ({
      id: Date.now() + i,
      x: 35 + Math.random() * 30,
      y: 65 + Math.random() * 10,
      dx: Math.random() * 8 - 4,
    }));
    setEmberSparks((prev) => [...prev, ...sparks]);
    setTimeout(() => {
      setEmberSparks((prev) => prev.filter((s) => !sparks.some((ns) => ns.id === s.id)));
    }, 2200);
  };

  if (!state) {
    return (
      <div className="min-h-screen atelier-studio-bg flex flex-col items-center justify-center p-4">
        <p className="font-display-modern font-medium text-[#57534E] text-xl tracking-wide animate-pulse">
          Unsealing your letter...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full relative overflow-x-hidden flex flex-col items-center justify-center p-4 sm:p-6 atelier-studio-bg text-[#1C1917]">
      <div className="fixed inset-0 paper-texture pointer-events-none z-0 opacity-40" />

      {/* Top Left Brand Pill */}
      <div className="fixed top-4 left-4 z-50">
        <Link
          href="/create"
          className="flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium bg-[#FFFDF9]/95 text-[#1C1917] border border-[#DFD6C7] hover:border-[#1C1917] transition-colors shadow-sm"
        >
          <span className="font-display-modern font-semibold text-sm tracking-tight">Keepsake</span>
        </Link>
      </div>

      {/* Floating Audio Toggle */}
      <AudioToggle />

      {/* Subtle Warmth Reaction */}
      {mounted && emberSparks.map((s) => (
        <motion.div
          key={s.id}
          initial={{ opacity: 1, scale: 0.9, x: `${s.x}vw`, y: `${s.y}vh` }}
          animate={{
            opacity: 0,
            scale: 1.5,
            y: `${s.y - 30}vh`,
            x: `${s.x + s.dx}vw`,
          }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="fixed z-50 text-xl pointer-events-none text-[#B84A39]"
        >
          ♥
        </motion.div>
      ))}

      {/* Main Stage */}
      <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center justify-center my-auto py-14">
        <AnimatePresence mode="wait">
          {/* SCENE 1: INTRO */}
          {scene === "intro" && (
            <motion.div
              key="intro"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.45 }}
              className="w-full max-w-lg mx-auto"
            >
              <div className="relative p-8 sm:p-12 rounded-2xl atelier-vellum text-center space-y-6">
                <div className="mx-auto w-12 h-12 rounded-full bg-[#F4EFE6] border border-[#DED5C5] flex items-center justify-center text-2xl text-[#B84A39]">
                  {themeMeta.icon}
                </div>

                <div className="space-y-2.5">
                  <span className="inline-block text-[11px] tracking-[0.16em] uppercase font-semibold text-[#B84A39] bg-[#B84A39]/[0.08] border border-[#B84A39]/20 px-3 py-1 rounded-full">
                    {state.occasion && state.occasion !== "1990s Mixtape Letter"
                      ? state.occasion
                      : themeMeta.defaultOccasion}
                  </span>
                  <h1 className="text-3xl sm:text-4xl font-display-modern font-medium text-[#1C1917] tracking-tight pt-1">
                    A Letter for {state.name}
                  </h1>
                  <p className="text-sm text-[#57534E] font-editorial-modern leading-relaxed max-w-sm mx-auto">
                    {themeMeta.subtitle}
                  </p>
                </div>

                <div className="pt-2">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      sounds.playPop();
                      setScene("envelope");
                    }}
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#B84A39] hover:bg-[#A03E2F] text-[#FFFDF9] rounded-full text-xs tracking-[0.14em] uppercase font-semibold transition-colors cursor-pointer"
                  >
                    <span>Receive Envelope</span>
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          )}

          {/* SCENE 2: THE ENVELOPE & POP-OUT CHALLENGE */}
          {scene === "envelope" && (
            <motion.div
              key="envelope"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.5 }}
              className="relative flex flex-col items-center justify-center w-full min-h-[520px] py-4"
            >
              {/* Burst Particles */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-50">
                {popcornParticles.map((p) => (
                  <motion.div
                    key={p.id}
                    initial={{ x: 0, y: 0, scale: 0.2, opacity: 1, rotate: 0 }}
                    animate={{
                      x: p.x,
                      y: p.y,
                      scale: [0.2, p.scale, 0],
                      opacity: [1, 1, 0],
                      rotate: p.rot,
                    }}
                    transition={{
                      duration: 0.9,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="absolute font-bold text-sm select-none"
                    style={{ color: p.color }}
                  >
                    {p.symbol}
                  </motion.div>
                ))}
              </div>

              {/* Envelope */}
              <motion.div
                animate={
                  gamePopped
                    ? { y: 170, scale: 0.72, opacity: 0.28, filter: "blur(0.5px)" }
                    : { y: 0, scale: 1, opacity: 1, filter: "blur(0px)" }
                }
                transition={{ duration: 0.85, ease: [0.25, 1, 0.5, 1] }}
                className="relative z-10 transition-all flex flex-col items-center"
              >
                <EnvelopeCard
                  name={state.name}
                  theme={currentTheme}
                  envelopeStyle={state.envelopeStyle || "botanical-herbarium"}
                  waxSealId={state.waxSeal || "forest-botanical"}
                  isOpen={envelopeOpen}
                  isPoppedOut={gamePopped}
                  onOpen={handleEnvelopeOpen}
                  interactive={!envelopeOpen}
                />

                {!envelopeOpen && (
                  <div className="text-center mt-5">
                    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFFDF9] border border-[#DED5C5] text-xs font-medium text-[#57534E] shadow-xs">
                      Tap the wax seal to unseal &amp; reveal the challenge
                    </span>
                  </div>
                )}
              </motion.div>

              {/* Pop-out Puzzle */}
              {gamePopped && (
                <motion.div
                  initial={{ opacity: 0, y: 90, scale: 0.3 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="relative sm:absolute sm:top-0 z-40 w-full max-w-xl mx-auto flex flex-col items-center"
                >
                  <div className="mb-3 px-4 py-1.5 bg-[#1C1917] text-[#FAF7F2] text-[10px] uppercase tracking-[0.16em] font-semibold shadow-sm flex items-center gap-2 rounded-full">
                    <span>Solve Challenge to Unfold Letter</span>
                  </div>

                  <div className="w-full">
                    {state.puzzle === "unscramble" ? (
                      <UnscramblePuzzle
                        onComplete={handlePuzzleComplete}
                        question={state.puzzleQuestion}
                        answer={state.puzzleAnswer}
                      />
                    ) : state.puzzle === "find-rose" ? (
                      <FindRosePuzzle onComplete={handlePuzzleComplete} />
                    ) : (
                      <MemoryPuzzle onComplete={handlePuzzleComplete} />
                    )}
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* SCENE 3: THE PUZZLE */}
          {scene === "puzzle" && (
            <motion.div
              key="puzzle"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.4 }}
              className="w-full flex justify-center py-4"
            >
              {state.puzzle === "unscramble" ? (
                <UnscramblePuzzle
                  onComplete={handlePuzzleComplete}
                  question={state.puzzleQuestion}
                  answer={state.puzzleAnswer}
                />
              ) : state.puzzle === "find-rose" ? (
                <FindRosePuzzle onComplete={handlePuzzleComplete} />
              ) : (
                <MemoryPuzzle onComplete={handlePuzzleComplete} />
              )}
            </motion.div>
          )}

          {/* SCENE 4: THE REVEAL */}
          {scene === "reveal" && (
            <motion.div
              key="reveal"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.25, 1, 0.5, 1] }}
              className="w-full max-w-4xl mx-auto flex flex-col items-center space-y-6 py-4"
            >
              <div className="w-full flex justify-center">
                <RetroRadioLetter
                  name={state.name}
                  letterText={state.letterText || ""}
                  fontChoice={state.fontChoice}
                  message={state.message}
                  image={state.image}
                  letterStyle={currentLetterStyle}
                  envelopeStyle={state.envelopeStyle || "botanical-herbarium"}
                  selectedBadgeIds={state.selectedBadges}
                  interactive={true}
                />
              </div>

              {/* Post-Reveal Actions */}
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleSendWarmth}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FFFDF9] hover:bg-[#EFE9DF] border border-[#DED5C5] text-xs font-semibold text-[#57534E] shadow-xs transition-colors cursor-pointer"
                >
                  <Heart className="w-3.5 h-3.5 text-[#B84A39]" />
                  <span>Send Warmth</span>
                </button>
                <Link
                  href="/create"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1C1917] hover:bg-[#332E2A] text-[#FAF7F2] text-xs font-semibold transition-colors shadow-xs"
                >
                  <PenLine className="w-3.5 h-3.5" />
                  <span>Write a Reply Letter</span>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer */}
      <footer className="mt-auto py-5 relative z-10 text-center text-[10px] tracking-[0.2em] uppercase font-cyber-mono text-[#8C8275]">
        {themeMeta.footer}
      </footer>
    </div>
  );
}
