import { promises as fs } from "fs";
import path from "path";
import crypto from "crypto";

const DATA_DIR = path.join(process.cwd(), ".data", "letters");
const ID_ALPHABET = "23456789abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ";

declare global {
  var __letterStoreCache: Map<string, string> | undefined;
}

const memoryCache: Map<string, string> =
  globalThis.__letterStoreCache ?? new Map<string, string>();
if (!globalThis.__letterStoreCache) {
  globalThis.__letterStoreCache = memoryCache;
}

export function generateShortId(length = 7): string {
  const bytes = crypto.randomBytes(length);
  let id = "";
  for (let i = 0; i < length; i++) {
    id += ID_ALPHABET[bytes[i] % ID_ALPHABET.length];
  }
  return id;
}

export function isValidShortId(id: string): boolean {
  return /^[a-zA-Z0-9_-]{4,24}$/.test(id);
}

export async function saveLetter(payload: unknown): Promise<string> {
  const serialized = JSON.stringify(payload);
  let id = generateShortId(7);

  // Avoid collisions
  for (let attempt = 0; attempt < 5; attempt++) {
    const existing = await getLetter(id);
    if (!existing) break;
    id = generateShortId(7);
  }

  memoryCache.set(id, serialized);

  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(path.join(DATA_DIR, `${id}.json`), serialized, "utf8");
  } catch (err) {
    console.warn("Disk persistence unavailable, using in-memory store:", err);
  }

  return id;
}

export async function getLetter(id: string): Promise<string | null> {
  if (!isValidShortId(id)) return null;

  const cached = memoryCache.get(id);
  if (cached) return cached;

  try {
    const raw = await fs.readFile(path.join(DATA_DIR, `${id}.json`), "utf8");
    memoryCache.set(id, raw);
    return raw;
  } catch {
    return null;
  }
}
