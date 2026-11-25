"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { sounds } from "@/lib/audio";
import { triggerConfetti } from "@/lib/confetti";

const ARCHIVAL_SYMBOLS = ["❦", "✦", "☽", "𐇲", "♥", "☼"];

export function MemoryPuzzle({ onComplete }: { onComplete: () => void }) {
  const [cards] = useState<string[]>(() => {
    const selected = ARCHIVAL_SYMBOLS.slice(0, 4);
    return [...selected, ...selected].sort(() => Math.random() - 0.5);
  });
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [attempts, setAttempts] = useState(0);

  const handleCardClick = (index: number) => {
    if (flipped.length === 2 || flipped.includes(index) || matched.includes(index)) return;

    sounds.playPop();
    const nextFlipped = [...flipped, index];
    setFlipped(nextFlipped);

    if (nextFlipped.length === 2) {
      setAttempts((a) => a + 1);
      const [first, second] = nextFlipped;
      if (cards[first] === cards[second]) {
        setTimeout(() => {
          sounds.playChime();
          const nextMatched = [...matched, first, second];
          setMatched(nextMatched);
          setFlipped([]);

          if (nextMatched.length === cards.length) {
            sounds.playVictoryFanfare();
            triggerConfetti({
              particleCount: 50,
              spread: 70,
              origin: { y: 0.65 },
              colors: ["#E879A9", "#F5C7A9", "#C084FC", "#8B6EFF"],
            });
            setTimeout(onComplete, 1400);
          }
        }, 350);
      } else {
        setTimeout(() => {
          setFlipped([]);
        }, 850);
      }
    }
  };

  const pairsFound = matched.length / 2;
  const totalPairs = cards.length / 2;

  return (
    <div className="p-6 sm:p-8 atelier-vellum rounded-3xl flex flex-col items-center max-w-sm w-full mx-auto relative z-10 text-[#faf8ff]">
      <div className="text-center space-y-1.5 mb-6">
        <span className="inline-block text-[10px] tracking-[0.22em] uppercase font-bold text-[#f5c7a9] bg-[#e879a9]/15 border border-[#e879a9]/30 px-3 py-1 rounded-full">
          Authentication Key
        </span>
        <h2 className="text-2xl font-serif-editorial font-semibold text-white">
          Match the Archival Pairs
        </h2>
        <p className="text-xs text-[#cfc8e4] font-serif-editorial italic">
          Pair corresponding emblems to unfold the letter
        </p>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-4 gap-2.5 sm:gap-3 w-full mb-6">
        {cards.map((symbol, i) => {
          const isFlipped = flipped.includes(i) || matched.includes(i);
          const isMatched = matched.includes(i);

          return (
            <motion.button
              key={i}
              whileHover={{ scale: isMatched ? 1 : 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => handleCardClick(i)}
              className={`h-16 sm:h-20 rounded-2xl flex items-center justify-center transition-all duration-200 relative select-none border cursor-pointer ${
                isMatched
                  ? "bg-gradient-to-br from-[#e879a9]/25 to-[#8b6eff]/25 border-[#f5c7a9]/60 text-[#f5c7a9] shadow-[0_0_16px_rgba(232,121,169,0.2)]"
                  : isFlipped
                  ? "bg-white/20 border-[#e879a9] text-white shadow-md"
                  : "bg-white/[0.06] hover:bg-white/[0.12] border-white/15 text-white/45"
              }`}
            >
              {isFlipped ? (
                <span className="text-2xl font-serif-editorial select-none">
                  {symbol}
                </span>
              ) : (
                <span className="text-xs tracking-widest text-white/40 font-serif-editorial">
                  ✦
                </span>
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Progress */}
      <div className="flex justify-between items-center w-full px-1 text-[11px] tracking-wide text-[#cfc8e4] border-t border-white/10 pt-3.5 font-medium">
        <span>{pairsFound} of {totalPairs} matched</span>
        <span>{attempts} {attempts === 1 ? "attempt" : "attempts"}</span>
      </div>
    </div>
  );
}
