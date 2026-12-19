"use client";

import type { TemplateRenderProps } from "@/kx/template-types";
import { kxField, resolveLocalized } from "@/kx/localized";
import { useLang } from "@/lib/lang";
import type { Lang } from "@/kx/langs";
import { submitContact } from "@/app/actions/contact";
import { normalizePhone } from "@/lib/phone";
import { track } from "@vercel/analytics";
import { trackAdsConversion } from "@/lib/cookie-consent";
import { CONTACT_NEED_EVENT, SPONSOR_NEED_ES } from "@/lib/contact-need";
import { useEffect, useId, useMemo, useRef, useState, useTransition } from "react";
import type { z } from "zod";
import type { contactSectionSchema } from "./schema";

type Props = z.infer<typeof contactSectionSchema>;

const CONTACT_FEEDBACK = {
  sent: {
    es: "✓ Enviado. Te respondemos por email en menos de 24h.",
    en: "✓ Sent. We'll reply by email within 24h.",
    ja: "✓ 送信しました。24時間以内にメールで返信します。",
  },
  sent_whatsapp: {
    es: "✓ Enviado. Te escribimos por WhatsApp en menos de 24h.",
    en: "✓ Sent. We'll message you on WhatsApp within 24h.",
    ja: "✓ 送信しました。24時間以内にWhatsAppでご連絡します。",
  },
  rate_limited: {
    es: "Has enviado demasiados mensajes. Prueba en un rato.",
    en: "You have sent too many messages. Try again in a while.",
    ja: "短時間に送信が多すぎます。しばらく経ってからお試しください。",
  },
  too_fast: {
    es: "El formulario se envió demasiado rápido. ¿Eres un bot?",
    en: "The form was sent too quickly. Are you a bot?",
    ja: "フォームの送信が早すぎます。ボットでしょうか？",
  },
  invalid: {
    es: "Revisa los campos: hay algo que no encaja.",
    en: "Please check the fields, something doesn't fit.",
    ja: "入力内容を確認してください。",
  },
  send_failed: {
    es: "No pudimos enviar el mensaje. Escríbenos directamente al email.",
    en: "We couldn't send your message. Please email us directly.",
    ja: "送信できませんでした。メールでご連絡ください。",
  },
  generic: {
    es: "Algo salió mal. Inténtalo de nuevo en un momento.",
    en: "Something went wrong. Please try again.",
    ja: "エラーが発生しました。再度お試しください。",
  },
};

const NEW_TAB_NOTE: Record<Lang, string> = {
  es: "se abre en una pestaña nueva",
  en: "opens in a new tab",
  ja: "新しいタブで開きます",
};

const UI = {
  step: { es: "Paso", en: "Step", ja: "ステップ" },
  back: { es: "Atrás", en: "Back", ja: "戻る" },
  skip: { es: "Saltar", en: "Skip", ja: "スキップ" },
  optional: { es: "opcional", en: "optional", ja: "任意" },
  placeholder: { es: "Cuéntanos...", en: "Tell us...", ja: "..." },
  sending: { es: "Enviando…", en: "Sending…", ja: "送信中…" },
  note: { es: "Respuesta en menos de 24h", en: "Reply within 24h", ja: "返信は24時間以内" },
  again: { es: "Enviar otro mensaje", en: "Send another message", ja: "別のメッセージを送る" },
};

const FIELD_ERRORS = {
  name: { es: "Dinos tu nombre.", en: "Tell us your name.", ja: "お名前を入力してください。" },
  email: {
    es: "Escribe un email válido, como nombre@dominio.com.",
    en: "Enter a valid email, like name@domain.com.",
    ja: "有効なメールアドレスを入力してください（例：name@domain.com）。",
  },
  phone: {
    es: "Escribe un número válido. Si no es español, con prefijo: +44…",
    en: "Enter a valid number, with its country code: +44…",
    ja: "国番号付きの有効な番号を入力してください（例：+81…）。",
  },
};

