import { localized } from "@/kx/localized";
import { z } from "zod";

const LANGS = ["es", "en", "ja"] as const;

export const kitDigitalBandSchema = z.object({
  eyebrow: localized(LANGS),
  title: localized(LANGS),
  body: localized(LANGS),
  ctaLabel: localized(LANGS),
  // The page exists only in Spanish, so this is one plain path for every locale.
  href: z.string(),
});
