"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Upload,
  Copy,
  Check,
  ExternalLink,
  Eye,
  RefreshCw,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Lock,
  Mail,
  Feather,
  Award,
  User,
  Trash2,
} from "lucide-react";
import {
  envelopeStyles,
  letterStyles,
  vintageBadges,
  waxSeals,
  puzzles,
} from "@/lib/themes";
import { EnvelopeCard } from "@/components/EnvelopeCard";
import { RetroRadioLetter } from "@/components/RetroRadioLetter";
import { sounds } from "@/lib/audio";

const OCCASIONS = [
  "Twilight Aurora Folio (Ethereal)",
  "Royal Victorian Dispatch (1890)",
  "Midnight Constellation Folio",
  "Botanical Herbarium Keepsake (1912)",
  "Rustic Archival Keepsake (1884)",
  "Transatlantic Airmail (1924)",
  "1925 Art Deco Speakeasy (Jazz Age)",
  "1974 Golden Vinyl Hi-Fi (Analog Studio)",
  "Neo-Tokyo 2084 Quantum Folio (Cyberwave)",
  "Love & Timeless Devotion",
  "A Distant Remembrance",
  "Milestone & Anniversary",
];

const VINTAGE_PRESETS = [
  {
    title: "Twilight Aurora (Ethereal)",
    occasion: "Twilight Aurora Folio (Ethereal)",
    envelopeStyle: "twilight-aurora",
    letterStyle: "twilight-aurora",
    waxSealId: "aurora-rose-quartz",
    selectedBadges: ["guiding-star", "keeper-of-heart", "eternal-rose"],
    message:
      "Beneath the quiet twilight skies and shifting aurora ribbons, I sit thinking of the light you bring to every corner of my life.\n\nYou are the constellation I look for when the night grows still. Even in the silence between our words, know that you are cherished beyond all distance and measure.",
    ending: "Yours under the eternal canopy of starlight, always.",
    puzzleAnswer: "LUMINOUS",
    puzzleQuestion: "The celestial radiance of our connection:",
  },
  {
    title: "Royal Victorian (1890)",
    occasion: "Royal Victorian Dispatch (1890)",
    envelopeStyle: "victorian-gilded",
    letterStyle: "royal-decree",
    waxSealId: "burgundy-monogram",
    selectedBadges: ["keeper-of-heart", "eternal-rose", "secret-keeper"],
    message:
      "I compose this royal dispatch in honor of our enduring bond. In a world of fleeting moments, the dignity and warmth of your presence remains my greatest comfort.\n\nMay the waltz playing above and these handwritten words remind you of my steadfast devotion, sealed in perpetuity in the royal court of memory.",
    ending: "Ever with imperial respect and affection, yours faithfully.",
    puzzleAnswer: "DEVOTION",
    puzzleQuestion: "The royal promise between our hearts:",
  },
  {
    title: "Midnight Constellation",
    occasion: "Midnight Constellation Folio",
    envelopeStyle: "celestial-noir",
    letterStyle: "celestial-parchment",
    waxSealId: "midnight-navy",
    selectedBadges: ["guiding-star", "secret-keeper", "keeper-of-heart"],
    message:
      "If words could bridge the cosmic expanse tonight, these lines would carry the quiet glow of starlight directly to your window.\n\nYou have been my true north in the darkest skies. Remember, whenever the night feels vast, that under the same celestial sphere someone loves you with all their being.",
    ending: "Forever guided by your light across the ether,",
    puzzleAnswer: "STARS",
    puzzleQuestion: "What guides our journey across the night:",
  },
  {
    title: "Botanical Herbarium (1912)",
    occasion: "Botanical Herbarium Keepsake (1912)",
    envelopeStyle: "botanical-herbarium",
    letterStyle: "love-poem-folio",
    waxSealId: "forest-botanical",
    selectedBadges: ["eternal-rose", "keeper-of-heart", "secret-keeper"],
    message:
      "Among all the rare blooms gathered in the gardens of memory, your friendship is the one that never withers.\n\nLike pressed petals preserved between the pages of an antique folio, every shared laugh and quiet kindness remains as vibrant as the day it was given.",
    ending: "With timeless tenderness and fond remembrance,",
    puzzleAnswer: "ROSE",
    puzzleQuestion: "The wild blossom preserved in our memories:",
  },
  {
    title: "Rustic Parchment (1884)",
    occasion: "Rustic Archival Keepsake (1884)",
    envelopeStyle: "parchment-twine",
    letterStyle: "aged-parchment",
    waxSealId: "terracotta-wax",
    selectedBadges: ["keeper-of-heart", "secret-keeper", "first-class-love"],
    message:
      "I write these lines by the hearth fire after a long journey across the miles.\n\nNo distance or passing year can dim the gratitude I hold for you. You have been a steady anchor and an open heart, and my thoughts return to you as surely as dawn follows dusk.",
    ending: "Yours across every frontier, always.",
    puzzleAnswer: "ALWAYS",
    puzzleQuestion: "The enduring promise between our hearts:",
  },
  {
    title: "Transatlantic Airmail (1924)",
    occasion: "Transatlantic Airmail (1924)",
    envelopeStyle: "vintage-airmail",
    letterStyle: "aged-parchment",
    waxSealId: "burgundy-monogram",
    selectedBadges: ["first-class-love", "keeper-of-heart", "guiding-star"],
    message:
      "Carried across the ocean on the wings of the morning post, this letter arrives with all the speed the airmail service allows.\n\nThough continents and seas lie between us, every note on this shortwave frequency carries my warmest thoughts directly to you.",
    ending: "Dispatched with first-class priority and fondness,",
    puzzleAnswer: "YOU",
    puzzleQuestion: "The destination of all my fondest thoughts:",
  },
  {
    title: "1925 Art Deco Speakeasy",
    occasion: "1925 Art Deco Speakeasy (Jazz Age)",
    envelopeStyle: "art-deco-noir",
    letterStyle: "art-deco-gold",
    waxSealId: "deco-emerald",
    selectedBadges: ["jazz-age-feather", "keeper-of-heart", "secret-keeper"],
    message:
      "Amidst the clinking crystal glasses and the sweet horn melody echoing through the speakeasy lounge, my thoughts slip away to you.\n\nYou bring a rare brilliance to every room you enter, and no amount of champagne or jazz waltz can outshine the joy of your laughter.",
    ending: "Yours in the glittering rhythm of the jazz age,",
    puzzleAnswer: "GATSBY",
    puzzleQuestion: "The golden spirit of the Roaring Twenties:",
  },
  {
    title: "1974 Golden Vinyl Hi-Fi",
    occasion: "1974 Golden Vinyl Hi-Fi (Analog Studio)",
    envelopeStyle: "retro-vinyl-gold",
    letterStyle: "vintage-liner-notes",
    waxSealId: "amber-vinyl-wax",
    selectedBadges: ["golden-vinyl", "keeper-of-heart", "secret-keeper"],
    message:
      "Recorded in warm analog fidelity and pressed onto virgin vinyl, these words were written to the gentle crackle of a turntable spinning at 33 RPM.\n\nLike the timeless soul records we return to when evening falls, your companionship is the warmth that makes life sound so completely right.",
    ending: "Cut straight to tape with everlasting affection,",
    puzzleAnswer: "HARMONY",
    puzzleQuestion: "The warm chord that binds our hearts:",
  },
  {
    title: "Neo-Tokyo 2084 Cyberwave",
    occasion: "Neo-Tokyo 2084 Quantum Folio (Cyberwave)",
    envelopeStyle: "cyber-holo-foil",
    letterStyle: "cyber-datapad",
    waxSealId: "neon-cyber-core",
    selectedBadges: ["cyber-core", "guiding-star", "secret-keeper"],
    message:
      "Transmitted via encrypted quantum relay across the rain-slicked towers of Neo-Tokyo, this data-packet carries an indelible memory core.\n\nNo neural interference or distance in cyberspace can overwrite the resonance of our connection. You remain my constant coordinate in an infinite digital sky.",
    ending: "Connected through every dimension, in sync forever.",
    puzzleAnswer: "NEXUS",
    puzzleQuestion: "The encrypted link between our memories:",
  },
];