type Channel = "whatsapp" | "email";
type FieldName = keyof typeof FIELD_ERRORS;

const CHANNELS: { id: Channel; label: string }[] = [
  { id: "whatsapp", label: "WhatsApp" },
  { id: "email", label: "Email" },
];

// Contact form in three short steps: what you need, budget, how we reply. The
// fields of step 3 depend on the reply channel. Keeps the honeypot and timing
// gate, and binds the `submitContact` server action (app/actions/contact.js).
export function ContactSectionComponent({ props }: TemplateRenderProps<Props>) {
  const [lang] = useLang() as [Lang];
  const uid = useId();
  const [step, setStep] = useState(0);
  const [needIdx, setNeedIdx] = useState<number | null>(null);
  const [budgetIdx, setBudgetIdx] = useState<number | null>(null);
  const [channel, setChannel] = useState<Channel>("whatsapp");
  const [errors, setErrors] = useState<FieldName[]>([]);
  const [status, setStatus] = useState<{ state: string; error: string | null }>({
    state: "idle",
    error: null,
  });
  const [pending, startTransition] = useTransition();
  const loadedAt = useMemo(() => Date.now(), []);
  const formRef = useRef<HTMLFormElement>(null);
  const moved = useRef(false);

  // After a step change the pressed button is gone, so focus goes to the new
  // question. Not on first render: that would scroll the page to the form.
  useEffect(() => {
    if (!moved.current) return;
    formRef.current?.querySelector<HTMLElement>("[data-step-title]")?.focus();
  }, [step, status.state === "sent"]);

  // A sponsorship request has no budget: skip that question.
  const skipsBudget = (i: number | null) => i != null && props.needs.es[i] === SPONSOR_NEED_ES;

  // Another section (the sponsorship band) can open the form with a need chosen.
  useEffect(() => {
    const onNeed = (e: Event) => {
      const i = props.needs.es.indexOf((e as CustomEvent<string>).detail);
      if (i < 0) return;
      setNeedIdx(i);
      setBudgetIdx(null);
      setStatus({ state: "idle", error: null });
      moved.current = true;
      setStep(skipsBudget(i) ? 2 : 1);
    };
    window.addEventListener(CONTACT_NEED_EVENT, onNeed);
    return () => window.removeEventListener(CONTACT_NEED_EVENT, onNeed);
  }, [props.needs.es]);

  const goTo = (next: number) => {
    moved.current = true;
    if (next > step) track("contact_step", { step: next + 1 });
    setStep(next);
  };

  const validate = (formData: FormData): FieldName[] => {
    const bad: FieldName[] = [];
    if (!String(formData.get("name") ?? "").trim()) bad.push("name");
    if (channel === "whatsapp" && !normalizePhone(formData.get("phone"))) bad.push("phone");
    if (channel === "email" && !/^\S+@\S+\.\S+$/.test(String(formData.get("email") ?? "").trim())) {
      bad.push("email");
    }
    return bad;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (step !== 2 || pending) return;
    const form = e.currentTarget;
    const formData = new FormData(form);
    const bad = validate(formData);
    setErrors(bad);
    if (bad.length) {
      form.querySelector<HTMLElement>(`[name="${bad[0]}"]`)?.focus();
      return;
    }
    // The studio reads the mail, so the chips travel in Spanish.
    formData.set("need", needIdx != null ? (props.needs.es[needIdx] ?? "") : "");
    formData.set("budget", budgetIdx != null ? (props.budgets.es[budgetIdx] ?? "") : "");
    formData.set("channel", channel);
    formData.set("loadedAt", String(loadedAt));
    formData.set("lang", lang);
    setStatus({ state: "sending", error: null });
    startTransition(async () => {
      try {
        const result = await submitContact(null, formData);
        if (result?.ok) {
          track("contact_sent", { channel });
          if (result.mode === "sent" && !skipsBudget(needIdx)) trackAdsConversion();
          moved.current = true;
          setStatus({ state: "sent", error: null });
        } else {
          const issues = "issues" in result && result.issues ? Object.keys(result.issues) : [];
          setErrors(issues.filter((k): k is FieldName => k in FIELD_ERRORS));
          setStatus({ state: "error", error: result?.error || "generic" });
        }
      } catch {
        setStatus({ state: "error", error: "generic" });
      }
    });
  };

  const restart = () => {
    moved.current = true;
    setStep(0);
    setNeedIdx(null);
    setBudgetIdx(null);
    setErrors([]);
    setStatus({ state: "idle", error: null });
  };

  const feedback = (key: string) =>
    (CONTACT_FEEDBACK[key as keyof typeof CONTACT_FEEDBACK] &&
      CONTACT_FEEDBACK[key as keyof typeof CONTACT_FEEDBACK][lang]) ||
    CONTACT_FEEDBACK.generic[lang];

  const chips = (
    items: string[],
    selected: number | null,
    onPick: (i: number) => void,
    field: string,
    labelId: string,
  ) => (
    <div className="step-chips" role="group" aria-labelledby={labelId}>
      {items.map((label, i) => (
        <button
          type="button"
          key={label}
          aria-pressed={selected === i}
          onClick={() => onPick(i)}
          {...kxField(`${field}.${lang}.${i}`)}
        >
          {label}
        </button>
      ))}
    </div>
  );

  const fieldAttrs = (name: FieldName) => ({
    id: `${uid}-${name}`,
    name,
    required: true,
    "aria-invalid": errors.includes(name),
    "aria-describedby": errors.includes(name) ? `${uid}-${name}-error` : undefined,
  });
  const fieldError = (name: FieldName) =>
    errors.includes(name) && (
      <p className="field-error" id={`${uid}-${name}-error`}>
        ! {FIELD_ERRORS[name][lang]}
      </p>
    );

  const stepTitles = [props.stepNeed, props.fieldBudget, props.stepReply];
  const titleId = `${uid}-title`;
  const sending = pending || status.state === "sending";
  const needs = resolveLocalized(props.needs, lang, "es") ?? [];
  const title = (resolveLocalized(props.title, lang, "es") ?? "").replace(
    /(algo|something|何か)/,
    (m) => `<em>${m}</em>`,
  );
  const budgets = resolveLocalized(props.budgets, lang, "es") ?? [];
  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <div className="head">
          <h2 dangerouslySetInnerHTML={{ __html: title }} />
        </div>
        <div className="grid">
          <div>
            <p className="body" {...kxField(`body.${lang}`)}>{resolveLocalized(props.body, lang, "es")}</p>
            <a href={`mailto:${props.email}`} className="email-big">
              <span className="or" {...kxField(`or.${lang}`)}>{resolveLocalized(props.or, lang, "es")}</span>
              <span className="em">{props.email}</span>
            </a>
            <div className="phone-big">
              <span className="or" {...kxField(`phoneLabel.${lang}`)}>
                {resolveLocalized(props.phoneLabel, lang, "es")}
              </span>
              <span className="em">{props.phoneDisplay}</span>
              <div className="phone-actions">
                <a
                  href={`https://wa.me/${props.phone.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  {...kxField(`whatsappLabel.${lang}`)}
                >
                  {resolveLocalized(props.whatsappLabel, lang, "es")}
                  <span className="visually-hidden"> ({NEW_TAB_NOTE[lang]})</span>
                </a>
                <a href={`tel:${props.phone}`} {...kxField(`callLabel.${lang}`)}>
                  {resolveLocalized(props.callLabel, lang, "es")}
                </a>
              </div>
            </div>
          </div>
          <form ref={formRef} onSubmit={handleSubmit} noValidate>
            {status.state === "sent" ? (
              <>
                <div className="form-feedback success" role="status" tabIndex={-1} data-step-title>
                  {feedback(channel === "whatsapp" ? "sent_whatsapp" : "sent")}
                </div>
                <button type="button" className="step-link" onClick={restart}>
                  {UI.again[lang]}
                </button>
              </>
            ) : (
              <>
                {/* Honeypot — hidden from real users, bots fill it. */}
                <div className="honeypot" aria-hidden="true">
                  <label>
                    Website
                    <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
                  </label>
                </div>
                <p className="step-count">
                  {UI.step[lang]} {step + 1} / 3
                </p>
                <h3 className="step-title" id={titleId} tabIndex={-1} data-step-title>
                  {resolveLocalized(stepTitles[step], lang, "es")}
                </h3>
                {step === 0 &&
                  chips(needs, needIdx, (i) => { setNeedIdx(i); setBudgetIdx(null); goTo(skipsBudget(i) ? 2 : 1); }, "needs", titleId)}
                {step === 1 && (
                  <>
                    {chips(budgets, budgetIdx, (i) => { setBudgetIdx(i); goTo(2); }, "budgets", titleId)}
                    <div className="step-nav">
                      <button type="button" className="step-link" onClick={() => goTo(0)}>
                        {UI.back[lang]}
                      </button>
                      <button
                        type="button"
                        className="step-link"
                        onClick={() => { setBudgetIdx(null); goTo(2); }}
                      >
                        {UI.skip[lang]}
                      </button>
                    </div>
                  </>
                )}
                {/* Hidden, not unmounted: going back keeps what was typed. */}
                <div hidden={step !== 2}>
                    <div className="step-chips" role="group" aria-labelledby={titleId}>
                      {CHANNELS.map((c) => (
                        <button
                          type="button"
                          key={c.id}
                          aria-pressed={channel === c.id}
                          onClick={() => { setChannel(c.id); setErrors([]); }}
                        >
                          {c.label}
                        </button>
                      ))}
                    </div>
                    <div className="form-row">
                      <div className="field">
                        <label htmlFor={`${uid}-name`}>{resolveLocalized(props.fieldName, lang, "es")}</label>
                        <input type="text" maxLength={120} autoComplete="name" {...fieldAttrs("name")} />
                        {fieldError("name")}
                      </div>
                      {channel === "whatsapp" ? (
                        <div className="field" key="phone">
                          <label htmlFor={`${uid}-phone`}>{resolveLocalized(props.fieldPhone, lang, "es")}</label>
                          <input type="tel" maxLength={40} autoComplete="tel" {...fieldAttrs("phone")} />
                          {fieldError("phone")}
                        </div>
                      ) : (
                        <div className="field" key="email">
                          <label htmlFor={`${uid}-email`}>{resolveLocalized(props.fieldEmail, lang, "es")}</label>
                          <input type="email" maxLength={200} autoComplete="email" {...fieldAttrs("email")} />
                          {fieldError("email")}
                        </div>
                      )}
                    </div>
                    <div className="field">
                      <label htmlFor={`${uid}-message`}>
                        <span>{resolveLocalized(props.fieldMessage, lang, "es")}</span>
                        <span className="opt">{UI.optional[lang]}</span>
                      </label>
                      <textarea
                        id={`${uid}-message`}
                        name="message"
                        maxLength={4000}
                        placeholder={UI.placeholder[lang]}
                      />
                    </div>
                    <div className="submit-row">
                      <button type="submit" className="btn-primary" disabled={sending}>
                        <span>{sending ? UI.sending[lang] : resolveLocalized(props.fieldSend, lang, "es")}</span>
                      </button>
                      <span className="note">{UI.note[lang]}</span>
                    </div>
                    <div className="step-nav">
                      <button type="button" className="step-link" onClick={() => goTo(skipsBudget(needIdx) ? 0 : 1)}>
                        {UI.back[lang]}
                      </button>
                    </div>
                </div>
                {status.state === "error" && step === 2 && (
                  <div className="form-feedback error" role="alert">
                    {feedback(status.error ?? "generic")}
                  </div>
                )}
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
