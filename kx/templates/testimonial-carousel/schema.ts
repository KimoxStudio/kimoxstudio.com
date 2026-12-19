import { localized } from "@/kx/localized";
import { z } from "zod";

const LANGS = ["es", "en", "ja"] as const;

export const testimonialCarouselSchema = z.object({
  items: z
    .array(
      z.object({
        quote: localized(LANGS),
        name: z.string(),
        role: localized(LANGS),
        // Logo of the person's company or association: a white-on-transparent
        // silhouette, painted in a muted ink colour so it works on both themes.
        logo: z.object({ src: z.string(), alt: z.string() }).optional(),
      }),
    )
    .default([]),
});
