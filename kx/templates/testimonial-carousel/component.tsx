"use client";
import type { TemplateRenderProps } from "@/kx/template-types";
import { kxField, resolveLocalized } from "@/kx/localized";
import { useLang } from "@/lib/lang";
import { useState } from "react";
import type { z } from "zod";
import type { testimonialCarouselSchema } from "./schema";

type Props = z.infer<typeof testimonialCarouselSchema>;

// Starts with the visible name (label-in-name) and adds the role and position.
function pipLabel(lang: string, name: string, role: string, n: number, total: number): string {
  if (lang === "ja") return `${name}さん${role ? `（${role}）` : ""}、${total}件中${n}件目の声`;
  const position = lang === "en" ? `testimonial ${n} of ${total}` : `testimonio ${n} de ${total}`;
  return `${name}${role ? `, ${role}` : ""}: ${position}`;
}

export function TestimonialCarouselComponent({ props }: TemplateRenderProps<Props>) {
  const [lang] = useLang() as [string];
  const items = props.items;
  const [idx, setIdx] = useState(0);
  // Stays empty until the first prev/next/pip use so nothing is announced on page load.
  const [announcement, setAnnouncement] = useState("");
  const cur = items[idx];
  const total = items.length;
  const multi = total > 1;
  const goTo = (i: number) => {
    const n = i + 1;
    const name = items[i].name;
    setIdx(i);
    setAnnouncement(lang === 'ja' ? `${total}件中${n}件目、${name}さんの声` : lang === 'en' ? `Testimonial ${n} of ${total}: ${name}` : `Testimonio ${n} de ${total}: ${name}`);
  };
  const title = lang === 'ja' ? '<em>声</em>' : lang === 'en' ? '<em>Voices.</em>' : '<em>Voces.</em>';
  return (
    <section
      className="poster-section testimonials"
      id="testimonials"
      {...(multi && {
        'aria-roledescription': lang === 'ja' ? 'カルーセル' : lang === 'en' ? 'carousel' : 'carrusel',
        'aria-label': lang === 'ja' ? '寄せられた声' : lang === 'en' ? 'Testimonials' : 'Testimonios',
      })}
    >
      <div className="wrap">
        <div className="head">
          <h2 dangerouslySetInnerHTML={{ __html: title }} />
        </div>
        <div className={`quote-wrap${multi ? '' : ' single'}`}>
          <div>
            <div className="quote-mark">"</div>
            <p className="t-quote" {...kxField(`items.${idx}.quote.${lang}`)}>{resolveLocalized(cur.quote, lang, "es") ?? ""}</p>
            <div className="t-meta">
              <span className="avatar">{cur.name[0]}</span>
              <div><span className="name">{cur.name}</span><span className="role" {...kxField(`items.${idx}.role.${lang}`)}>{resolveLocalized(cur.role, lang, "es") ?? ""}</span></div>
              {cur.logo && (
                <span
                  className="t-logo"
                  role="img"
                  aria-label={cur.logo.alt}
                  style={{ ["--logo" as string]: `url(${cur.logo.src})` }}
                />
              )}
            </div>
            {multi && (
              <div className="t-nav">
                <button type="button" aria-label={lang === 'ja' ? '前の声' : lang === 'en' ? 'Previous testimonial' : 'Testimonio anterior'} onClick={() => goTo((idx - 1 + total) % total)}>‹</button>
                <button type="button" aria-label={lang === 'ja' ? '次の声' : lang === 'en' ? 'Next testimonial' : 'Testimonio siguiente'} onClick={() => goTo((idx + 1) % total)}>›</button>
                <span className="count">0{idx + 1} / 0{total}</span>
              </div>
            )}
          </div>
          {multi && (
            <div className="t-side">
              {items.map((it, i) => (
                <button
                  type="button"
                  key={i}
                  className={`pip ${i === idx ? 'active' : ''}`}
                  aria-current={i === idx ? 'true' : undefined}
                  aria-label={pipLabel(lang, it.name, resolveLocalized(it.role, lang, "es") ?? "", i + 1, total)}
                  onClick={() => goTo(i)}
                  data-hover
                >
                  <span className="idx">0{i + 1}</span>
                  <span><span className="nm">{it.name}</span><span className="rl" {...kxField(`items.${i}.role.${lang}`)}>{resolveLocalized(it.role, lang, "es") ?? ""}</span></span>
                </button>
              ))}
            </div>
          )}
          {multi && <div className="visually-hidden" role="status" aria-atomic="true">{announcement}</div>}
        </div>
      </div>
    </section>
  );
}