const STEPS = [
  { id: "recipient", num: "01", label: "Recipient", icon: User },
  { id: "letter", num: "02", label: "Stationery", icon: Feather },
  { id: "envelope", num: "03", label: "Envelope", icon: Mail },
  { id: "badges", num: "04", label: "Badges & Seal", icon: Award },
  { id: "lock", num: "05", label: "Cipher Lock", icon: Lock },
] as const;

export default function CreatePage() {
  const [name, setName] = useState("Eleanor");
  const [occasion, setOccasion] = useState(OCCASIONS[0]);
  const [envelopeStyle, setEnvelopeStyle] = useState("twilight-aurora");
  const [letterStyle, setLetterStyle] = useState("twilight-aurora");
  const [waxSealId, setWaxSealId] = useState("aurora-rose-quartz");
  const [selectedBadges, setSelectedBadges] = useState<string[]>([
    "guiding-star",
    "keeper-of-heart",
    "eternal-rose",
  ]);
  const [puzzle, setPuzzle] = useState("memory");
  const [puzzleQuestion, setPuzzleQuestion] = useState("The celestial radiance of our connection:");
  const [puzzleAnswer, setPuzzleAnswer] = useState("LUMINOUS");
  const [letterText, setLetterText] = useState(VINTAGE_PRESETS[0].message);
  const [fontChoice, setFontChoice] = useState<"modern" | "editorial" | "serif" | "mono">("modern");
  const [message, setMessage] = useState(VINTAGE_PRESETS[0].ending);
  const [image, setImage] = useState<string | null>(null);

  const [activeStep, setActiveStep] = useState<
    "recipient" | "letter" | "envelope" | "badges" | "lock"
  >("recipient");
  const [previewTab, setPreviewTab] = useState<"envelope" | "letter">("letter");
  const [publishing, setPublishing] = useState(false);
  const [publishedUrl, setPublishedUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const currentEnvelope =
    envelopeStyles.find((e) => e.id === envelopeStyle) || envelopeStyles[0];
  const currentLetter = letterStyles.find((l) => l.id === letterStyle) || letterStyles[0];

  const handleApplyPreset = (preset: (typeof VINTAGE_PRESETS)[0]) => {
    sounds.playPop();
    setLetterText(preset.message);
    setMessage(preset.ending);
    if (preset.puzzleAnswer) setPuzzleAnswer(preset.puzzleAnswer);
    if (preset.puzzleQuestion) setPuzzleQuestion(preset.puzzleQuestion);
    if (preset.occasion) setOccasion(preset.occasion);
    if (preset.envelopeStyle) setEnvelopeStyle(preset.envelopeStyle);
    if (preset.letterStyle) setLetterStyle(preset.letterStyle);
    if (preset.waxSealId) setWaxSealId(preset.waxSealId);
    if (preset.selectedBadges) setSelectedBadges(preset.selectedBadges);
  };

  const handleToggleBadge = (badgeId: string) => {
    sounds.playPop();
    setSelectedBadges((prev) =>
      prev.includes(badgeId) ? prev.filter((id) => id !== badgeId) : [...prev, badgeId]
    );
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      sounds.playPop();
      const reader = new FileReader();
      reader.onloadend = () => {
        const img = new window.Image();
        img.onload = () => {
          const canvas = document.createElement("canvas");
          const MAX_WIDTH = 600;
          const scaleSize = Math.min(1, MAX_WIDTH / img.width);
          canvas.width = img.width * scaleSize;
          canvas.height = img.height * scaleSize;

          const ctx = canvas.getContext("2d");
          if (ctx) {
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            const compressedBase64 = canvas.toDataURL("image/jpeg", 0.6);
            setImage(compressedBase64);
          }
        };
        img.src = reader.result as string;
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePublish = async () => {
    if (!name.trim()) {
      alert("Please enter the recipient's name.");
      return;
    }
    if (!letterText.trim() && !image) {
      alert("Please compose a letter or attach an archival photograph.");
      return;
    }

    sounds.playPop();
    setPublishing(true);

    const letterState = {
      name,
      occasion,
      theme: "linen-natural",
      envelopeStyle,
      letterStyle,
      waxSeal: waxSealId,
      selectedBadges,
      puzzle,
      puzzleQuestion: puzzle === "unscramble" ? puzzleQuestion : undefined,
      puzzleAnswer: puzzle === "unscramble" ? puzzleAnswer : undefined,
      letterText,
      fontChoice,
      message,
      image,
    };

    if (typeof window !== "undefined") {
      try {
        localStorage.setItem("little_gift_preview", JSON.stringify(letterState));
      } catch (e) {
        console.warn("Could not save to localStorage", e);
      }
    }

    let fallbackHash = "";
    try {
      const jsonStr = JSON.stringify(letterState);
      fallbackHash = btoa(encodeURIComponent(jsonStr));
    } catch {}

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3500);

    try {
      const response = await fetch("https://bytebin.lucko.me/post", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(letterState),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);
      if (!response.ok) throw new Error("Failed to post to bytebin");

      const data = await response.json();
      const url = `${window.location.origin}/to/${data.key}`;
      setPublishedUrl(url);
      sounds.playVictoryFanfare();
    } catch (error) {
      clearTimeout(timeoutId);
      console.warn("Bytebin upload failed or timed out, using URL hash fallback:", error);
      const url = `${window.location.origin}/to/preview#data=${fallbackHash}`;
      setPublishedUrl(url);
      sounds.playVictoryFanfare();
    } finally {
      setPublishing(false);
    }
  };

  const copyToClipboard = async () => {
    if (!publishedUrl) return;
    sounds.playPop();
    try {
      await navigator.clipboard.writeText(publishedUrl);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = publishedUrl;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen atelier-studio-bg text-[#faf8ff] relative overflow-x-hidden">
      {/* Subtle Starlight Texture */}
      <div className="fixed inset-0 paper-texture pointer-events-none opacity-25 z-0" />

      {/* Top Frosted Glass Header */}
      <header className="relative z-20 border-b border-white/10 bg-[#0e0b1d]/70 backdrop-blur-xl sticky top-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#e879a9] via-[#c084fc] to-[#f5c7a9] text-[#130d1e] flex items-center justify-center shadow-[0_4px_20px_rgba(232,121,169,0.35)] text-base">
              ✦
            </div>
            <div>
              <div className="flex items-center gap-2.5">
                <h1 className="text-base sm:text-lg font-vintage-serif tracking-[0.22em] text-white font-bold">
                  KEEPSAKE
                </h1>
                <span className="hidden sm:inline-block text-[10px] tracking-[0.16em] uppercase text-[#f5c7a9] bg-white/10 border border-white/15 px-2.5 py-0.5 rounded-full font-semibold">
                  Aurora Studio
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.06] border border-white/15 text-xs text-[#dfd9ee] font-medium">
              <span
                className="w-2.5 h-2.5 rounded-full border border-white/30"
                style={{ backgroundColor: currentEnvelope.accent }}
              />
              <span className="truncate max-w-[170px]">{currentEnvelope.name}</span>
            </div>

            <a
              href="/to/demo"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-full text-xs font-semibold bg-gradient-to-r from-[#e879a9] to-[#f5c7a9] text-[#130d1e] hover:brightness-110 transition-all flex items-center gap-2 cursor-pointer shadow-[0_6px_20px_rgba(232,121,169,0.28)]"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>View Sample</span>
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 relative z-10 space-y-6">
        {/* Quick-Start Era Presets Strip */}
        <section className="space-y-2">
          <div className="flex items-center justify-between px-1">
            <span className="text-[11px] uppercase tracking-[0.18em] text-[#f5c7a9] font-bold flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#e879a9]" />
              Quick-Start Themes
            </span>
            <span className="text-xs text-[#b5add0] hidden sm:inline">
              Instantly configures stationery, envelope, wax seal &amp; radio frequency
            </span>
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-1.5">
            {VINTAGE_PRESETS.map((preset, i) => {
              const isMatch =
                envelopeStyle === preset.envelopeStyle && letterStyle === preset.letterStyle;
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => handleApplyPreset(preset)}
                  className={`px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap border transition-all cursor-pointer shrink-0 ${
                    isMatch
                      ? "bg-gradient-to-r from-[#e879a9] to-[#f5c7a9] text-[#130d1e] border-transparent shadow-[0_6px_20px_rgba(232,121,169,0.3)]"
                      : "bg-white/[0.06] text-[#dfd9ee] border-white/15 hover:bg-white/[0.12] hover:border-white/30"
                  }`}
                >
                  {preset.title}
                </button>
              );
            })}
          </div>
        </section>

        {/* Main 2-Column Studio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT: Frosted Glass Composer */}
          <div className="lg:col-span-7 atelier-vellum rounded-3xl p-5 sm:p-8 space-y-7 text-[#faf8ff]">
            {/* Step Progress Rail */}
            <nav className="grid grid-cols-5 gap-1.5 p-1.5 bg-black/25 rounded-2xl border border-white/10">
              {STEPS.map((step) => {
                const Icon = step.icon;
                const isActive = activeStep === step.id;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => {
                      sounds.playPop();
                      setActiveStep(step.id);
                    }}
                    className={`flex flex-col sm:flex-row items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      isActive
                        ? "bg-gradient-to-r from-[#e879a9]/25 to-[#8b6eff]/25 text-white border border-[#e879a9]/40 shadow-sm"
                        : "text-[#b5add0] hover:text-white hover:bg-white/[0.05]"
                    }`}
                  >
                    <Icon className={`w-3.5 h-3.5 ${isActive ? "text-[#f5c7a9]" : "opacity-65"}`} />
                    <span className="hidden md:inline truncate">{step.label}</span>
                    <span className="md:hidden text-[11px]">{step.num}</span>
                  </button>
                );
              })}
            </nav>

            {/* STEP 1: RECIPIENT */}
            {activeStep === "recipient" && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs uppercase tracking-[0.14em] font-bold text-[#f5c7a9]">
                      Recipient Name
                    </label>
                    <span className="text-xs text-[#b5add0]">
                      Shown on envelope &amp; salutation
                    </span>
                  </div>
                  <input
                    type="text"
                    className="w-full px-4 py-3.5 rounded-2xl border border-white/15 focus:border-[#00f0ff] focus:ring-2 focus:ring-[#00f0ff]/25 bg-white/[0.06] text-white placeholder-white/30 font-display-modern font-bold text-2xl sm:text-3xl outline-none transition-all"
                    placeholder="e.g. Eleanor, Julian, My Beloved"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div className="space-y-2.5">
                  <label className="block text-xs uppercase tracking-[0.14em] font-bold text-[#f5c7a9]">
                    Classification / Occasion
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {OCCASIONS.map((occ) => {
                      const selected = occasion === occ;
                      return (
                        <button
                          key={occ}
                          type="button"
                          onClick={() => {
                            sounds.playPop();
                            setOccasion(occ);
                          }}
                          className={`px-3.5 py-2 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                            selected
                              ? "bg-gradient-to-r from-[#e879a9] to-[#f5c7a9] text-[#130d1e] border-transparent font-semibold shadow-sm"
                              : "bg-white/[0.05] text-[#dfd9ee] border-white/15 hover:border-white/35"
                          }`}
                        >
                          {occ}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      sounds.playPop();
                      setActiveStep("letter");
                    }}
                    className="w-full py-3.5 px-6 bg-gradient-to-r from-[#e879a9] via-[#c084fc] to-[#8b6eff] hover:brightness-110 text-white rounded-2xl text-xs uppercase tracking-[0.16em] font-bold shadow-[0_10px_30px_rgba(139,110,255,0.3)] transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Continue to Stationery &amp; Prose</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 2: STATIONERY & PROSE */}
            {activeStep === "letter" && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                {/* Stationery Paper Picker */}
                <div className="space-y-2.5">
                  <label className="text-xs uppercase tracking-[0.14em] font-bold text-[#f5c7a9] block">
                    Stationery Paper ({letterStyles.length} Styles)
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {letterStyles.map((style) => {
                      const isSelected = letterStyle === style.id;
                      const isDarkPaper =
                        style.id === "celestial-parchment" ||
                        style.id === "art-deco-gold" ||
                        style.id === "cyber-datapad";
                      return (
                        <button
                          key={style.id}
                          type="button"
                          onClick={() => {
                            sounds.playPop();
                            setLetterStyle(style.id);
                          }}
                          className={`p-3 rounded-2xl border text-left cursor-pointer transition-all flex items-center gap-3 ${
                            isSelected
                              ? "border-[#e879a9] bg-[#e879a9]/15 ring-1 ring-[#e879a9]/35 shadow-sm"
                              : "border-white/12 bg-white/[0.04] hover:border-white/30"
                          }`}
                        >
                          <div
                            className={`w-10 h-10 rounded-xl border flex items-center justify-center text-lg shrink-0 ${
                              isDarkPaper
                                ? "bg-[#161b26] border-amber-400/40 text-amber-200"
                                : "bg-[#f6eedb] border-[#d6c6ac] text-[#26170e]"
                            }`}
                          >
                            {style.crest}
                          </div>
                          <div className="min-w-0">
                            <h4 className="text-xs font-bold text-white truncate">
                              {style.name}
                            </h4>
                            <p className="text-[11px] text-[#b5add0] line-clamp-1">
                              {style.tagline}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Script Choice */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10">
                  <span className="text-xs uppercase tracking-[0.14em] font-bold text-[#f5c7a9]">
                    Typography Aesthetic
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { id: "modern", label: "Display Modern" },
                      { id: "editorial", label: "Chic Editorial" },
                      { id: "mono", label: "Digital Mono" },
                      { id: "serif", label: "Sculpted Serif" },
                    ].map((font) => (
                      <button
                        key={font.id}
                        type="button"
                        onClick={() => {
                          sounds.playPop();
                          setFontChoice(font.id as "modern" | "editorial" | "serif" | "mono");
                        }}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                          fontChoice === font.id
                            ? "bg-gradient-to-r from-[#00f0ff] to-[#ff2d8d] text-[#090915] font-bold border-transparent shadow-[0_4px_15px_rgba(0,240,255,0.3)]"
                            : "bg-white/[0.05] text-[#dfd9ee] border-white/15 hover:border-white/35"
                        }`}
                      >
                        {font.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Letter Body */}
                <div>
                  <textarea
                    rows={7}
                    className={`w-full p-5 rounded-2xl border border-white/15 focus:border-[#00f0ff] focus:ring-2 focus:ring-[#00f0ff]/25 bg-white/[0.06] text-white placeholder-white/30 outline-none transition-all leading-relaxed ${
                      fontChoice === "serif"
                        ? "font-sculpted-serif text-lg"
                        : fontChoice === "mono"
                        ? "font-cyber-mono text-base"
                        : fontChoice === "editorial"
                        ? "font-editorial-modern text-lg"
                        : "font-display-modern font-medium text-xl"
                    }`}
                    placeholder="In the stillness of this evening, I write to you..."
                    value={letterText}
                    onChange={(e) => setLetterText(e.target.value)}
                  />
                </div>

                {/* Photo Attachment & Valediction */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="block text-xs uppercase tracking-[0.14em] font-bold text-[#f5c7a9]">
                      Polaroid Photograph
                    </label>
                    <div className="flex items-center gap-3">
                      <label className="flex-1 cursor-pointer px-4 py-2.5 rounded-2xl border border-dashed border-white/25 hover:border-[#e879a9] bg-white/[0.05] text-xs font-semibold text-white flex items-center justify-center gap-2 transition-colors">
                        <Upload className="w-3.5 h-3.5 text-[#f5c7a9]" />
                        <span>{image ? "Replace Photo" : "Attach Photo"}</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={handleImageUpload}
                        />
                      </label>

                      {image && (
                        <div className="flex items-center gap-2">
                          <div className="w-10 h-10 rounded-xl overflow-hidden border border-white/25 bg-white p-0.5 shadow-xs">
                            <img
                              src={image}
                              alt="Preview"
                              className="w-full h-full object-cover rounded-lg"
                            />
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              sounds.playPop();
                              setImage(null);
                            }}
                            className="p-2 rounded-xl text-[#e879a9] hover:bg-[#e879a9]/15 transition-colors cursor-pointer"
                            title="Remove photograph"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs uppercase tracking-[0.14em] font-bold text-[#f5c7a9]">
                      Valediction / P.S.
                    </label>
                    <input
                      type="text"
                      className="w-full px-3.5 py-2.5 rounded-2xl border border-white/15 focus:border-[#00f0ff] bg-white/[0.06] text-white font-display-modern font-semibold text-lg outline-none transition-all"
                      placeholder="Yours always..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    />
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      sounds.playPop();
                      setActiveStep("recipient");
                    }}
                    className="px-4 py-3.5 rounded-2xl border border-white/15 text-[#dfd9ee] hover:bg-white/10 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      sounds.playPop();
                      setActiveStep("envelope");
                    }}
                    className="flex-1 py-3.5 px-6 bg-gradient-to-r from-[#e879a9] via-[#c084fc] to-[#8b6eff] hover:brightness-110 text-white rounded-2xl text-xs uppercase tracking-[0.16em] font-bold shadow-[0_10px_30px_rgba(139,110,255,0.3)] transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Choose Envelope</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 3: ENVELOPE STYLES */}
            {activeStep === "envelope" && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div className="space-y-2.5">
                  <label className="block text-xs uppercase tracking-[0.14em] font-bold text-[#f5c7a9]">
                    Envelope Architecture ({envelopeStyles.length} Editions)
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {envelopeStyles.map((env) => {
                      const isSelected = envelopeStyle === env.id;
                      return (
                        <button
                          key={env.id}
                          type="button"
                          onClick={() => {
                            sounds.playPop();
                            setEnvelopeStyle(env.id);
                          }}
                          className={`p-4 rounded-2xl border text-left cursor-pointer transition-all flex flex-col justify-between gap-2 relative overflow-hidden ${
                            isSelected
                              ? "border-[#e879a9] bg-[#e879a9]/15 ring-1 ring-[#e879a9]/35 shadow-sm"
                              : "border-white/12 bg-white/[0.04] hover:border-white/30"
                          }`}
                        >
                          <div
                            className="absolute top-0 left-0 bottom-0 w-1.5"
                            style={{ backgroundColor: env.accent }}
                          />
                          <div className="flex items-center justify-between gap-2 pl-2">
                            <span className="text-xs font-bold text-white">
                              {env.name}
                            </span>
                            <span className="text-[10px] uppercase tracking-wider text-[#f5c7a9] bg-white/10 px-2 py-0.5 rounded-full border border-white/10 shrink-0">
                              {env.era}
                            </span>
                          </div>
                          <p className="text-[11px] text-[#b5add0] leading-snug pl-2">
                            {env.tagline}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      sounds.playPop();
                      setActiveStep("letter");
                    }}
                    className="px-4 py-3.5 rounded-2xl border border-white/15 text-[#dfd9ee] hover:bg-white/10 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      sounds.playPop();
                      setActiveStep("badges");
                    }}
                    className="flex-1 py-3.5 px-6 bg-gradient-to-r from-[#e879a9] via-[#c084fc] to-[#8b6eff] hover:brightness-110 text-white rounded-2xl text-xs uppercase tracking-[0.16em] font-bold shadow-[0_10px_30px_rgba(139,110,255,0.3)] transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Badges &amp; Wax Seal</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 4: RADIO BADGES & WAX SEAL */}
            {activeStep === "badges" && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs uppercase tracking-[0.14em] font-bold text-[#f5c7a9]">
                      Enamel Badges (Pinned to Radio)
                    </label>
                    <span className="text-xs font-semibold text-[#e879a9]">
                      {selectedBadges.length} selected
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {vintageBadges.map((badge) => {
                      const isSelected = selectedBadges.includes(badge.id);
                      return (
                        <button
                          key={badge.id}
                          type="button"
                          onClick={() => handleToggleBadge(badge.id)}
                          className={`p-3 rounded-2xl border text-left cursor-pointer transition-all flex items-center gap-3 ${
                            isSelected
                              ? "border-[#e879a9] bg-[#e879a9]/15 shadow-xs"
                              : "border-white/12 bg-white/[0.04] opacity-70 hover:opacity-100 hover:border-white/30"
                          }`}
                        >
                          <div
                            className={`w-9 h-9 rounded-full bg-gradient-to-br ${badge.color} flex items-center justify-center text-sm text-white shadow-sm border shrink-0`}
                          >
                            <span>{badge.symbol}</span>
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-1">
                              <h4 className="text-xs font-bold text-white truncate">
                                {badge.name}
                              </h4>
                              {isSelected && (
                                <Check className="w-3.5 h-3.5 text-[#f5c7a9] shrink-0" />
                              )}
                            </div>
                            <p className="text-[11px] text-[#b5add0] truncate">{badge.title}</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2.5 pt-3 border-t border-white/10">
                  <label className="block text-xs uppercase tracking-[0.14em] font-bold text-[#f5c7a9]">
                    Molten Wax Signet
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {waxSeals.map((seal) => {
                      const isSelected = waxSealId === seal.id;
                      return (
                        <button
                          key={seal.id}
                          type="button"
                          onClick={() => {
                            sounds.playPop();
                            setWaxSealId(seal.id);
                          }}
                          className={`p-3 rounded-2xl border cursor-pointer transition-all flex flex-col items-center text-center gap-2 ${
                            isSelected
                              ? "border-[#e879a9] bg-[#e879a9]/15 ring-1 ring-[#e879a9]/35 shadow-xs"
                              : "border-white/12 bg-white/[0.04] hover:border-white/30"
                          }`}
                        >
                          <div
                            className={`w-9 h-9 rounded-full bg-gradient-to-br ${seal.color} flex items-center justify-center text-sm text-amber-100 border border-white/20 shadow-sm`}
                          >
                            {seal.symbol}
                          </div>
                          <span className="text-[11px] font-semibold text-white leading-tight">
                            {seal.name}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      sounds.playPop();
                      setActiveStep("envelope");
                    }}
                    className="px-4 py-3.5 rounded-2xl border border-white/15 text-[#dfd9ee] hover:bg-white/10 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      sounds.playPop();
                      setActiveStep("lock");
                    }}
                    className="flex-1 py-3.5 px-6 bg-gradient-to-r from-[#e879a9] via-[#c084fc] to-[#8b6eff] hover:brightness-110 text-white rounded-2xl text-xs uppercase tracking-[0.16em] font-bold shadow-[0_10px_30px_rgba(139,110,255,0.3)] transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Configure Cipher Lock</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 5: PUZZLE LOCK & PUBLISH */}
            {activeStep === "lock" && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div className="space-y-2.5">
                  <label className="block text-xs uppercase tracking-[0.14em] font-bold text-[#f5c7a9]">
                    Archival Lock Mechanism
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {puzzles.map((p) => {
                      const isSelected = puzzle === p.id;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => {
                            sounds.playPop();
                            setPuzzle(p.id);
                          }}
                          className={`p-4 rounded-2xl border text-left cursor-pointer transition-all flex flex-col gap-1.5 ${
                            isSelected
                              ? "border-[#e879a9] bg-[#e879a9]/15 ring-1 ring-[#e879a9]/35 shadow-sm"
                              : "border-white/12 bg-white/[0.04] hover:border-white/30"
                          }`}
                        >
                          <span className="text-[10px] tracking-wider uppercase font-bold text-[#f5c7a9]">
                            {p.category}
                          </span>
                          <h4 className="text-xs font-bold text-white">{p.name}</h4>
                          <p className="text-[11px] text-[#b5add0] leading-snug">
                            {p.description}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {puzzle === "unscramble" && (
                  <div className="p-4 rounded-2xl bg-white/[0.05] border border-white/15 space-y-3">
                    <div className="space-y-1">
                      <label className="block text-[11px] uppercase tracking-wider font-bold text-[#f5c7a9]">
                        Inscribed Clue Prompt
                      </label>
                      <input
                        type="text"
                        className="w-full px-3.5 py-2 rounded-xl border border-white/15 bg-black/25 text-white text-xs outline-none focus:border-[#e879a9]"
                        placeholder="e.g. The eternal promise between our hearts:"
                        value={puzzleQuestion}
                        onChange={(e) => setPuzzleQuestion(e.target.value)}
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-[11px] uppercase tracking-wider font-bold text-[#f5c7a9]">
                        Cipher Key Solution (A-Z)
                      </label>
                      <input
                        type="text"
                        maxLength={10}
                        className="w-full px-3.5 py-2 rounded-xl border border-white/15 bg-black/25 text-white text-xs font-mono tracking-widest uppercase outline-none focus:border-[#e879a9] font-bold"
                        placeholder="e.g. ALWAYS"
                        value={puzzleAnswer}
                        onChange={(e) =>
                          setPuzzleAnswer(e.target.value.toUpperCase().replace(/[^A-Z]/g, ""))
                        }
                      />
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      sounds.playPop();
                      setActiveStep("badges");
                    }}
                    className="px-4 py-4 rounded-2xl border border-white/15 text-[#dfd9ee] hover:bg-white/10 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back</span>
                  </button>

                  <button
                    disabled={publishing}
                    onClick={handlePublish}
                    className="flex-1 py-4 px-6 rounded-2xl bg-gradient-to-r from-[#e879a9] to-[#f5c7a9] hover:brightness-110 text-[#130d1e] text-xs uppercase tracking-[0.18em] font-bold shadow-[0_12px_35px_rgba(232,121,169,0.35)] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {publishing ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>Sealing in Molten Wax...</span>
                      </>
                    ) : (
                      <span>Seal Letter &amp; Create Share Link</span>
                    )}
                  </button>
                </div>
              </motion.div>
            )}

            {/* Generated Link Box */}
            {publishedUrl && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-5 rounded-2xl bg-white/[0.08] border border-[#e879a9]/50 space-y-3.5 shadow-lg"
              >
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#f5c7a9]">
                  <span>✦ Letter Sealed &amp; Ready</span>
                  <span className="text-[11px] bg-white/10 text-white px-2.5 py-0.5 rounded-full border border-white/15">
                    Shareable Link
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    readOnly
                    value={publishedUrl}
                    className="flex-1 px-3.5 py-2.5 rounded-xl border border-white/15 bg-black/30 text-xs text-white font-mono outline-none"
                  />
                  <button
                    onClick={copyToClipboard}
                    className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#e879a9] to-[#f5c7a9] text-[#130d1e] text-xs tracking-wider uppercase font-bold flex items-center gap-1.5 transition-all cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? "Copied" : "Copy"}</span>
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs font-semibold">
                  <a
                    href={publishedUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#f5c7a9] hover:underline flex items-center gap-1.5"
                  >
                    <span>Open Recipient Experience</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <a
                    href={`https://api.whatsapp.com/send?text=${encodeURIComponent(
                      `A private correspondence has been sealed for your eyes: ${publishedUrl}`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3.5 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 hover:bg-emerald-500/30 font-semibold transition-colors"
                  >
                    Share via WhatsApp 💬
                  </a>
                </div>
              </motion.div>
            )}
          </div>

          {/* RIGHT: Frosted Aurora Preview Stage */}
          <div className="lg:col-span-5 lg:sticky lg:top-22 space-y-3">
            <div className="flex items-center justify-between px-1">
              <span className="text-[11px] tracking-[0.18em] uppercase font-bold text-[#f5c7a9]">
                Live Studio Preview
              </span>

              <div className="flex items-center gap-1 p-1 bg-white/[0.06] rounded-full border border-white/15 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    sounds.playPop();
                    setPreviewTab("envelope");
                  }}
                  className={`px-3.5 py-1 rounded-full transition-all cursor-pointer font-semibold ${
                    previewTab === "envelope"
                      ? "bg-gradient-to-r from-[#e879a9] to-[#f5c7a9] text-[#130d1e]"
                      : "text-[#cfc8e4] hover:text-white"
                  }`}
                >
                  Envelope
                </button>
                <button
                  type="button"
                  onClick={() => {
                    sounds.playPop();
                    setPreviewTab("letter");
                  }}
                  className={`px-3.5 py-1 rounded-full transition-all cursor-pointer font-semibold ${
                    previewTab === "letter"
                      ? "bg-gradient-to-r from-[#e879a9] to-[#f5c7a9] text-[#130d1e]"
                      : "text-[#cfc8e4] hover:text-white"
                  }`}
                >
                  Radio &amp; Letter
                </button>
              </div>
            </div>

            {/* Frosted Twilight Preview Canvas */}
            <div className="w-full rounded-3xl p-4 sm:p-6 flex flex-col items-center justify-center min-h-[460px] border border-white/15 shadow-2xl relative overflow-hidden dark-parchment-desk">
              {previewTab === "envelope" ? (
                <div className="relative z-10 w-full flex flex-col items-center">
                  <EnvelopeCard
                    name={name}
                    envelopeStyle={envelopeStyle}
                    waxSealId={waxSealId}
                    isOpen={false}
                    interactive={false}
                    previewMode={true}
                  />
                  <div className="mt-5 text-center space-y-1 max-w-xs bg-white/[0.08] backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/15">
                    <span className="text-[11px] uppercase tracking-[0.15em] text-[#f5c7a9] font-bold block">
                      {currentEnvelope.name}
                    </span>
                    <p className="text-xs text-[#dfd9ee] font-vintage-body italic">
                      {currentEnvelope.tagline}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="relative z-10 w-full">
                  <RetroRadioLetter
                    name={name}
                    letterText={letterText}
                    fontChoice={fontChoice}
                    message={message}
                    image={image}
                    letterStyle={currentLetter}
                    envelopeStyle={envelopeStyle}
                    selectedBadgeIds={selectedBadges}
                    interactive={true}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
