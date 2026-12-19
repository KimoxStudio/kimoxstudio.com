// Content shared by the home page and the service landing pages
// (app/[locale]/diseno-web-las-palmas, app/[locale]/desarrollo-apps-las-palmas),
// so the contact block and the footer are written once.
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_DISPLAY } from "@/lib/urls";
import { SERVICE_PAGES } from "@/lib/service-pages";
import { SPONSOR_NEED_ES } from "@/lib/contact-need";
import type { z } from "zod";
import type { contactSectionSchema } from "@/kx/templates/contact-section/schema";
import type { footerWordmarkSchema } from "@/kx/templates/footer-wordmark/schema";

export const CONTACT_PROPS = {
  title: { es: "¿Empezamos algo?", en: "Shall we start something?", ja: "何か始めませんか？" },
  body: {
    es: "Tres preguntas y listo. Respondemos en menos de 24h, por WhatsApp o por email, con preguntas, ideas o un plan.",
    en: "Three questions and you're done. We reply within 24h, by WhatsApp or email, with questions, ideas, or a plan.",
    ja: "質問は3つだけ。24時間以内に、WhatsAppまたはメールで質問・アイデア・計画をお返事します。",
  },
  or: { es: "o escríbenos a", en: "or email us at", ja: "またはメールで" },
  email: CONTACT_EMAIL,
  phone: CONTACT_PHONE,
  phoneDisplay: CONTACT_PHONE_DISPLAY,
  phoneLabel: { es: "o llámanos / WhatsApp", en: "or call / WhatsApp us", ja: "または電話 / WhatsApp" },
  whatsappLabel: { es: "WhatsApp", en: "WhatsApp", ja: "WhatsApp" },
  callLabel: { es: "Llamar", en: "Call", ja: "電話する" },
  stepNeed: { es: "¿Qué necesitas?", en: "What do you need?", ja: "何が必要ですか？" },
  stepReply: { es: "¿Cómo te respondemos?", en: "How should we reply?", ja: "どのようにお返事しましょうか？" },
  needs: {
    es: ["Una página web", "Una tienda online", "Una app o aplicación web", "IA para mi empresa", SPONSOR_NEED_ES, "Otra cosa"],
    en: ["A website", "An online store", "An app or web application", "AI for my business", "Sponsor my event", "Something else"],
    ja: ["ウェブサイト", "オンラインストア", "アプリ・ウェブアプリ", "会社のためのAI", "イベントの協賛", "その他"],
  },
  fieldName: { es: "Tu nombre", en: "Your name", ja: "お名前" },
  fieldEmail: { es: "Tu email", en: "Your email", ja: "メールアドレス" },
  fieldPhone: { es: "Tu número de WhatsApp", en: "Your WhatsApp number", ja: "WhatsAppの番号" },
  fieldBudget: { es: "¿Qué presupuesto tienes?", en: "What's your budget?", ja: "ご予算はどのくらいですか？" },
  fieldMessage: { es: "Cuéntanos la idea", en: "Tell us the idea", ja: "アイデアをどうぞ" },
  fieldSend: { es: "Enviar", en: "Send it", ja: "送信" },
  budgets: {
    es: ["< 1.000€", "1.000 – 5.000€", "5.000 – 15.000€", "15.000€ +", "Aún no lo sé"],
    en: ["< €1,000", "€1,000 – 5,000", "€5,000 – 15,000", "€15,000 +", "Not sure yet"],
    ja: ["1,000€未満", "1,000〜5,000€", "5,000〜15,000€", "15,000€以上", "まだ未定"],
  },
} satisfies z.infer<typeof contactSectionSchema>;

export const FOOTER_PROPS = {
  rights: {
    es: "© 2026 Kimox Studio · Hecho a mano en Las Palmas de Gran Canaria",
    en: "© 2026 Kimox Studio · Handcrafted in Las Palmas de Gran Canaria",
    ja: "© 2026 Kimox Studio · ラス・パルマス・デ・グラン・カナリアで手作り",
  },
  backToTop: { es: "Volver arriba ↑", en: "Back to top ↑", ja: "トップへ ↑" },
  blogLabel: { es: "Blog", en: "Blog", ja: "ブログ" },
  email: CONTACT_EMAIL,
  phone: CONTACT_PHONE,
  phoneDisplay: CONTACT_PHONE_DISPLAY,
  serviceLinks: SERVICE_PAGES.map(({ path, label }) => ({ href: path, label })),
} satisfies z.infer<typeof footerWordmarkSchema>;
