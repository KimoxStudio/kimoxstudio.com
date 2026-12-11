"use client";
import type { TemplateRenderProps } from "@/kx/template-types";
import { kxField, resolveLocalized } from "@/kx/localized";
import { useLang } from "@/lib/lang";
import type { Lang } from "@/kx/langs";
import Link from "next/link";
import type { z } from "zod";
import type { kitDigitalBandSchema } from "./schema";

type Props = z.infer<typeof kitDigitalBandSchema>;

export function KitDigitalBandComponent({ props }: TemplateRenderProps<Props>) {
  const [lang] = useLang() as [Lang];
  const text = (field: Props["title"]) => resolveLocalized(field, lang, "es") ?? "";
  return (
    <section className="kit-digital-band">
      <div className="wrap">
        <div className="kdb-inner">
          <div className="kdb-text">
            <span className="kdb-eyebrow" {...kxField(`eyebrow.${lang}`)}>{text(props.eyebrow)}</span>
            <h2 {...kxField(`title.${lang}`)}>{text(props.title)}</h2>
            <p {...kxField(`body.${lang}`)}>{text(props.body)}</p>
          </div>
          <Link href={props.href} hrefLang="es" className="btn-primary">
            {text(props.ctaLabel)} <span className="arr" aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
