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
    title: "Royal Victorian (1890)",
    occasion: "Royal Victorian Dispatch (1890)",
    envelopeStyle: "victorian-gilded",
    letterStyle: "royal-decree",
    waxSealId: "burgundy-monogram",
    selectedBadges: ["keeper-of-heart", "eternal-rose", "secret-keeper"],
    message:
      "Dearest Eleanor,\n\nI compose this royal dispatch in honor of our enduring bond. In a world of fleeting moments, the dignity and warmth of your presence remains my greatest comfort.\n\nMay the waltz playing above and these handwritten words remind you of my steadfast devotion, sealed in perpetuity in the royal court of memory.",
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
  { id: "badges", num: "04", label: "Seals & Badges", icon: Award },
  { id: "lock", num: "05", label: "Cipher Lock", icon: Lock },
] as const;

export default function CreatePage() {
  const [name, setName] = useState("Eleanor");
  const [occasion, setOccasion] = useState(OCCASIONS[0]);
  const [envelopeStyle, setEnvelopeStyle] = useState("victorian-gilded");
  const [letterStyle, setLetterStyle] = useState("royal-decree");
  const [waxSealId, setWaxSealId] = useState("burgundy-monogram");
  const [selectedBadges, setSelectedBadges] = useState<string[]>([
    "keeper-of-heart",
    "eternal-rose",
    "secret-keeper",
  ]);
  const [puzzle, setPuzzle] = useState("memory");
  const [puzzleQuestion, setPuzzleQuestion] = useState("The royal promise between our hearts:");
  const [puzzleAnswer, setPuzzleAnswer] = useState("DEVOTION");
  const [letterText, setLetterText] = useState(VINTAGE_PRESETS[0].message);
  const [fontChoice, setFontChoice] = useState<"calligraphy" | "script" | "serif">("calligraphy");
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

    try {
      const response = await fetch("https://bytebin.lucko.me/post", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(letterState),
      });

      if (!response.ok) throw new Error("Failed to post to bytebin");

      const data = await response.json();
      const url = `${window.location.origin}/to/${data.key}`;
      setPublishedUrl(url);
      sounds.playVictoryFanfare();
    } catch (error) {
      console.warn("Bytebin upload failed, using URL hash fallback:", error);
      const url = `${window.location.origin}/to/preview#data=${fallbackHash}`;
      setPublishedUrl(url);
      sounds.playVictoryFanfare();
    } finally {
      setPublishing(false);
    }
  };

  const copyToClipboard = () => {
    if (!publishedUrl) return;
    sounds.playPop();
    navigator.clipboard.writeText(publishedUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen atelier-studio-bg text-[#f5efe6] relative overflow-x-hidden">
      {/* Subtle Paper Grain */}
      <div className="fixed inset-0 paper-texture pointer-events-none opacity-25 z-0" />

      {/* Top Studio Navigation Bar */}
      <header className="relative z-20 border-b border-white/10 bg-[#141210]/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#c8a253] to-[#8a6523] flex items-center justify-center text-[#16120d] shadow-lg border border-[#e6c982]/40 text-lg">
              📻
            </div>
            <div>
              <div className="flex items-center gap-2.5">
                <h1 className="text-lg sm:text-xl font-vintage-serif tracking-[0.22em] text-[#faf6ee] font-bold">
                  KEEPSAKE
                </h1>
                <span className="hidden sm:inline-block text-[10px] tracking-[0.2em] uppercase text-[#c8a253] border border-[#c8a253]/35 bg-[#c8a253]/10 px-2 py-0.5 rounded-full font-medium">
                  Atelier Studio
                </span>
              </div>
              <p className="text-[11px] text-[#a89b8c] hidden sm:block">
                Bespoke Radio Letters • Pinned Medallions • Wax-Sealed Envelopes
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-[#cfc4b4]">
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: currentEnvelope.accent }}
              />
              <span className="truncate max-w-[160px]">{currentEnvelope.name}</span>
            </div>

            <a
              href="/to/demo"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-full text-xs font-medium border border-[#c8a253]/40 bg-[#c8a253]/12 text-[#f3dfb0] hover:bg-[#c8a253]/25 hover:border-[#c8a253] transition-all flex items-center gap-2 cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5 text-[#c8a253]" />
              <span>Sample Letter</span>
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 relative z-10 space-y-6">
        {/* Quick-Start Era Presets Strip */}
        <section className="space-y-2">
          <div className="flex items-center justify-between px-1">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#c8a253] font-semibold flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Quick-Start Era Themes
            </span>
            <span className="text-[11px] text-[#8f8375] hidden sm:inline">
              One-click presets configure paper, envelope, seal & radio station
            </span>
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {VINTAGE_PRESETS.map((preset, i) => {
              const isMatch =
                envelopeStyle === preset.envelopeStyle && letterStyle === preset.letterStyle;
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => handleApplyPreset(preset)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-medium whitespace-nowrap border transition-all cursor-pointer shrink-0 ${
                    isMatch
                      ? "bg-[#c8a253] text-[#16120d] border-[#e2c37a] font-semibold shadow-md"
                      : "bg-white/5 text-[#d9cfc1] border-white/10 hover:bg-white/10 hover:border-white/25"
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
          {/* LEFT: Composer Panel */}
          <div className="lg:col-span-7 atelier-vellum rounded-2xl p-5 sm:p-8 text-[#26170e] space-y-7">
            {/* Step Progress Rail */}
            <nav className="grid grid-cols-5 gap-1.5 p-1.5 bg-[#efe7d8] rounded-xl border border-[#dfd3be]">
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
                    className={`flex flex-col sm:flex-row items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-[11px] font-medium transition-all cursor-pointer ${
                      isActive
                        ? "bg-white text-[#1e140d] shadow-sm font-semibold border border-[#c8a253]/30"
                        : "text-[#6b5748] hover:text-[#26170e] hover:bg-white/50"
                    }`}
                  >
                    <Icon className={`w-3.5 h-3.5 ${isActive ? "text-[#8e3b2e]" : "opacity-65"}`} />
                    <span className="hidden md:inline truncate">{step.label}</span>
                    <span className="md:hidden text-[10px]">{step.num}</span>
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
                    <label className="text-xs uppercase tracking-[0.16em] font-semibold text-[#5a4636]">
                      Recipient Name
                    </label>
                    <span className="text-[11px] text-[#8c7865]">
                      Inscribed on envelope & salutation
                    </span>
                  </div>
                  <input
                    type="text"
                    className="w-full px-4 py-3.5 rounded-xl border border-[#d6c6ac] focus:border-[#8e3b2e] focus:ring-2 focus:ring-[#8e3b2e]/15 bg-white text-[#1e140d] font-vintage-calligraphy text-3xl sm:text-4xl outline-none transition-all"
                    placeholder="e.g. Eleanor, Julian, My Beloved"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div className="space-y-2.5">
                  <label className="block text-xs uppercase tracking-[0.16em] font-semibold text-[#5a4636]">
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
                              ? "bg-[#26170e] text-[#faf6ee] border-[#26170e] shadow-sm"
                              : "bg-white text-[#4a3728] border-[#dfd3be] hover:border-[#c8a253]"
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
                    className="w-full py-3.5 px-6 bg-[#26170e] hover:bg-[#3a2417] text-[#faf6ee] rounded-xl text-xs uppercase tracking-[0.18em] font-semibold shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Continue to Stationery & Prose</span>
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
                  <div className="flex items-center justify-between">
                    <label className="text-xs uppercase tracking-[0.16em] font-semibold text-[#5a4636]">
                      Stationery Paper ({letterStyles.length} Styles)
                    </label>
                  </div>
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
                          className={`p-3 rounded-xl border text-left cursor-pointer transition-all flex items-center gap-3 ${
                            isSelected
                              ? "border-[#8e3b2e] bg-[#f8eae6]/70 ring-1 ring-[#8e3b2e]/30 shadow-sm"
                              : "border-[#dfd3be] bg-white hover:border-[#c8a253]"
                          }`}
                        >
                          <div
                            className={`w-10 h-10 rounded-lg border flex items-center justify-center text-lg shrink-0 ${
                              isDarkPaper
                                ? "bg-[#161b26] border-amber-400/40 text-amber-200"
                                : "bg-[#f6eedb] border-[#d6c6ac] text-[#26170e]"
                            }`}
                          >
                            {style.crest}
                          </div>
                          <div className="min-w-0">
                            <h4 className="text-xs font-semibold text-[#1e140d] truncate">
                              {style.name}
                            </h4>
                            <p className="text-[11px] text-[#7a6756] line-clamp-1">
                              {style.tagline}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Script Choice */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#e5dac6]">
                  <span className="text-xs uppercase tracking-[0.16em] font-semibold text-[#5a4636]">
                    Penmanship Script
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { id: "calligraphy", label: "Pinyon Calligraphy" },
                      { id: "script", label: "Great Vibes" },
                      { id: "serif", label: "Cormorant Italic" },
                    ].map((font) => (
                      <button
                        key={font.id}
                        type="button"
                        onClick={() => {
                          sounds.playPop();
                          setFontChoice(font.id as "calligraphy" | "script" | "serif");
                        }}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all cursor-pointer ${
                          fontChoice === font.id
                            ? "bg-[#26170e] text-[#faf6ee] border-[#26170e]"
                            : "bg-white text-[#5a4636] border-[#dfd3be] hover:border-[#c8a253]"
                        }`}
                      >
                        {font.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Letter Body */}
                <div className="space-y-1.5">
                  <textarea
                    rows={7}
                    className={`w-full p-5 rounded-xl border border-[#d6c6ac] focus:border-[#8e3b2e] focus:ring-2 focus:ring-[#8e3b2e]/15 bg-[#fdfbf7] text-[#26150b] outline-none transition-all leading-relaxed antique-ruled-lines ${
                      fontChoice === "serif"
                        ? "font-vintage-body italic text-xl"
                        : fontChoice === "script"
                        ? "font-vintage-script text-2xl"
                        : "font-vintage-calligraphy text-3xl"
                    }`}
                    placeholder="In the stillness of this evening, I write to you..."
                    value={letterText}
                    onChange={(e) => setLetterText(e.target.value)}
                  />
                </div>

                {/* Photo Attachment & Valediction */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="block text-xs uppercase tracking-[0.16em] font-semibold text-[#5a4636]">
                      Polaroid Photograph
                    </label>
                    <div className="flex items-center gap-3">
                      <label className="flex-1 cursor-pointer px-4 py-2.5 rounded-xl border border-dashed border-[#cbb99b] hover:border-[#8e3b2e] bg-white text-xs font-medium text-[#3b281a] flex items-center justify-center gap-2 transition-colors">
                        <Upload className="w-3.5 h-3.5 text-[#8e3b2e]" />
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
                          <div className="w-10 h-10 rounded-lg overflow-hidden border border-[#d6c6ac] bg-white p-0.5 shadow-xs">
                            <img
                              src={image}
                              alt="Preview"
                              className="w-full h-full object-cover sepia-[0.25] rounded-sm"
                            />
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              sounds.playPop();
                              setImage(null);
                            }}
                            className="p-2 rounded-lg text-[#8e3b2e] hover:bg-[#8e3b2e]/10 transition-colors cursor-pointer"
                            title="Remove photograph"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs uppercase tracking-[0.16em] font-semibold text-[#5a4636]">
                      Valediction / P.S.
                    </label>
                    <input
                      type="text"
                      className="w-full px-3.5 py-2 rounded-xl border border-[#d6c6ac] focus:border-[#8e3b2e] bg-white text-[#241309] font-vintage-calligraphy text-2xl outline-none transition-all"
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
                    className="px-4 py-3.5 rounded-xl border border-[#d6c6ac] text-[#5a4636] hover:bg-white text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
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
                    className="flex-1 py-3.5 px-6 bg-[#26170e] hover:bg-[#3a2417] text-[#faf6ee] rounded-xl text-xs uppercase tracking-[0.18em] font-semibold shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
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
                  <label className="block text-xs uppercase tracking-[0.16em] font-semibold text-[#5a4636]">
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
                          className={`p-4 rounded-xl border text-left cursor-pointer transition-all flex flex-col justify-between gap-2 relative overflow-hidden ${
                            isSelected
                              ? "border-[#8e3b2e] bg-[#f8eae6]/70 ring-1 ring-[#8e3b2e]/30 shadow-sm"
                              : "border-[#dfd3be] bg-white hover:border-[#c8a253]"
                          }`}
                        >
                          <div
                            className="absolute top-0 left-0 bottom-0 w-1.5"
                            style={{ backgroundColor: env.accent }}
                          />
                          <div className="flex items-center justify-between gap-2 pl-2">
                            <span className="text-xs font-semibold text-[#1e140d]">
                              {env.name}
                            </span>
                            <span className="text-[10px] uppercase tracking-wider text-[#6b5748] bg-[#efe7d8] px-2 py-0.5 rounded-full shrink-0">
                              {env.era}
                            </span>
                          </div>
                          <p className="text-[11px] text-[#7a6756] leading-snug pl-2">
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
                    className="px-4 py-3.5 rounded-xl border border-[#d6c6ac] text-[#5a4636] hover:bg-white text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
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
                    className="flex-1 py-3.5 px-6 bg-[#26170e] hover:bg-[#3a2417] text-[#faf6ee] rounded-xl text-xs uppercase tracking-[0.18em] font-semibold shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Seals & Radio Badges</span>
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
                {/* Badges Selector */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs uppercase tracking-[0.16em] font-semibold text-[#5a4636]">
                      Enamel Badges (Pinned to Radio)
                    </label>
                    <span className="text-[11px] font-medium text-[#8e3b2e]">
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
                          className={`p-3 rounded-xl border text-left cursor-pointer transition-all flex items-center gap-3 ${
                            isSelected
                              ? "border-[#8e3b2e] bg-[#f8eae6]/70 shadow-xs"
                              : "border-[#dfd3be] bg-white opacity-70 hover:opacity-100 hover:border-[#c8a253]"
                          }`}
                        >
                          <div
                            className={`w-9 h-9 rounded-full bg-gradient-to-br ${badge.color} flex items-center justify-center text-sm text-white shadow-sm border shrink-0`}
                          >
                            <span>{badge.symbol}</span>
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-1">
                              <h4 className="text-xs font-semibold text-[#1e140d] truncate">
                                {badge.name}
                              </h4>
                              {isSelected && (
                                <Check className="w-3.5 h-3.5 text-[#8e3b2e] shrink-0" />
                              )}
                            </div>
                            <p className="text-[11px] text-[#7a6756] truncate">{badge.title}</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Wax Seal Selector */}
                <div className="space-y-2.5 pt-3 border-t border-[#e5dac6]">
                  <label className="block text-xs uppercase tracking-[0.16em] font-semibold text-[#5a4636]">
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
                          className={`p-3 rounded-xl border cursor-pointer transition-all flex flex-col items-center text-center gap-2 ${
                            isSelected
                              ? "border-[#8e3b2e] bg-[#f8eae6]/70 ring-1 ring-[#8e3b2e]/30 shadow-xs"
                              : "border-[#dfd3be] bg-white hover:border-[#c8a253]"
                          }`}
                        >
                          <div
                            className={`w-9 h-9 rounded-full bg-gradient-to-br ${seal.color} flex items-center justify-center text-sm text-amber-100 border border-black/20 shadow-sm`}
                          >
                            {seal.symbol}
                          </div>
                          <span className="text-[11px] font-semibold text-[#1e140d] leading-tight">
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
                    className="px-4 py-3.5 rounded-xl border border-[#d6c6ac] text-[#5a4636] hover:bg-white text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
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
                    className="flex-1 py-3.5 px-6 bg-[#26170e] hover:bg-[#3a2417] text-[#faf6ee] rounded-xl text-xs uppercase tracking-[0.18em] font-semibold shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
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
                  <label className="block text-xs uppercase tracking-[0.16em] font-semibold text-[#5a4636]">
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
                          className={`p-4 rounded-xl border text-left cursor-pointer transition-all flex flex-col gap-1.5 ${
                            isSelected
                              ? "border-[#8e3b2e] bg-[#f8eae6]/70 ring-1 ring-[#8e3b2e]/30 shadow-sm"
                              : "border-[#dfd3be] bg-white hover:border-[#c8a253]"
                          }`}
                        >
                          <span className="text-[10px] tracking-wider uppercase font-semibold text-[#8e3b2e]">
                            {p.category}
                          </span>
                          <h4 className="text-xs font-semibold text-[#1e140d]">{p.name}</h4>
                          <p className="text-[11px] text-[#7a6756] leading-snug">
                            {p.description}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {puzzle === "unscramble" && (
                  <div className="p-4 rounded-xl bg-white border border-[#dfd3be] space-y-3">
                    <div className="space-y-1">
                      <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#5a4636]">
                        Inscribed Clue Prompt
                      </label>
                      <input
                        type="text"
                        className="w-full px-3.5 py-2 rounded-lg border border-[#d6c6ac] bg-[#fdfbf7] text-xs outline-none focus:border-[#8e3b2e]"
                        placeholder="e.g. The eternal promise between our hearts:"
                        value={puzzleQuestion}
                        onChange={(e) => setPuzzleQuestion(e.target.value)}
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#5a4636]">
                        Cipher Key Solution (A-Z)
                      </label>
                      <input
                        type="text"
                        maxLength={10}
                        className="w-full px-3.5 py-2 rounded-lg border border-[#d6c6ac] bg-[#fdfbf7] text-xs font-mono tracking-widest uppercase outline-none focus:border-[#8e3b2e] font-bold"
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
                    className="px-4 py-4 rounded-xl border border-[#d6c6ac] text-[#5a4636] hover:bg-white text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back</span>
                  </button>

                  <button
                    disabled={publishing}
                    onClick={handlePublish}
                    className="flex-1 py-4 px-6 rounded-xl bg-gradient-to-r from-[#8e3b2e] via-[#a34637] to-[#7a3126] hover:brightness-110 text-[#faf6ee] text-xs uppercase tracking-[0.2em] font-semibold shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {publishing ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>Sealing in Molten Wax...</span>
                      </>
                    ) : (
                      <span>Seal Letter in Molten Wax & Deliver</span>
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
                className="p-5 rounded-xl bg-white border-2 border-[#c8a253] space-y-3.5 shadow-lg"
              >
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#26170e]">
                  <span className="flex items-center gap-1.5">
                    <span className="text-[#8e3b2e]">⚜</span> Letter Sealed & Recorded
                  </span>
                  <span className="text-[11px] text-[#8e3b2e] bg-[#8e3b2e]/10 px-2.5 py-0.5 rounded-full font-medium">
                    Ready for Courier
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    readOnly
                    value={publishedUrl}
                    className="flex-1 px-3.5 py-2.5 rounded-lg border border-[#dfd3be] bg-[#faf6ee] text-xs text-[#26170e] font-mono outline-none"
                  />
                  <button
                    onClick={copyToClipboard}
                    className="px-4 py-2.5 rounded-lg bg-[#26170e] hover:bg-[#3a2417] text-[#faf6ee] text-xs tracking-wider uppercase font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? "Copied" : "Copy"}</span>
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs font-medium">
                  <a
                    href={publishedUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#8e3b2e] hover:underline flex items-center gap-1.5"
                  >
                    <span>Inspect Recipient Desk</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <a
                    href={`https://api.whatsapp.com/send?text=${encodeURIComponent(
                      `A private correspondence has been sealed for your eyes: ${publishedUrl}`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3.5 py-1.5 rounded-full bg-emerald-700/10 text-emerald-800 hover:bg-emerald-700/20 font-semibold transition-colors"
                  >
                    Despatch via WhatsApp 💬
                  </a>
                </div>
              </motion.div>
            )}
          </div>

          {/* RIGHT: Live Preview Stage */}
          <div className="lg:col-span-5 lg:sticky lg:top-6 space-y-3">
            <div className="flex items-center justify-between px-1">
              <span className="text-[11px] tracking-[0.2em] uppercase font-semibold text-[#c8a253]">
                Live Studio Preview
              </span>

              <div className="flex items-center gap-1 p-1 bg-white/5 rounded-full border border-white/10 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    sounds.playPop();
                    setPreviewTab("envelope");
                  }}
                  className={`px-3.5 py-1 rounded-full transition-all cursor-pointer font-medium ${
                    previewTab === "envelope"
                      ? "bg-[#c8a253] text-[#16120d] font-semibold shadow-xs"
                      : "text-[#cfc4b4] hover:text-white"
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
                  className={`px-3.5 py-1 rounded-full transition-all cursor-pointer font-medium ${
                    previewTab === "letter"
                      ? "bg-[#c8a253] text-[#16120d] font-semibold shadow-xs"
                      : "text-[#cfc4b4] hover:text-white"
                  }`}
                >
                  Radio & Letter
                </button>
              </div>
            </div>

            {/* Preview Display Tray */}
            <div className="w-full rounded-2xl p-4 sm:p-6 flex flex-col items-center justify-center min-h-[460px] border border-white/10 shadow-2xl relative overflow-hidden dark-parchment-desk">
              <div className="absolute inset-0 paper-texture pointer-events-none opacity-25" />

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
                  <div className="mt-5 text-center space-y-1 max-w-xs">
                    <span className="text-[11px] uppercase tracking-[0.18em] text-[#c8a253] font-semibold block">
                      {currentEnvelope.name}
                    </span>
                    <p className="text-xs text-[#b8aa98] font-vintage-body italic">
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
