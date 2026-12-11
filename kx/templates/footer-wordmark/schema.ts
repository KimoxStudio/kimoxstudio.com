import { localized } from "@/kx/localized";
import { z } from "zod";

const LANGS = ["es", "en", "ja"] as const;

export const footerWordmarkSchema = z.object({
  rights: localized(LANGS),
  backToTop: localized(LANGS),
  blogLabel: localized(LANGS),
  email: z.string(),
  phone: z.string(),
  phoneDisplay: z.string(),
  serviceLinks: z.array(z.object({ href: z.string(), label: z.string() })).default([]).describe("Spanish-only service pages, shown on every locale (labels stay Spanish)"),
});
