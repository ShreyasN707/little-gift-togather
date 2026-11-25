"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { sounds } from "@/lib/audio";
import { triggerConfetti } from "@/lib/confetti";

export function UnscramblePuzzle({
  onComplete,
  question,
  answer,
}: {
  onComplete: () => void;
  question?: string;
  answer?: string;
}) {
  const targetWord = (answer || "ALWAYS").toUpperCase().replace(/[^A-Z]/g, "") || "ALWAYS";

  const [scrambled] = useState(() => {
    const letters = targetWord.split("").map((char, index) => ({ id: `${char}-${index}`, char }));
    return letters.sort(() => Math.random() - 0.5);
  });

  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [isWrong, setIsWrong] = useState(false);

  const currentGuess = selectedIds
    .map((id) => scrambled.find((item) => item.id === id)?.char || "")
    .join("");

  const handleSelect = (item: { id: string; char: string }) => {
    if (selectedIds.includes(item.id)) return;
    sounds.playPop();

    const nextSelected = [...selectedIds, item.id];
    setSelectedIds(nextSelected);

    const nextGuess = nextSelected
      .map((id) => scrambled.find((i) => i.id === id)?.char || "")
      .join("");

    if (nextGuess.length === targetWord.length) {
      if (nextGuess === targetWord) {
        sounds.playVictoryFanfare();
        triggerConfetti({
          particleCount: 50,
          spread: 70,
          origin: { y: 0.65 },
          colors: ["#C49B45", "#9C4E3D", "#8C6824"],
        });
        setTimeout(onComplete, 1400);
      } else {
        setIsWrong(true);
        setTimeout(() => {
          setSelectedIds([]);
          setIsWrong(false);
        }, 750);
      }
    }
  };

  const handleDeselectLast = () => {
    if (selectedIds.length === 0) return;
    sounds.playPop();
    setSelectedIds(selectedIds.slice(0, -1));
  };

  const handleReset = () => {
    sounds.playPop();
    setSelectedIds([]);
  };

  return (
    <div className="p-6 sm:p-8 atelier-vellum rounded-2xl border border-[#c8a253]/35 flex flex-col items-center max-w-sm sm:max-w-md w-full mx-auto relative z-10 text-[#26170e]">
      <div className="text-center space-y-1.5 mb-6">
        <span className="inline-block text-[10px] tracking-[0.25em] uppercase font-semibold text-[#8e3b2e] bg-[#8e3b2e]/10 px-2.5 py-0.5 rounded-full">
          Keyword Decryption
        </span>
        <h2 className="text-2xl font-serif-editorial font-semibold text-[#1e140d]">
          {question || "Solve the Private Keyword"}
        </h2>
        <p className="text-xs text-[#6b5748] font-serif-editorial italic">
          Select the letterforms in their original sequence
        </p>
      </div>

      {/* Answer Slots */}
      <motion.div
        animate={isWrong ? { x: [-8, 8, -6, 6, -3, 3, 0] } : {}}
        transition={{ duration: 0.4 }}
        className="flex flex-wrap justify-center gap-2 mb-6 min-h-[52px]"
      >
        {Array.from({ length: targetWord.length }).map((_, i) => {
          const char = currentGuess[i];
          return (
            <div
              key={i}
              onClick={handleDeselectLast}
              className={`w-10 sm:w-12 h-12 sm:h-14 rounded-xl border flex items-center justify-center text-lg sm:text-xl font-semibold font-serif-editorial cursor-pointer transition-all ${
                char
                  ? "bg-white border-[#26170e] text-[#1e140d] shadow-sm"
                  : "bg-[#f2eadb]/60 border-dashed border-[#cbb99b] text-[#b39b7a]"
              }`}
            >
              {char || ""}
            </div>
          );
        })}
      </motion.div>

      {/* Available Letter Tiles */}
      <div className="flex flex-wrap justify-center gap-2 sm:gap-2.5 mb-6">
        {scrambled.map((item) => {
          const isSelected = selectedIds.includes(item.id);
          return (
            <motion.button
              key={item.id}
              whileHover={!isSelected ? { y: -2 } : {}}
              whileTap={!isSelected ? { scale: 0.95 } : {}}
              onClick={() => handleSelect(item)}
              disabled={isSelected}
              className={`w-11 sm:w-12 h-11 sm:h-12 rounded-xl text-base sm:text-lg font-serif-editorial font-semibold transition-all duration-150 border cursor-pointer ${
                isSelected
                  ? "bg-[#ede4d4] text-[#bcae98] border-[#dfd3be] cursor-not-allowed opacity-50"
                  : "bg-white text-[#1e140d] hover:bg-[#fdfaf3] border-[#cbb99b] shadow-sm hover:border-[#c8a253]"
              }`}
            >
              {item.char}
            </motion.button>
          );
        })}
      </div>

      {/* Action helpers */}
      <div className="flex items-center gap-3">
        <button
          onClick={handleDeselectLast}
          disabled={selectedIds.length === 0}
          className="text-xs uppercase tracking-wider px-4 py-1.5 rounded-full border border-[#d6c6ac] text-[#5a4636] hover:bg-white disabled:opacity-40 transition-colors font-medium cursor-pointer"
        >
          Backspace
        </button>
        <button
          onClick={handleReset}
          disabled={selectedIds.length === 0}
          className="text-xs uppercase tracking-wider px-4 py-1.5 rounded-full border border-[#d6c6ac] text-[#5a4636] hover:bg-white disabled:opacity-40 transition-colors font-medium cursor-pointer"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
