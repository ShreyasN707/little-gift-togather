"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Radio, RotateCw, Play, Pause } from "lucide-react";
import { sounds, RadioStation } from "@/lib/audio";

export function VintageRadio() {
  const [isPlaying, setIsPlaying] = useState(() => sounds.getIsPlaying());
  const [station, setStation] = useState<RadioStation>(() => sounds.getCurrentStation());

  useEffect(() => {
    const unsubscribe = sounds.subscribeStation((playing, currStation) => {
      setIsPlaying(playing);
      setStation(currStation);
    });
    return unsubscribe;
  }, []);

  const handleToggle = () => {
    sounds.playPop();
    const playing = sounds.toggleRadio();
    setIsPlaying(playing);
  };

  const handleNextStation = () => {
    sounds.nextStation();
    setStation(sounds.getCurrentStation());
  };

  return (
    <div className="w-full my-6 select-none">
      <div className="relative rounded-2xl p-5 border border-[#8A5A36] shadow-lg overflow-hidden bg-gradient-to-b from-[#4B321E] to-[#342113] text-[#FAF3E8]">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5 mb-3.5">
          <div className="flex items-center gap-2">
            <Radio className="w-4 h-4 text-[#D99B52]" />
            <span className="text-[10px] tracking-[0.2em] uppercase font-cyber-mono opacity-85">
              WALNUT WIRELESS • MOD. 1958
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <span
              className={`w-2 h-2 rounded-full ${
                isPlaying ? "bg-[#E07A38] animate-pulse" : "bg-white/25"
              }`}
            />
            <span className="text-[10px] font-cyber-mono opacity-75">
              {isPlaying ? "ON AIR" : "STANDBY"}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-center">
          <div className="sm:col-span-7 bg-[#1E1209] border border-[#D99B52]/35 rounded-xl p-3.5 shadow-inner">
            <div className="flex justify-between items-center text-[10px] font-cyber-mono text-[#D99B52] border-b border-white/10 pb-1.5 mb-2">
              <span>FREQUENCY</span>
              <span className="font-semibold">{station.frequency}</span>
            </div>
            <h5 className="font-display-modern font-medium text-[#FAF3E8] text-base">
              {station.name}
            </h5>
            <p className="text-xs font-editorial-modern italic text-[#D9C7B2]">
              {station.genre}
            </p>
          </div>

          <div className="sm:col-span-5 flex flex-col gap-2">
            <button
              onClick={handleToggle}
              className="w-full py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 bg-[#D97736] hover:bg-[#C26528] text-[#FFFDF9] text-xs font-semibold tracking-wide transition-colors cursor-pointer"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5 fill-current" />
                  <span>Pause Radio</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Play Radio</span>
                </>
              )}
            </button>

            <button
              onClick={handleNextStation}
              className="w-full py-2 px-4 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-[#FAF3E8] text-xs font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <RotateCw className="w-3.5 h-3.5" />
              <span>Tune Station</span>
            </button>
          </div>
        </div>

        {isPlaying && (
          <div className="mt-3.5 pt-2.5 border-t border-white/10 flex items-center justify-center gap-1.5 opacity-75">
            {Array.from({ length: 20 }).map((_, i) => (
              <motion.span
                key={i}
                className="w-1 bg-[#D99B52] rounded-full"
                animate={{
                  height: [4, 10 + Math.abs(Math.sin(i * 0.85)) * 12, 4],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 0.6 + (i % 4) * 0.1,
                  ease: "easeInOut",
                }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
