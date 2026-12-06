import type { Options } from "canvas-confetti";

export async function triggerConfetti(options?: Options) {
  if (typeof window === "undefined") return;
  try {
    const confettiModule = await import("canvas-confetti");
    const confetti = confettiModule.default;
    if (typeof confetti === "function") {
      confetti(options);
    }
  } catch (e) {
    console.warn("Confetti trigger bypassed", e);
  }
}
