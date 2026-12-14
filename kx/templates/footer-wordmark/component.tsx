"use client";
import type { TemplateRenderProps } from "@/kx/template-types";
import { kxField, resolveLocalized } from "@/kx/localized";
import { useLang } from "@/lib/lang";
import { localePath, stripLocale } from "@/lib/urls";
import { usePathname } from "next/navigation";
import type { Lang } from "@/kx/langs";
import Link from "next/link";
import { CookieSettingsLink } from "@/components/CookieSettingsLink";
import type { z } from "zod";
import type { footerWordmarkSchema } from "./schema";

type Props = z.infer<typeof footerWordmarkSchema>;

function BreakOnDots({ text }: { text: string }) {
  const segments = text.split(/(?<=[·.])/).filter(Boolean);
  return segments.map((seg, i) => {
    const m = seg.match(/^(.*?)([·.])$/);
    const body = m ? m[1] : seg;
    const dot = m ? m[2] : '';
    return (<span className="row" key={i}>{body}{dot && <span className="dot-accent">{dot}</span>}</span>);
  });
}

export function FooterWordmarkComponent({ props }: TemplateRenderProps<Props>) {
  const [lang] = useLang() as [Lang];
  // A link to the page you are already on does nothing visible, so show it as plain text.
  const current = stripLocale(usePathname() ?? "");
  return (
    <>
      <div className="wrap"><div className="footer-big" aria-hidden="true"><BreakOnDots text="KIMOX·STUDIO." /></div></div>
      <footer className="bot">
        <div className="wrap"><div className="row">
          <div {...kxField(`rights.${lang}`)}>{resolveLocalized(props.rights, lang, "es") ?? ""}</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px 24px' }}>
            {props.serviceLinks.map((l) =>
              l.href === current ? (
                <span key={l.href} aria-current="page">{l.label}</span>
              ) : (
                <Link key={l.href} href={l.href} hrefLang="es">{l.label}</Link>
              )
            )}
            <a href={`mailto:${props.email}`}>{props.email}</a>
            <a href={`tel:${props.phone}`}>{props.phoneDisplay}</a>
            <Link href={localePath(lang, "/blog")} {...kxField(`blogLabel.${lang}`)}>{resolveLocalized(props.blogLabel, lang, "es") ?? ""}</Link>
            <CookieSettingsLink />
            <a href="#top" {...kxField(`backToTop.${lang}`)}>{resolveLocalized(props.backToTop, lang, "es") ?? ""}</a>
          </div>
        </div></div>
      </footer>
    </>
  );
}
