"use client";

import "@/app/cookies.css";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { t, useLang } from "@/lib/lang";
import { I18N } from "@/lib/i18n";
import type { Lang } from "@/kx/langs";
import {
  REOPEN_EVENT,
  acceptConsent,
  initConsent,
  isCookieConsentEnabled,
  readChoice,
  rejectConsent,
} from "@/lib/cookie-consent";

// Small consent card (bottom-right on desktop, a bar on mobile). Renders nothing
// until lib/cookie-consent.ts says the feature is on, so the server HTML and a
// visitor without ?cookies=preview never see it. It does not move focus on
// load; when reopened from the footer it takes focus, and gives it back.
export function CookieBanner() {
  const [lang] = useLang() as [Lang];
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isCookieConsentEnabled()) return;
    initConsent();
    setOpen(readChoice() === null);
    const reopen = () => {
      opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setOpen(true);
    };
    window.addEventListener(REOPEN_EVENT, reopen);
    return () => window.removeEventListener(REOPEN_EVENT, reopen);
  }, []);

  // Only a reopen has an opener to return to, so only a reopen moves focus.
  useEffect(() => {
    if (open && opener.current) ref.current?.focus();
  }, [open]);

  // Publish the banner's height so the page can keep content clear of it.
  useEffect(() => {
    const el = ref.current;
    if (!open || !el) return;
    const root = document.documentElement;
    const publish = () => root.style.setProperty("--cookie-h", `${el.offsetHeight}px`);
    publish();
    const observer = new ResizeObserver(publish);
    observer.observe(el);
    return () => {
      observer.disconnect();
      root.style.removeProperty("--cookie-h");
    };
  }, [open]);

  if (!open) return null;

  const choose = (accept: boolean) => {
    if (accept) acceptConsent();
    else rejectConsent();
    setOpen(false);
    opener.current?.focus();
    opener.current = null;
  };

  return (
    <div className="cookie-banner" role="region" aria-label={t(I18N.cookies.label, lang)} tabIndex={-1} ref={ref}>
      <p>
        {t(I18N.cookies.text, lang)}{" "}
        <Link href="/politica-cookies" hrefLang="es" prefetch={false}>
          {t(I18N.cookies.more, lang)}
        </Link>
      </p>
      <div className="cookie-actions">
        <button type="button" onClick={() => choose(true)}>
          {t(I18N.cookies.accept, lang)}
        </button>
        <button type="button" onClick={() => choose(false)}>
          {t(I18N.cookies.reject, lang)}
        </button>
      </div>
    </div>
  );
}
