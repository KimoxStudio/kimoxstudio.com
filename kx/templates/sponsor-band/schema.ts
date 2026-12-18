import { localized } from "@/kx/localized";
import { z } from "zod";

const LANGS = ["es", "en", "ja"] as const;

export const sponsorBandSchema = z.object({
  eyebrow: localized(LANGS),
  title: localized(LANGS),
  body: localized(LANGS),
  // Kinds of events, shown as small tags.
  kinds: z.object({ es: z.array(z.string()), en: z.array(z.string()), ja: z.array(z.string()) }),
  ctaLabel: localized(LANGS),
  // Spanish label of the contact form chip to preselect.
  need: z.string(),
});
