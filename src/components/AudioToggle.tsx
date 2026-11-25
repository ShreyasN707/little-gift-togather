"use client";

import { useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { sounds } from "@/lib/audio";

export function AudioToggle() {
  const [isPlaying, setIsPlaying] = useState(false);

  const toggle = () => {
    sounds.playPop();
    const active = sounds.toggleBgm((playing) => {
      setIsPlaying(playing);
    });
    setIsPlaying(active);
  };

  return (
    <div className="fixed top-5 right-5 z-50">
      <button
        onClick={toggle}
        className={`flex items-center gap-2.5 px-3.5 py-2 rounded-full text-xs font-medium tracking-wide border transition-all duration-200 backdrop-blur-md cursor-pointer shadow-lg ${
          isPlaying
            ? "bg-[#c8a253] text-[#1a140d] border-[#e2c37a] shadow-[0_8px_24px_rgba(200,162,83,0.3)]"
            : "bg-[#1b1815]/85 text-[#e6dccb] border-white/15 hover:border-[#c8a253]/50 hover:text-white"
        }`}
        title="Toggle subtle acoustic ambient audio"
      >
        {isPlaying ? (
          <>
            <span className="w-2 h-2 rounded-full bg-[#1a140d] animate-pulse" />
            <span className="font-semibold">Sound On</span>
            <Volume2 className="w-3.5 h-3.5" />
          </>
        ) : (
          <>
            <span>Ambient Sound</span>
            <VolumeX className="w-3.5 h-3.5 opacity-65" />
          </>
        )}
      </button>
    </div>
  );
}
