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
        className={`flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-medium tracking-wide border transition-all duration-200 cursor-pointer shadow-sm ${
          isPlaying
            ? "bg-[#1C1917] text-[#FAF7F2] border-[#1C1917]"
            : "bg-[#FFFDF9]/95 text-[#57534E] border-[#DFD6C7] hover:border-[#1C1917] hover:text-[#1C1917]"
        }`}
        title="Toggle acoustic ambient audio"
      >
        {isPlaying ? (
          <>
            <span className="w-1.5 h-1.5 rounded-full bg-[#B84A39] animate-pulse" />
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
