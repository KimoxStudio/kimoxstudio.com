"use client";

import { useEffect, useState } from "react";
import { t, useLang } from "@/lib/lang";
import { I18N } from "@/lib/i18n";
import type { Lang } from "@/kx/langs";
import { REOPEN_EVENT, isCookieConsentEnabled } from "@/lib/cookie-consent";

// Footer button that reopens the consent banner. Absent while the feature is gated off.
export function CookieSettingsLink() {
  const [lang] = useLang() as [Lang];
  const [enabled, setEnabled] = useState(false);
  useEffect(() => setEnabled(isCookieConsentEnabled()), []);
  if (!enabled) return null;
  return (
    <button type="button" className="cookie-settings" onClick={() => window.dispatchEvent(new Event(REOPEN_EVENT))}>
      {t(I18N.cookies.settings, lang)}
    </button>
  );
}
