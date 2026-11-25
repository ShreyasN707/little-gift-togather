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
        className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold tracking-wide border transition-all duration-200 cursor-pointer shadow-sm ${
          isPlaying
            ? "bg-[#1e4d4f] text-white border-[#1e4d4f] shadow-md"
            : "bg-white/95 text-stone-700 border-stone-200 hover:border-stone-400 hover:text-stone-900 backdrop-blur-md"
        }`}
        title="Toggle subtle acoustic ambient audio"
      >
        {isPlaying ? (
          <>
            <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse" />
            <span>Sound On</span>
            <Volume2 className="w-3.5 h-3.5" />
          </>
        ) : (
          <>
            <span>Sound Off</span>
            <VolumeX className="w-3.5 h-3.5 opacity-60" />
          </>
        )}
      </button>
    </div>
  );
}
