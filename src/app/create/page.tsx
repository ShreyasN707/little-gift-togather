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
  "Botanical Herbarium Keepsake (1912)",
  "Rustic Archival Keepsake (1884)",
  "Transatlantic Airmail (1924)",
  "Royal Victorian Dispatch (1890)",
  "Midnight Constellation Folio",
  "1925 Art Deco Speakeasy (Jazz Age)",
  "1974 Golden Vinyl Hi-Fi (Analog Studio)",
  "Twilight Aurora Folio (Ethereal)",
  "Love & Timeless Devotion",
  "A Distant Remembrance",
  "Milestone & Anniversary",
];

const VINTAGE_PRESETS = [
  {
    title: "Botanical Herbarium",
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
    title: "Rustic Parchment",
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
    title: "Transatlantic Airmail",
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
    title: "Royal Victorian",
    occasion: "Royal Victorian Dispatch (1890)",
    envelopeStyle: "victorian-gilded",
    letterStyle: "royal-decree",
    waxSealId: "burgundy-monogram",
    selectedBadges: ["keeper-of-heart", "eternal-rose", "secret-keeper"],
    message:
      "I compose this royal dispatch in honor of our enduring bond. In a world of fleeting moments, the dignity and warmth of your presence remains my greatest comfort.\n\nMay the waltz playing above and these penned words remind you of my steadfast devotion, sealed in perpetuity in the royal court of memory.",
    ending: "Ever with imperial respect and affection, yours faithfully.",
    puzzleAnswer: "DEVOTION",
    puzzleQuestion: "The royal promise between our hearts:",
  },
  {
    title: "1974 Golden Vinyl",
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
    title: "1925 Art Deco",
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
];

const STEPS = [
  { id: "recipient", num: "01", label: "Recipient", icon: User },
  { id: "letter", num: "02", label: "Letter", icon: Feather },
  { id: "envelope", num: "03", label: "Envelope", icon: Mail },
  { id: "badges", num: "04", label: "Seals", icon: Award },
  { id: "lock", num: "05", label: "Lock & Send", icon: Lock },
] as const;

export default function CreatePage() {
  const [name, setName] = useState("Eleanor");
  const [occasion, setOccasion] = useState(OCCASIONS[0]);
  const [envelopeStyle, setEnvelopeStyle] = useState("botanical-herbarium");
  const [letterStyle, setLetterStyle] = useState("love-poem-folio");
  const [waxSealId, setWaxSealId] = useState("forest-botanical");
  const [selectedBadges, setSelectedBadges] = useState<string[]>([
    "eternal-rose",
    "keeper-of-heart",
    "secret-keeper",
  ]);
  const [puzzle, setPuzzle] = useState("memory");
  const [puzzleQuestion, setPuzzleQuestion] = useState("The wild blossom preserved in our memories:");
  const [puzzleAnswer, setPuzzleAnswer] = useState("ROSE");
  const [letterText, setLetterText] = useState(VINTAGE_PRESETS[0].message);
  const [fontChoice, setFontChoice] = useState<"modern" | "editorial" | "serif" | "mono">("editorial");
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
            const compressedBase64 = canvas.toDataURL("image/jpeg", 0.65);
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
      alert("Please compose a letter or attach a photograph.");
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

    try {
      const response = await fetch("/api/letters", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(letterState),
      });

      if (!response.ok) throw new Error("Short link API failed");
      const data = await response.json();
      const shortUrl = `${window.location.origin}/to/${data.id}`;
      setPublishedUrl(shortUrl);
      sounds.playVictoryFanfare();
    } catch (error) {
      console.warn("Short link API failed, using hash fallback:", error);
      let fallbackHash = "";
      try {
        const jsonStr = JSON.stringify(letterState);
        fallbackHash = btoa(encodeURIComponent(jsonStr));
      } catch {}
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
    <div className="min-h-screen atelier-studio-bg text-[#1C1917] relative overflow-x-hidden">
      <div className="fixed inset-0 paper-texture pointer-events-none opacity-40 z-0" />

      {/* Clean Editorial Header */}
      <header className="relative z-20 border-b border-[#E5DDD0] bg-[#FAF7F2]/90 backdrop-blur-md sticky top-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-baseline gap-3">
            <h1 className="text-xl sm:text-2xl font-display-modern font-semibold tracking-tight text-[#1C1917]">
              Keepsake
            </h1>
            <span className="hidden sm:inline-block text-xs text-[#78716C] border-l border-[#DED5C5] pl-3">
              Bespoke Letters &amp; Sealed Envelopes
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#EFE9DF] border border-[#E2D9C9] text-xs text-[#57534E] font-medium">
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: currentEnvelope.accent }}
              />
              <span className="truncate max-w-[170px]">{currentEnvelope.name}</span>
            </div>

            <a
              href="/to/demo"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-full text-xs font-semibold bg-[#1C1917] text-[#FAF7F2] hover:bg-[#332E2A] transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>View Sample</span>
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 relative z-10 space-y-6">
        {/* Curated Editions Strip */}
        <section className="space-y-2">
          <div className="flex items-center justify-between px-0.5">
            <span className="text-[11px] uppercase tracking-[0.14em] text-[#78716C] font-semibold">
              Curated Editions
            </span>
            <span className="text-xs text-[#8C8275] hidden sm:inline">
              Select a preset to configure paper, envelope, seal &amp; radio station
            </span>
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {VINTAGE_PRESETS.map((preset, i) => {
              const isMatch =
                envelopeStyle === preset.envelopeStyle && letterStyle === preset.letterStyle;
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => handleApplyPreset(preset)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap border transition-all cursor-pointer shrink-0 ${
                    isMatch
                      ? "bg-[#B84A39] text-[#FFFDF9] border-[#B84A39] shadow-xs"
                      : "bg-[#FFFDF9] text-[#44403C] border-[#E2D9C9] hover:border-[#B84A39]/50 hover:text-[#1C1917]"
                  }`}
                >
                  {preset.title}
                </button>
              );
            })}
          </div>
        </section>

        {/* Main 2-Column Studio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* LEFT: Warm Ivory Composer */}
          <div className="lg:col-span-7 atelier-vellum rounded-2xl p-5 sm:p-8 space-y-7 text-[#1C1917]">
            {/* Step Progress Tabs */}
            <nav className="grid grid-cols-5 gap-1 p-1 bg-[#EFE9DF] rounded-xl border border-[#E5DDD0]">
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
                    className={`flex flex-col sm:flex-row items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                      isActive
                        ? "bg-[#FFFDF9] text-[#1C1917] shadow-xs border border-[#E5DDD0]"
                        : "text-[#78716C] hover:text-[#1C1917]"
                    }`}
                  >
                    <Icon className={`w-3.5 h-3.5 ${isActive ? "text-[#B84A39]" : "opacity-65"}`} />
                    <span className="hidden md:inline truncate">{step.label}</span>
                    <span className="md:hidden text-[11px]">{step.num}</span>
                  </button>
                );
              })}
            </nav>

            {/* STEP 1: RECIPIENT */}
            {activeStep === "recipient" && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs uppercase tracking-[0.12em] font-semibold text-[#57534E]">
                      Recipient Name
                    </label>
                    <span className="text-xs text-[#8C8275]">
                      Printed on envelope &amp; salutation
                    </span>
                  </div>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-xl border border-[#DED5C5] focus:border-[#B84A39] focus:ring-2 focus:ring-[#B84A39]/15 bg-[#FAF7F2] text-[#1C1917] placeholder-[#A8A29E] font-display-modern font-medium text-2xl sm:text-3xl outline-none transition-all"
                    placeholder="e.g. Eleanor, Julian, My Beloved"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div className="space-y-2.5">
                  <label className="block text-xs uppercase tracking-[0.12em] font-semibold text-[#57534E]">
                    Occasion / Dispatch Note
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
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all cursor-pointer ${
                            selected
                              ? "bg-[#1C1917] text-[#FAF7F2] border-[#1C1917]"
                              : "bg-[#FAF7F2] text-[#57534E] border-[#E2D9C9] hover:border-[#A8A29E] hover:text-[#1C1917]"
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
                    className="w-full py-3.5 px-6 bg-[#B84A39] hover:bg-[#A03E2F] text-[#FFFDF9] rounded-xl text-xs uppercase tracking-[0.14em] font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Continue to Letter</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 2: LETTER & PHOTO */}
            {activeStep === "letter" && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                {/* Stationery Paper Picker */}
                <div className="space-y-2.5">
                  <label className="text-xs uppercase tracking-[0.12em] font-semibold text-[#57534E] block">
                    Stationery Paper ({letterStyles.length} Styles)
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {letterStyles.map((style) => {
                      const isSelected = letterStyle === style.id;
                      const isDarkPaper =
                        style.id === "celestial-parchment" ||
                        style.id === "art-deco-gold" ||
                        style.id === "cyber-datapad" ||
                        style.id === "twilight-aurora";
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
                              ? "border-[#B84A39] bg-[#B84A39]/[0.06] ring-1 ring-[#B84A39]/30"
                              : "border-[#E5DDD0] bg-[#FAF7F2] hover:border-[#C7BBA7]"
                          }`}
                        >
                          <div
                            className={`w-10 h-10 rounded-lg border flex items-center justify-center text-base shrink-0 ${
                              isDarkPaper
                                ? "bg-[#1C1917] border-[#44403C] text-[#F5EFE6]"
                                : "bg-[#F6EEDB] border-[#D6C6AC] text-[#26170E]"
                            }`}
                          >
                            {style.crest}
                          </div>
                          <div className="min-w-0">
                            <h4 className="text-xs font-semibold text-[#1C1917] truncate">
                              {style.name}
                            </h4>
                            <p className="text-[11px] text-[#78716C] line-clamp-1">
                              {style.tagline}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Typography Choice */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#E5DDD0]">
                  <span className="text-xs uppercase tracking-[0.12em] font-semibold text-[#57534E]">
                    Letter Typeface
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { id: "editorial", label: "Newsreader Editorial" },
                      { id: "modern", label: "Clean Sans" },
                      { id: "serif", label: "Classic Serif" },
                      { id: "mono", label: "Typewriter Mono" },
                    ].map((font) => (
                      <button
                        key={font.id}
                        type="button"
                        onClick={() => {
                          sounds.playPop();
                          setFontChoice(font.id as "modern" | "editorial" | "serif" | "mono");
                        }}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all cursor-pointer ${
                          fontChoice === font.id
                            ? "bg-[#1C1917] text-[#FAF7F2] border-[#1C1917]"
                            : "bg-[#FAF7F2] text-[#57534E] border-[#E2D9C9] hover:border-[#A8A29E]"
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
                    className={`w-full p-4 rounded-xl border border-[#DED5C5] focus:border-[#B84A39] focus:ring-2 focus:ring-[#B84A39]/15 bg-[#FAF7F2] text-[#1C1917] placeholder-[#A8A29E] outline-none transition-all leading-relaxed ${
                      fontChoice === "serif"
                        ? "font-sculpted-serif text-base"
                        : fontChoice === "mono"
                        ? "font-cyber-mono text-sm"
                        : fontChoice === "modern"
                        ? "font-sans-clean text-base"
                        : "font-editorial-modern text-lg"
                    }`}
                    placeholder="In the stillness of this evening, I write to you..."
                    value={letterText}
                    onChange={(e) => setLetterText(e.target.value)}
                  />
                </div>

                {/* Photo Attachment & Valediction */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="block text-xs uppercase tracking-[0.12em] font-semibold text-[#57534E]">
                      Mounted Photograph
                    </label>
                    <div className="flex items-center gap-3">
                      <label className="flex-1 cursor-pointer px-4 py-2.5 rounded-xl border border-dashed border-[#C7BBA7] hover:border-[#B84A39] bg-[#FAF7F2] text-xs font-medium text-[#44403C] flex items-center justify-center gap-2 transition-colors">
                        <Upload className="w-3.5 h-3.5 text-[#B84A39]" />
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
                          <div className="w-10 h-10 rounded-lg overflow-hidden border border-[#DED5C5] bg-white p-0.5">
                            <img
                              src={image}
                              alt="Preview"
                              className="w-full h-full object-cover rounded"
                            />
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              sounds.playPop();
                              setImage(null);
                            }}
                            className="p-2 rounded-lg text-[#B84A39] hover:bg-[#B84A39]/10 transition-colors cursor-pointer"
                            title="Remove photograph"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs uppercase tracking-[0.12em] font-semibold text-[#57534E]">
                      Sign-off / Valediction
                    </label>
                    <input
                      type="text"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#DED5C5] focus:border-[#B84A39] bg-[#FAF7F2] text-[#1C1917] font-editorial-modern text-base outline-none transition-all"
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
                    className="px-4 py-3.5 rounded-xl border border-[#DED5C5] text-[#57534E] hover:bg-[#EFE9DF] text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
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
                    className="flex-1 py-3.5 px-6 bg-[#B84A39] hover:bg-[#A03E2F] text-[#FFFDF9] rounded-xl text-xs uppercase tracking-[0.14em] font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer"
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
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div className="space-y-2.5">
                  <label className="block text-xs uppercase tracking-[0.12em] font-semibold text-[#57534E]">
                    Envelope Style ({envelopeStyles.length} Editions)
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
                              ? "border-[#B84A39] bg-[#B84A39]/[0.06] ring-1 ring-[#B84A39]/30"
                              : "border-[#E5DDD0] bg-[#FAF7F2] hover:border-[#C7BBA7]"
                          }`}
                        >
                          <div
                            className="absolute top-0 left-0 bottom-0 w-1.5"
                            style={{ backgroundColor: env.accent }}
                          />
                          <div className="flex items-center justify-between gap-2 pl-2">
                            <span className="text-xs font-semibold text-[#1C1917]">
                              {env.name}
                            </span>
                            <span className="text-[10px] uppercase tracking-wider text-[#78716C] bg-[#EFE9DF] px-2 py-0.5 rounded-full shrink-0">
                              {env.era}
                            </span>
                          </div>
                          <p className="text-[11px] text-[#78716C] leading-snug pl-2">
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
                    className="px-4 py-3.5 rounded-xl border border-[#DED5C5] text-[#57534E] hover:bg-[#EFE9DF] text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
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
                    className="flex-1 py-3.5 px-6 bg-[#B84A39] hover:bg-[#A03E2F] text-[#FFFDF9] rounded-xl text-xs uppercase tracking-[0.14em] font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Seals &amp; Badges</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 4: RADIO BADGES & WAX SEAL */}
            {activeStep === "badges" && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs uppercase tracking-[0.12em] font-semibold text-[#57534E]">
                      Commemorative Badges
                    </label>
                    <span className="text-xs font-medium text-[#B84A39]">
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
                              ? "border-[#B84A39] bg-[#B84A39]/[0.06]"
                              : "border-[#E5DDD0] bg-[#FAF7F2] opacity-75 hover:opacity-100"
                          }`}
                        >
                          <div
                            className={`w-9 h-9 rounded-full bg-gradient-to-br ${badge.color} flex items-center justify-center text-sm text-white shadow-xs border shrink-0`}
                          >
                            <span>{badge.symbol}</span>
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-1">
                              <h4 className="text-xs font-semibold text-[#1C1917] truncate">
                                {badge.name}
                              </h4>
                              {isSelected && (
                                <Check className="w-3.5 h-3.5 text-[#B84A39] shrink-0" />
                              )}
                            </div>
                            <p className="text-[11px] text-[#78716C] truncate">{badge.title}</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2.5 pt-3 border-t border-[#E5DDD0]">
                  <label className="block text-xs uppercase tracking-[0.12em] font-semibold text-[#57534E]">
                    Wax Seal Signet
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
                              ? "border-[#B84A39] bg-[#B84A39]/[0.06] ring-1 ring-[#B84A39]/30"
                              : "border-[#E5DDD0] bg-[#FAF7F2] hover:border-[#C7BBA7]"
                          }`}
                        >
                          <div
                            className={`w-9 h-9 rounded-full bg-gradient-to-br ${seal.color} flex items-center justify-center text-sm text-amber-100 border border-black/15 shadow-xs`}
                          >
                            {seal.symbol}
                          </div>
                          <span className="text-[11px] font-medium text-[#1C1917] leading-tight">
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
                    className="px-4 py-3.5 rounded-xl border border-[#DED5C5] text-[#57534E] hover:bg-[#EFE9DF] text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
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
                    className="flex-1 py-3.5 px-6 bg-[#B84A39] hover:bg-[#A03E2F] text-[#FFFDF9] rounded-xl text-xs uppercase tracking-[0.14em] font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Configure Lock &amp; Send</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 5: PUZZLE LOCK & PUBLISH */}
            {activeStep === "lock" && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div className="space-y-2.5">
                  <label className="block text-xs uppercase tracking-[0.12em] font-semibold text-[#57534E]">
                    Envelope Unlock Challenge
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
                              ? "border-[#B84A39] bg-[#B84A39]/[0.06] ring-1 ring-[#B84A39]/30"
                              : "border-[#E5DDD0] bg-[#FAF7F2] hover:border-[#C7BBA7]"
                          }`}
                        >
                          <span className="text-[10px] tracking-wider uppercase font-semibold text-[#B84A39]">
                            {p.category}
                          </span>
                          <h4 className="text-xs font-semibold text-[#1C1917]">{p.name}</h4>
                          <p className="text-[11px] text-[#78716C] leading-snug">
                            {p.description}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {puzzle === "unscramble" && (
                  <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E5DDD0] space-y-3">
                    <div className="space-y-1">
                      <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#57534E]">
                        Clue Prompt
                      </label>
                      <input
                        type="text"
                        className="w-full px-3.5 py-2 rounded-lg border border-[#DED5C5] bg-white text-[#1C1917] text-xs outline-none focus:border-[#B84A39]"
                        placeholder="e.g. The eternal promise between our hearts:"
                        value={puzzleQuestion}
                        onChange={(e) => setPuzzleQuestion(e.target.value)}
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#57534E]">
                        Secret Word (A–Z)
                      </label>
                      <input
                        type="text"
                        maxLength={10}
                        className="w-full px-3.5 py-2 rounded-lg border border-[#DED5C5] bg-white text-[#1C1917] text-xs font-cyber-mono tracking-widest uppercase outline-none focus:border-[#B84A39] font-semibold"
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
                    className="px-4 py-3.5 rounded-xl border border-[#DED5C5] text-[#57534E] hover:bg-[#EFE9DF] text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back</span>
                  </button>

                  <button
                    disabled={publishing}
                    onClick={handlePublish}
                    className="flex-1 py-3.5 px-6 rounded-xl bg-[#1C1917] hover:bg-[#332E2A] text-[#FAF7F2] text-xs uppercase tracking-[0.14em] font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {publishing ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>Sealing Letter...</span>
                      </>
                    ) : (
                      <span>Seal &amp; Generate Short Link</span>
                    )}
                  </button>
                </div>
              </motion.div>
            )}

            {/* Generated Short Link Box */}
            {publishedUrl && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-5 rounded-xl bg-[#F4EFE6] border border-[#D8CBB8] space-y-3.5"
              >
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#3F624D]">
                  <span>Letter Sealed &amp; Ready</span>
                  <span className="text-[11px] bg-[#FFFDF9] text-[#57534E] px-2.5 py-0.5 rounded-full border border-[#DED5C5]">
                    Short Link
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    readOnly
                    value={publishedUrl}
                    className="flex-1 px-3.5 py-2.5 rounded-lg border border-[#DED5C5] bg-[#FFFDF9] text-xs text-[#1C1917] font-cyber-mono outline-none"
                  />
                  <button
                    onClick={copyToClipboard}
                    className="px-4 py-2.5 rounded-lg bg-[#B84A39] hover:bg-[#A03E2F] text-[#FFFDF9] text-xs tracking-wider uppercase font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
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
                    className="text-[#B84A39] hover:underline flex items-center gap-1.5"
                  >
                    <span>Open Recipient View</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <a
                    href={`https://api.whatsapp.com/send?text=${encodeURIComponent(
                      `I sealed a letter for you: ${publishedUrl}`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3.5 py-1.5 rounded-full bg-[#3F624D] text-[#FFFDF9] hover:bg-[#324F3E] font-medium transition-colors"
                  >
                    Share via WhatsApp
                  </a>
                </div>
              </motion.div>
            )}
          </div>

          {/* RIGHT: Warm Drafting Mat Preview Stage */}
          <div className="lg:col-span-5 lg:sticky lg:top-22 space-y-3">
            <div className="flex items-center justify-between px-0.5">
              <span className="text-[11px] tracking-[0.14em] uppercase font-semibold text-[#78716C]">
                Live Preview
              </span>

              <div className="flex items-center gap-1 p-1 bg-[#EFE9DF] rounded-full border border-[#E2D9C9] text-xs">
                <button
                  type="button"
                  onClick={() => {
                    sounds.playPop();
                    setPreviewTab("envelope");
                  }}
                  className={`px-3.5 py-1 rounded-full transition-all cursor-pointer font-medium ${
                    previewTab === "envelope"
                      ? "bg-[#1C1917] text-[#FAF7F2]"
                      : "text-[#57534E] hover:text-[#1C1917]"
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
                      ? "bg-[#1C1917] text-[#FAF7F2]"
                      : "text-[#57534E] hover:text-[#1C1917]"
                  }`}
                >
                  Radio &amp; Letter
                </button>
              </div>
            </div>

            {/* Warm Drafting Mat Canvas */}
            <div className="w-full rounded-2xl p-4 sm:p-6 flex flex-col items-center justify-center min-h-[460px] border border-[#DDD3C3] relative overflow-hidden dark-parchment-desk">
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
                  <div className="mt-5 text-center space-y-1 max-w-xs bg-[#FFFDF9]/90 px-4 py-2.5 rounded-xl border border-[#E5DDD0] shadow-xs">
                    <span className="text-[11px] uppercase tracking-[0.12em] text-[#B84A39] font-semibold block">
                      {currentEnvelope.name}
                    </span>
                    <p className="text-xs text-[#57534E] font-editorial-modern italic">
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
