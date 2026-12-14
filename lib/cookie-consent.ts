// Cookie consent + Google Ads tag, client side only.
//
// The whole feature is HIDDEN while REQUIRE_PREVIEW_FLAG is true: nothing
// renders, no gtag is defined and no request goes to Google unless the URL has
// ?cookies=preview (remembered for the tab in sessionStorage). Launch = set
// REQUIRE_PREVIEW_FLAG to false.
//
// Known limitation (basic consent mode): gtag.js is not loaded until the visitor
// accepts, so if someone arrives from an ad click and navigates before accepting,
// the gclid in the URL is lost and that conversion cannot be attributed.

const REQUIRE_PREVIEW_FLAG = true;

const GOOGLE_ADS_ID = 'AW-18634427598';

// Conversion target for the contact form, "AW-18634427598/<label>". The label
// comes from Google Ads once the conversion action exists; while it is empty
// no conversion event is sent.
export const GOOGLE_ADS_CONVERSION_SEND_TO: string = '';

// Dispatched by the footer link to bring the banner back.
export const REOPEN_EVENT = 'kx:cookie-settings';

type ConsentChoice = 'granted' | 'denied';

const PREVIEW_KEY = 'kx-cookies-preview';
const CHOICE_KEY = 'kx-cookie-consent';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function isCookieConsentEnabled(): boolean {
  if (!REQUIRE_PREVIEW_FLAG) return true;
  const fromUrl = new URLSearchParams(window.location.search).get('cookies') === 'preview';
  try {
    if (fromUrl) window.sessionStorage.setItem(PREVIEW_KEY, '1');
    return fromUrl || window.sessionStorage.getItem(PREVIEW_KEY) === '1';
  } catch {
    return fromUrl;
  }
}

export function readChoice(): ConsentChoice | null {
  try {
    const value = window.localStorage.getItem(CHOICE_KEY);
    return value === 'granted' || value === 'denied' ? value : null;
  } catch {
    return null;
  }
}

function writeChoice(choice: ConsentChoice) {
  try {
    window.localStorage.setItem(CHOICE_KEY, choice);
  } catch {}
}

// Only conversion measurement is consented to: ad_personalization stays denied
// and analytics_storage is never set (no Google Analytics here).
function consentState(value: ConsentChoice) {
  return { ad_storage: value, ad_user_data: value };
}

let consentDefaulted = false;
let tagLoaded = false;

// Consent Mode v2: every type starts denied, before any tag can read it.
// gtag.js only understands the `arguments` object, not an array of them.
function defineGtag() {
  if (consentDefaulted) return;
  consentDefaulted = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    window.dataLayer?.push(arguments);
  };
  window.gtag('consent', 'default', { ...consentState('denied'), ad_personalization: 'denied' });
}

function loadGoogleTag() {
  if (tagLoaded) return;
  tagLoaded = true;
  window.gtag?.('js', new Date());
  window.gtag?.('config', GOOGLE_ADS_ID, { allow_ad_personalization_signals: false });
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`;
  document.head.appendChild(script);
}

/** Page load: define the denied defaults, and restore a previous "accept". */
export function initConsent() {
  defineGtag();
  if (readChoice() === 'granted') {
    window.gtag?.('consent', 'update', consentState('granted'));
    loadGoogleTag();
  }
}

export function acceptConsent() {
  writeChoice('granted');
  defineGtag();
  window.gtag?.('consent', 'update', consentState('granted'));
  loadGoogleTag();
}

// A reject never loads the tag; after a previous accept it tells the loaded tag to stop.
export function rejectConsent() {
  writeChoice('denied');
  window.gtag?.('consent', 'update', consentState('denied'));
}

/** Contact form sent. Only fires with a loaded tag, consent and a defined label. */
export function trackAdsConversion() {
  if (!tagLoaded || readChoice() !== 'granted' || !GOOGLE_ADS_CONVERSION_SEND_TO) return;
  window.gtag?.('event', 'conversion', { send_to: GOOGLE_ADS_CONVERSION_SEND_TO });
}
