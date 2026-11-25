"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { sounds } from "@/lib/audio";
import { triggerConfetti } from "@/lib/confetti";

const BOTANICAL_SYMBOLS = ["✿", "✤", "𐇲", "✦", "❦", "❀"];

export function FindRosePuzzle({ onComplete }: { onComplete: () => void }) {
  const [items] = useState(() => {
    const list = Array(11).fill(null).map((_, i) => BOTANICAL_SYMBOLS[i % BOTANICAL_SYMBOLS.length]);
    list.push("⚘");
    return list.sort(() => Math.random() - 0.5);
  });

  const [wrongIndices, setWrongIndices] = useState<number[]>([]);
  const [foundIndex, setFoundIndex] = useState<number | null>(null);

  const handleSelect = (index: number, item: string) => {
    if (foundIndex !== null || wrongIndices.includes(index)) return;

    if (item === "⚘") {
      setFoundIndex(index);
      sounds.playVictoryFanfare();
      triggerConfetti({
        particleCount: 50,
        spread: 75,
        origin: { y: 0.65 },
        colors: ["#9C4E3D", "#C49B45", "#801726"],
      });
      setTimeout(onComplete, 1400);
    } else {
      sounds.playPop();
      setWrongIndices((prev) => [...prev, index]);
    }
  };

  return (
    <div className="p-6 sm:p-8 atelier-vellum rounded-2xl border border-[#c8a253]/35 flex flex-col items-center max-w-sm w-full mx-auto relative z-10 text-[#26170e]">
      <div className="text-center space-y-1.5 mb-6">
        <span className="inline-block text-[10px] tracking-[0.25em] uppercase font-semibold text-[#8e3b2e] bg-[#8e3b2e]/10 px-2.5 py-0.5 rounded-full">
          Botanical Discovery
        </span>
        <h2 className="text-2xl font-serif-editorial font-semibold text-[#1e140d]">
          Locate the Crimson Blossom
        </h2>
        <p className="text-xs text-[#6b5748] font-serif-editorial italic">
          Select the unique wild blossom hidden among the botanical grid
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-4 gap-2.5 sm:gap-3 w-full mb-5">
        {items.map((item, i) => {
          const isWrong = wrongIndices.includes(i);
          const isFound = foundIndex === i;

          return (
            <motion.button
              key={i}
              whileHover={!isWrong && !isFound ? { y: -2 } : {}}
              whileTap={!isWrong && !isFound ? { scale: 0.96 } : {}}
              onClick={() => handleSelect(i, item)}
              disabled={isWrong || foundIndex !== null}
              className={`h-16 sm:h-18 rounded-xl flex items-center justify-center transition-all duration-200 relative select-none border cursor-pointer ${
                isFound
                  ? "bg-[#f8eae6] border-[#8e3b2e] text-[#8e3b2e] shadow-md scale-105"
                  : isWrong
                  ? "bg-[#ede4d4]/60 border-[#e2d5bf] opacity-35 text-[#b39b7a]"
                  : "bg-white hover:bg-[#fdfaf3] border-[#d6c6ac] text-[#4a3728] shadow-sm hover:border-[#c8a253]"
              }`}
            >
              <span className={`text-2xl font-serif-editorial select-none ${isFound ? "font-bold text-3xl" : ""}`}>
                {item}
              </span>
            </motion.button>
          );
        })}
      </div>

      <div className="text-[11px] text-[#6b5748] tracking-wide font-medium">
        {wrongIndices.length > 0 && foundIndex === null ? (
          <span>Keep seeking the solitary crimson bloom...</span>
        ) : foundIndex !== null ? (
          <span className="text-[#8e3b2e] font-semibold">Blossom discovered. Unfolding letter...</span>
        ) : (
          <span>12 botanical tiles</span>
        )}
      </div>
    </div>
  );
}
