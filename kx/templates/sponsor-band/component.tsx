"use client";
import type { TemplateRenderProps } from "@/kx/template-types";
import { kxField, resolveLocalized } from "@/kx/localized";
import { useLang } from "@/lib/lang";
import type { Lang } from "@/kx/langs";
import { openContactWithNeed } from "@/lib/contact-need";
import type { z } from "zod";
import type { sponsorBandSchema } from "./schema";

type Props = z.infer<typeof sponsorBandSchema>;

// Invitation for event organisers. The button is a plain link to #contact
// (works without JS) that also preselects the sponsorship chip in the form.
export function SponsorBandComponent({ props }: TemplateRenderProps<Props>) {
  const [lang] = useLang() as [Lang];
  const text = (field: Props["title"]) => resolveLocalized(field, lang, "es") ?? "";
  const kinds = props.kinds[lang] ?? props.kinds.es;
  return (
    <section className="sponsor-band" id="patrocinios" aria-labelledby="sponsor-band-title">
      <div className="wrap">
        <div className="sb-inner">
          <div className="sb-text">
            <span className="sb-eyebrow" {...kxField(`eyebrow.${lang}`)}>{text(props.eyebrow)}</span>
            <h2 id="sponsor-band-title" {...kxField(`title.${lang}`)}>{text(props.title)}</h2>
            <p {...kxField(`body.${lang}`)}>{text(props.body)}</p>
            <ul className="sb-kinds">
              {kinds.map((k) => (
                <li key={k}>{k}</li>
              ))}
            </ul>
          </div>
          <a
            href="#contact"
            className="btn-primary"
            onClick={(e) => {
              // Without this the hash jump runs after the form moves focus to
              // its question, and focus falls back to <body>.
              e.preventDefault();
              document.getElementById("contact")?.scrollIntoView();
              openContactWithNeed(props.need);
            }}
          >
            {text(props.ctaLabel)} <span className="arr" aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
