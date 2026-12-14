// Shared content for Kimox Studio chrome — nav, footer, and site meta that
// render outside the kx-fw content-driven landing sections (those live in
// content/pages/index.json). ES / EN / JA. Each terminal value is { es, en, ja }.

import { CONTACT_EMAIL } from "./urls";

export const I18N = {
  meta: {
    email: CONTACT_EMAIL
  },

  nav: {
    services: { es: "/servicios", en: "/services", ja: "/サービス" },
    work: { es: "/proyectos", en: "/work", ja: "/プロジェクト" },
    ai: { es: "/ia", en: "/ai", ja: "/ai" },
    about: { es: "/nosotros", en: "/about", ja: "/私たち" },
    blog: { es: "/blog", en: "/blog", ja: "/ブログ" },
    kitDigital: { es: "/kit-digital", en: "/kit-digital", ja: "/kit-digital" },
    contact: { es: "Contacto", en: "Contact", ja: "お問い合わせ" },
    menuOpen: { es: "Abrir menú", en: "Open menu", ja: "メニューを開く" },
    menuClose: { es: "Cerrar menú", en: "Close menu", ja: "メニューを閉じる" }
  },

  footer: {
    rights: {
      es: "© 2026 Kimox Studio · Hecho a mano en Las Palmas de Gran Canaria",
      en: "© 2026 Kimox Studio · Handcrafted in Las Palmas de Gran Canaria",
      ja: "© 2026 Kimox Studio · ラス・パルマス・デ・グラン・カナリアで手作り"
    }
  },

  // Cookie banner and the footer link that reopens it (components/CookieBanner.tsx).
  cookies: {
    label: { es: "Cookies", en: "Cookies", ja: "Cookie" },
    text: {
      es: "Usamos cookies de Google Ads solo para medir si nuestros anuncios funcionan.",
      en: "We use Google Ads cookies only to measure whether our ads work.",
      ja: "Google広告のCookieは、広告の効果測定にのみ使用します。"
    },
    accept: { es: "Aceptar", en: "Accept", ja: "同意する" },
    reject: { es: "Rechazar", en: "Reject", ja: "拒否する" },
    more: { es: "Más info", en: "More info (ES)", ja: "詳細 (ES)" },
    settings: { es: "Ajustes de cookies", en: "Cookie settings", ja: "Cookie設定" }
  }
};
