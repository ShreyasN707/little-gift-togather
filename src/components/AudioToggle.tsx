"use client";

import { useEffect, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { sounds } from "@/lib/audio";

export function AudioToggle() {
  const [isPlaying, setIsPlaying] = useState(() => sounds.getIsPlaying());

  useEffect(() => {
    return sounds.subscribeStation((playing) => {
      setIsPlaying(playing);
    });
  }, []);

  const toggle = () => {
    sounds.playPop();
    const active = sounds.toggleBgm((playing) => {
      setIsPlaying(playing);
    });
    setIsPlaying(active);
  };

  return (
    <div className="fixed top-4 right-4 z-50">
      <button
        onClick={toggle}
        className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold tracking-wide border transition-all duration-200 cursor-pointer backdrop-blur-xl shadow-lg ${
          isPlaying
            ? "bg-gradient-to-r from-[#e879a9] to-[#f5c7a9] text-[#130d1e] border-white/40 shadow-[0_8px_24px_rgba(232,121,169,0.35)]"
            : "bg-white/10 text-[#ebe6f7] border-white/20 hover:bg-white/15 hover:border-white/35"
        }`}
        title="Toggle subtle acoustic ambient audio"
      >
        {isPlaying ? (
          <>
            <span className="w-2 h-2 rounded-full bg-[#130d1e] animate-pulse" />
            <span>Sound On</span>
            <Volume2 className="w-3.5 h-3.5" />
          </>
        ) : (
          <>
            <span>Sound Off</span>
            <VolumeX className="w-3.5 h-3.5 opacity-70" />
          </>
        )}
      </button>
    </div>
  );
}
