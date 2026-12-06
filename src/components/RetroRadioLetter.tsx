"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, RotateCw, Radio } from "lucide-react";
import { sounds, RadioStation } from "@/lib/audio";
import { vintageBadges, VintageBadge, LetterStyle } from "@/lib/themes";

interface RetroRadioLetterProps {
  name: string;
  letterText: string;
  fontChoice?: string;
  message?: string;
  image?: string | null;
  letterStyle?: LetterStyle;
  envelopeStyle?: string;
  selectedBadgeIds?: string[];
  interactive?: boolean;
}

export function RetroRadioLetter({
  name,
  letterText,
  fontChoice = "editorial",
  message,
  image,
  letterStyle,
  envelopeStyle = "botanical-herbarium",
  selectedBadgeIds = ["keeper-of-heart", "eternal-rose", "first-class-love"],
}: RetroRadioLetterProps) {
  const [isPlaying, setIsPlaying] = useState(() => sounds.getIsPlaying());
  const [station, setStation] = useState<RadioStation>(() => sounds.getCurrentStation());
  const [activeTooltip, setActiveTooltip] = useState<VintageBadge | null>(null);

  const isVictorian = envelopeStyle === "victorian-gilded" || letterStyle?.id === "royal-decree";
  const isCelestial = envelopeStyle === "celestial-noir" || letterStyle?.id === "celestial-parchment";
  const isBotanical = envelopeStyle === "botanical-herbarium" || letterStyle?.id === "love-poem-folio";
  const isAurora = envelopeStyle === "twilight-aurora" || letterStyle?.id === "twilight-aurora";
  const isTwine = envelopeStyle === "parchment-twine" || letterStyle?.id === "aged-parchment";
  const isArtDeco = envelopeStyle === "art-deco-noir" || letterStyle?.id === "art-deco-gold";
  const isVinyl = envelopeStyle === "retro-vinyl-gold" || letterStyle?.id === "vintage-liner-notes";
  const isCyber = envelopeStyle === "cyber-holo-foil" || letterStyle?.id === "cyber-datapad";

  const theme = isArtDeco
    ? {
        id: "artdeco",
        modelLabel: "GATSBY HI-FI • MOD. 1925",
        cabinetStyle: "linear-gradient(180deg, #252320 0%, #171513 100%)",
        cabinetBorder: "#C5A059",
        cabinetText: "#F5EFE6",
        dialBg: "#12100E",
        dialBorder: "rgba(197, 160, 89, 0.45)",
        dialText: "#F3E5AB",
        needleColor: "#D4AF37",
        playBtnBg: "#C5A059",
        playBtnText: "#171513",
        playLabel: "Play Jazz",
        crest: "🪶",
        folioHeader: "THE GATSBY SALON • FOLIO 1925",
        footerWatermark: "INSCRIBED IN THE JAZZ AGE",
        pennedNote: "Penned in the salon for",
      }
    : isVinyl
      ? {
          id: "vinyl70s",
          modelLabel: "BRAUN WALNUT HI-FI • 1974",
          cabinetStyle: "linear-gradient(180deg, #52341E 0%, #3A2212 100%)",
          cabinetBorder: "#8A5A36",
          cabinetText: "#FAF3E8",
          dialBg: "#1E1209",
          dialBorder: "rgba(217, 155, 78, 0.4)",
          dialText: "#FDE6C4",
          needleColor: "#E07A38",
          playBtnBg: "#D97736",
          playBtnText: "#FFFDF9",
          playLabel: "Spin Vinyl",
          crest: "♫",
          folioHeader: "ANALOG STEREO • LINER NOTES 1974",
          footerWatermark: "CUT ON WARM ANALOG GROOVES",
          pennedNote: "Pressed on liner notes for",
        }
      : isCyber
        ? {
            id: "cyberpunk",
            modelLabel: "ORBITAL TRANSCEIVER • 2084",
            cabinetStyle: "linear-gradient(180deg, #161E29 0%, #0E141C 100%)",
            cabinetBorder: "#38BDF8",
            cabinetText: "#E2F1FA",
            dialBg: "#090E14",
            dialBorder: "rgba(56, 189, 248, 0.4)",
            dialText: "#BAE6FD",
            needleColor: "#38BDF8",
            playBtnBg: "#38BDF8",
            playBtnText: "#090E14",
            playLabel: "Link Audio",
            crest: "⏣",
            folioHeader: "ORBITAL RELAY • ARCHIVE 2084",
            footerWatermark: "TRANSMITTED VIA QUANTUM RELAY",
            pennedNote: "Transmitted across the ether for",
          }
        : isVictorian
          ? {
              id: "victorian",
              modelLabel: "ROYAL PHONOGRAPH • 1890",
              cabinetStyle: "linear-gradient(180deg, #4A1821 0%, #310E14 100%)",
              cabinetBorder: "#C59B48",
              cabinetText: "#FDF6E9",
              dialBg: "#1F080C",
              dialBorder: "rgba(197, 155, 72, 0.45)",
              dialText: "#F9E7C4",
              needleColor: "#D4AF37",
              playBtnBg: "#C59B48",
              playBtnText: "#240A0E",
              playLabel: "Play Waltz",
              crest: "👑",
              folioHeader: "ROYAL CHANCELLERY • DISPATCH 1890",
              footerWatermark: "SEALED IN PERPETUITY",
              pennedNote: "Penned in the royal court for",
            }
          : isCelestial
            ? {
                id: "celestial",
                modelLabel: "OBSERVATORY SHORTWAVE",
                cabinetStyle: "linear-gradient(180deg, #1B2436 0%, #111826 100%)",
                cabinetBorder: "#7B93B8",
                cabinetText: "#F1F5FB",
                dialBg: "#0B101A",
                dialBorder: "rgba(148, 179, 219, 0.35)",
                dialText: "#DCE8F7",
                needleColor: "#93C5FD",
                playBtnBg: "#E2C37A",
                playBtnText: "#111826",
                playLabel: "Starlight FM",
                crest: "✧",
                folioHeader: "ASTRONOMICA • OBSERVATORY FOLIO",
                footerWatermark: "OBSERVED UNDER THE SAME STARS",
                pennedNote: "Penned under starlight for",
              }
            : isBotanical
              ? {
                  id: "botanical",
                  modelLabel: "KEW CONSERVATORY • 1912",
                  cabinetStyle: "linear-gradient(180deg, #2D4737 0%, #1E3226 100%)",
                  cabinetBorder: "#6C8D77",
                  cabinetText: "#F4F7F4",
                  dialBg: "#142219",
                  dialBorder: "rgba(167, 201, 178, 0.35)",
                  dialText: "#E3EFE7",
                  needleColor: "#A7C9B2",
                  playBtnBg: "#F4EFE6",
                  playBtnText: "#1E3226",
                  playLabel: "Conservatory",
                  crest: "⚘",
                  folioHeader: "FLORA & SILVA • HERBARIUM 1912",
                  footerWatermark: "GATHERED IN MEMORY • WILD ROSE",
                  pennedNote: "Penned in the conservatory for",
                }
              : isAurora
                ? {
                    id: "aurora",
                    modelLabel: "TWILIGHT STUDIO • WIRELESS",
                    cabinetStyle: "linear-gradient(180deg, #2A223D 0%, #1B1529 100%)",
                    cabinetBorder: "#9F8AC4",
                    cabinetText: "#F7F4FC",
                    dialBg: "#130E1F",
                    dialBorder: "rgba(216, 180, 226, 0.35)",
                    dialText: "#EFE4F7",
                    needleColor: "#E8B4CB",
                    playBtnBg: "#E8B4CB",
                    playBtnText: "#1B1529",
                    playLabel: "Twilight Chime",
                    crest: "✦",
                    folioHeader: "STELLA NOCTIS • TWILIGHT FOLIO",
                    footerWatermark: "INSCRIBED UNDER TWILIGHT SKIES",
                    pennedNote: "Penned beneath twilight skies for",
                  }
                : isTwine
                  ? {
                      id: "twine",
                      modelLabel: "OVERLAND WIRELESS • 1884",
                      cabinetStyle: "linear-gradient(180deg, #4B3626 0%, #342419 100%)",
                      cabinetBorder: "#A67C52",
                      cabinetText: "#FAF3E8",
                      dialBg: "#22160E",
                      dialBorder: "rgba(214, 183, 146, 0.35)",
                      dialText: "#F3E5D3",
                      needleColor: "#D99B52",
                      playBtnBg: "#D99B52",
                      playBtnText: "#22160E",
                      playLabel: "Shortwave",
                      crest: "⚜",
                      folioHeader: "OVERLAND COURIER • DISPATCH 1884",
                      footerWatermark: "DISPATCHED BY PRIVATE COURIER",
                      pennedNote: "Inscribed on parchment for",
                    }
                  : {
                      id: "airmail",
                      modelLabel: "TRANSATLANTIC RADIO • 1924",
                      cabinetStyle: "linear-gradient(180deg, #2B3340 0%, #1C222B 100%)",
                      cabinetBorder: "#B84A39",
                      cabinetText: "#F7F4EE",
                      dialBg: "#12161C",
                      dialBorder: "rgba(229, 217, 198, 0.3)",
                      dialText: "#EFE9DF",
                      needleColor: "#D96B57",
                      playBtnBg: "#B84A39",
                      playBtnText: "#FFFDF9",
                      playLabel: "Airwave FM",
                      crest: "✉",
                      folioHeader: "PAR AVION • TRANSATLANTIC 1924",
                      footerWatermark: "CARRIED BY AIRMAIL COURIER",
                      pennedNote: "Carried across continents for",
                    };

  useEffect(() => {
    sounds.setStationForTheme(theme.id);
    const unsubscribe = sounds.subscribeStation((playing, currStation) => {
      setIsPlaying(playing);
      setStation(currStation);
    });
    return unsubscribe;
  }, [theme.id]);

  const handleTogglePlay = () => {
    const active = sounds.toggleRadio();
    setIsPlaying(active);
  };

  const handleNextStation = () => {
    sounds.nextStation();
    setStation(sounds.getCurrentStation());
  };

  const activeBadges = vintageBadges.filter((b) => selectedBadgeIds.includes(b.id));

  return (
    <div className="w-full max-w-4xl mx-auto my-3 select-none flex flex-col items-center relative">
      {/* ===================================================================== */}
      {/* 1. MID-CENTURY TABLETOP RADIO RECEIVER                                */}
      {/* ===================================================================== */}
      <div className="w-full relative z-30">
        <div
          className="w-full rounded-2xl px-4 sm:px-6 py-4 transition-colors duration-500 relative overflow-hidden"
          style={{
            background: theme.cabinetStyle,
            border: `1.5px solid ${theme.cabinetBorder}`,
            color: theme.cabinetText,
            boxShadow:
              "0 20px 40px -15px rgba(28, 25, 23, 0.32), inset 0 1px 0 rgba(255, 255, 255, 0.16)",
          }}
        >
          {/* Top Trim Row: Model Plate + Enamel Medallions */}
          <div className="flex items-center justify-between gap-3 pb-3 mb-3 border-b border-white/10">
            <div className="flex items-center gap-2">
              <Radio className="w-3.5 h-3.5 opacity-75" />
              <span className="text-[10px] font-cyber-mono tracking-[0.2em] uppercase opacity-80">
                {theme.modelLabel}
              </span>
            </div>

            {/* Enamel Medallion Pins */}
            {activeBadges.length > 0 && (
              <div className="flex items-center gap-1.5">
                {activeBadges.map((badge) => {
                  const isSelected = activeTooltip?.id === badge.id;
                  return (
                    <div key={badge.id} className="relative">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.94 }}
                        onClick={() => {
                          sounds.playPop();
                          setActiveTooltip(isSelected ? null : badge);
                        }}
                        className={`w-7 h-7 rounded-full border border-white/30 bg-gradient-to-br ${badge.color} text-white flex items-center justify-center shadow-sm cursor-pointer`}
                        title={`${badge.name} • ${badge.title}`}
                      >
                        <span className="text-xs leading-none">{badge.symbol}</span>
                      </motion.button>

                      <AnimatePresence>
                        {isSelected && (
                          <motion.div
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 5 }}
                            className="absolute z-50 bottom-full right-0 mb-2 w-48 p-3 bg-[#1C1917] border border-white/20 text-[#FAF7F2] rounded-xl text-center shadow-xl font-sans"
                          >
                            <span className="block text-[9px] font-cyber-mono uppercase tracking-wider text-[#D9A760]">
                              {badge.title}
                            </span>
                            <h6 className="text-xs font-semibold text-white my-0.5">{badge.name}</h6>
                            <p className="text-[10px] text-stone-300 leading-snug">
                              {badge.description}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Main Console Row: Speaker Grille | Analog Tuning Dial | Tactile Controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
            {/* Braun-inspired Perforated Speaker Grille */}
            <div
              className="hidden md:grid grid-cols-5 gap-1 p-2 rounded-xl bg-black/25 border border-white/10 shrink-0"
              aria-hidden="true"
            >
              {Array.from({ length: 15 }).map((_, i) => (
                <span key={i} className="w-1 h-1 rounded-full bg-white/25" />
              ))}
            </div>

            {/* Warm Backlit Analog Tuning Dial */}
            <div
              className="flex-1 rounded-xl px-3.5 py-2.5 relative overflow-hidden flex flex-col justify-between gap-1.5"
              style={{
                backgroundColor: theme.dialBg,
                border: `1px solid ${theme.dialBorder}`,
                color: theme.dialText,
                boxShadow: "inset 0 2px 8px rgba(0,0,0,0.65)",
              }}
            >
              {/* Frequency + Station Name */}
              <div className="flex items-center justify-between gap-2 relative z-10">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className={`w-2 h-2 rounded-full shrink-0 transition-all ${
                      isPlaying ? "animate-pulse" : "opacity-35"
                    }`}
                    style={{ backgroundColor: theme.needleColor }}
                  />
                  <span className="font-display-modern font-medium text-sm truncate">
                    {station.name}
                  </span>
                </div>
                <span className="font-cyber-mono text-[11px] opacity-85 shrink-0">
                  {station.frequency}
                </span>
              </div>

              {/* Scale Ticks + Gliding Needle */}
              <div className="relative h-3 flex items-center justify-between text-[8px] font-cyber-mono opacity-55 pt-1 border-t border-white/10">
                <span>88</span>
                <span>•</span>
                <span>94</span>
                <span>•</span>
                <span>98</span>
                <span>•</span>
                <span>104</span>
                <span>•</span>
                <span>108 MHz</span>

                <motion.div
                  className="absolute top-0 bottom-0 w-0.5 rounded-full pointer-events-none"
                  style={{ backgroundColor: theme.needleColor }}
                  animate={{
                    left: isPlaying ? ["22%", "64%", "42%", "78%", "32%"] : "48%",
                  }}
                  transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              </div>
            </div>

            {/* Tactile Play & Tune Controls */}
            <div className="flex items-center gap-2 shrink-0">
              <motion.button
                whileTap={{ scale: 0.96 }}
                onClick={handleTogglePlay}
                className="h-11 px-4 rounded-xl flex items-center justify-center gap-2 text-xs font-semibold tracking-wide transition-all cursor-pointer shadow-sm"
                style={{
                  backgroundColor: theme.playBtnBg,
                  color: theme.playBtnText,
                }}
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5 fill-current" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>{theme.playLabel}</span>
                  </>
                )}
              </motion.button>

              <motion.button
                whileTap={{ rotate: 45 }}
                onClick={handleNextStation}
                className="h-11 px-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
                title="Tune to next station"
              >
                <RotateCw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Tune</span>
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* 2. BRASS PAPER CLIPS HOLDING THE LETTER                               */}
      {/* ===================================================================== */}
      <div className="w-full relative h-4 pointer-events-none z-20 flex justify-between px-16 sm:px-28">
        <div className="w-5 h-6 -mt-1 rounded-b-md bg-gradient-to-b from-[#DFC07C] to-[#9E7B3B] border border-[#6E5220] shadow-sm" />
        <div className="w-5 h-6 -mt-1 rounded-b-md bg-gradient-to-b from-[#DFC07C] to-[#9E7B3B] border border-[#6E5220] shadow-sm" />
      </div>

      {/* ===================================================================== */}
      {/* 3. LETTERPRESS STATIONERY SHEET                                       */}
      {/* ===================================================================== */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.05 }}
        className={`w-[96%] mx-auto relative z-10 pt-8 pb-10 px-6 sm:px-12 md:px-14 rounded-2xl border overflow-visible ${
          letterStyle
            ? `${letterStyle.paperBg} ${letterStyle.paperClass}`
            : "aged-parchment border-amber-900/30 text-[#28160c]"
        }`}
        style={{
          boxShadow:
            "0 24px 48px -18px rgba(28, 25, 23, 0.24), 0 4px 12px -2px rgba(28, 25, 23, 0.08)",
        }}
      >
        {/* Top Letterhead Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-6 border-b border-current/15 relative z-10">
          <div className="flex items-center gap-2 opacity-75">
            <span className="text-base">{theme.crest}</span>
            <span className="text-[10px] tracking-[0.2em] uppercase font-cyber-mono font-medium">
              {theme.folioHeader}
            </span>
          </div>

          <div className="text-xs font-editorial-modern italic opacity-70">
            {theme.pennedNote} {name || "Beloved"}
          </div>
        </div>

        {/* Letter Content + Optional Mounted Photograph */}
        <div className="relative z-10">
          {image && (
            <div className="float-none md:float-right md:ml-7 mb-5 flex flex-col items-center relative">
              <div className="relative p-2.5 pb-6 bg-[#FAF8F3] border border-[#DCD3C4] rounded-sm shadow-lg max-w-[215px] w-full transform -rotate-1 hover:rotate-0 transition-transform duration-300">
                <div className="antique-photo-corner-tl" />
                <div className="antique-photo-corner-tr" />
                <div className="antique-photo-corner-bl" />
                <div className="antique-photo-corner-br" />

                <div className="w-full aspect-[4/3] overflow-hidden bg-stone-100 border border-stone-200">
                  <img
                    src={image}
                    alt="Keepsake photograph"
                    className="w-full h-full object-cover contrast-[1.03] sepia-[0.14]"
                  />
                </div>

                <p className="mt-2 text-center font-editorial-modern italic text-xs text-stone-600">
                  Preserved in memory
                </p>
              </div>
            </div>
          )}

          <div className="space-y-5">
            <h3 className="text-2xl sm:text-3xl font-display-modern font-medium tracking-tight">
              Dearest {name || "Beloved"},
            </h3>

            {letterText && (
              <p
                className={`whitespace-pre-wrap leading-relaxed ${
                  fontChoice === "serif"
                    ? "font-sculpted-serif text-sm sm:text-base leading-loose"
                    : fontChoice === "mono"
                      ? "font-cyber-mono text-sm leading-relaxed"
                      : fontChoice === "modern"
                        ? "font-sans-clean text-sm sm:text-base leading-relaxed"
                        : "font-editorial-modern text-base sm:text-lg leading-relaxed"
                }`}
                style={{ color: letterStyle?.textColor || "#26150b" }}
              >
                {letterText}
              </p>
            )}

            {message && (
              <div className="pt-4 border-t border-current/15 clear-both">
                <p className="font-editorial-modern italic text-base sm:text-lg">
                  {message}
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="clear-both" />

        {/* Subtle Watermark Footer */}
        <div className="mt-8 pt-4 border-t border-current/10 flex items-center justify-between text-[10px] font-cyber-mono uppercase tracking-[0.16em] opacity-55">
          <span>{theme.footerWatermark}</span>
          <span>{station.frequency}</span>
        </div>
      </motion.div>
    </div>
  );
}
