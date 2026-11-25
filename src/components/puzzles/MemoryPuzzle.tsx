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
              colors: ["#C49B45", "#9C4E3D", "#8C6824", "#3F5E46"],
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
    <div className="p-6 sm:p-8 atelier-vellum rounded-2xl border border-[#c8a253]/35 flex flex-col items-center max-w-sm w-full mx-auto relative z-10 text-[#26170e]">
      <div className="text-center space-y-1.5 mb-6">
        <span className="inline-block text-[10px] tracking-[0.25em] uppercase font-semibold text-[#8e3b2e] bg-[#8e3b2e]/10 px-2.5 py-0.5 rounded-full">
          Authentication Key
        </span>
        <h2 className="text-2xl font-serif-editorial font-semibold text-[#1e140d]">
          Match the Archival Pairs
        </h2>
        <p className="text-xs text-[#6b5748] font-serif-editorial italic">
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
              className={`h-16 sm:h-20 rounded-xl flex items-center justify-center transition-all duration-200 relative select-none border cursor-pointer ${
                isMatched
                  ? "bg-[#efe5d2] border-[#c8a253] text-[#8e3b2e] shadow-inner"
                  : isFlipped
                  ? "bg-white border-[#26170e] text-[#1e140d] shadow-md"
                  : "bg-[#f2eadb] hover:bg-[#eadec8] border-[#d6c6ac] text-[#a38b6d] shadow-sm"
              }`}
            >
              {isFlipped ? (
                <span className="text-2xl font-serif-editorial drop-shadow-xs select-none">
                  {symbol}
                </span>
              ) : (
                <span className="text-xs tracking-widest text-[#b39b7a] font-serif-editorial">
                  ✦
                </span>
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Progress */}
      <div className="flex justify-between items-center w-full px-1 text-[11px] tracking-wide text-[#6b5748] border-t border-[#e2d5bf] pt-3.5 font-medium">
        <span>{pairsFound} of {totalPairs} matched</span>
        <span>{attempts} {attempts === 1 ? "attempt" : "attempts"}</span>
      </div>
    </div>
  );
}
