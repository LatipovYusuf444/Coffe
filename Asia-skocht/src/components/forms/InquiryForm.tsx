"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CircleAlert, CircleCheck, ClipboardCopy, Loader2, Minus, Package, Plus, Send, Store, Truck } from "lucide-react";
import clsx from "clsx";
import { useI18n } from "@/components/providers/I18nProvider";
import { useInquiry } from "@/components/providers/InquiryProvider";
import { products } from "@/data/products";
import {
  MAX_BOXES,
  MESSAGE_MAX,
  MIN_BOXES,
  emptyInquiry,
  inquiryFields,
  inquiryToText,
  submitInquiry,
  validateField,
  validateInquiry,
  type InquiryErrors,
  type InquiryField,
  type InquiryValues,
} from "@/lib/inquiry";
import { phoneHref, site } from "@/lib/site";
import { Button } from "@/components/ui/Button";

type Status = "idle" | "sending" | "sent" | "not_configured" | "error" | "spam";

export function InquiryForm() {
  const { t, locale } = useI18n();
  const { product: preselected, setProduct, note } = useInquiry();
  const [values, setValues] = useState<InquiryValues>(emptyInquiry);
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [touched, setTouched] = useState<Partial<Record<InquiryField, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [copied, setCopied] = useState(false);
  const startedAt = useRef(0);
  const summaryRef = useRef<HTMLDivElement>(null);
  const uid = useId();

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  // A “Request a quote” click elsewhere preselects the product here.
  useEffect(() => {
    if (!preselected) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- syncing external selection into the form
    setValues((v) => ({ ...v, product: preselected }));
    setErrors((e) => ({ ...e, product: undefined }));
  }, [preselected]);

  // The chosen size/colour goes into the message (replacing a previous auto-note).
  const lastNote = useRef("");
  useEffect(() => {
    if (!note.text) return;
    const line = `${t.inquiry.variantLine}: ${note.text}`;
     
    setValues((v) => {
      const rest = lastNote.current && v.message.startsWith(lastNote.current) ? v.message.slice(lastNote.current.length).trimStart() : v.message;
      lastNote.current = line;
      return { ...v, message: rest ? `${line}\n${rest}` : line };
    });
  }, [note, t.inquiry.variantLine]);

  const set = <K extends keyof InquiryValues>(key: K, value: InquiryValues[K]) => {
    setValues((prev) => {
      const next = { ...prev, [key]: value };
      // Clear an error immediately once the field becomes valid.
      if ((inquiryFields as string[]).includes(key) && errors[key as InquiryField] && validateField(key as InquiryField, next)) {
        setErrors((e) => ({ ...e, [key]: undefined }));
      }
      return next;
    });
    if (key === "product") setProduct(String(value));
    if (status !== "idle" && status !== "sending") setStatus("idle");
  };

  const blur = (field: InquiryField) => {
    setTouched((tch) => ({ ...tch, [field]: true }));
    setErrors((e) => ({ ...e, [field]: validateField(field, values) ? undefined : true }));
  };

  const productName = (id: string) =>
    id === "other" ? t.inquiry.productOther : (products.find((p) => p.id === id)?.name[locale] ?? id);

  const summaryText = inquiryToText(
    values,
    {
      title: t.inquiry.summaryTitle,
      name: t.inquiry.name,
      phone: t.inquiry.phone,
      company: t.inquiry.company,
      product: t.inquiry.product,
      quantity: t.inquiry.quantity,
      boxes: t.inquiry.boxes,
      delivery: t.inquiry.deliveryLabel,
      deliveryValue: values.delivery ? t.inquiry.deliveryYes : t.inquiry.deliveryNo,
      message: t.inquiry.message,
    },
    productName(values.product),
  );

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    const found = validateInquiry(values);
    setErrors(found);
    setTouched(Object.fromEntries(inquiryFields.map((f) => [f, true])));
    const firstInvalid = inquiryFields.find((f) => found[f]);
    if (firstInvalid) {
      document.getElementById(`inq-${firstInvalid}`)?.focus();
      return;
    }
    setStatus("sending");
    const result = await submitInquiry(values, { locale, startedAt: startedAt.current });
    setStatus(result.status);
    if (result.status === "sent") {
      setValues(emptyInquiry);
      setTouched({});
      setProduct("");
      startedAt.current = Date.now();
    }
    if (result.status === "spam") startedAt.current = Date.now();
    requestAnimationFrame(() => summaryRef.current?.focus());
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const err = (f: InquiryField) => Boolean(errors[f] && touched[f]);
  const describedBy = (f: InquiryField, hint?: boolean) =>
    [hint ? `inq-${f}-hint` : null, err(f) ? `inq-${f}-error` : null].filter(Boolean).join(" ") || undefined;

  const inputCls = (f?: InquiryField) =>
    clsx(
      "w-full rounded-2xl border bg-surface px-4 text-[16px] transition-colors outline-none placeholder:text-muted/60 focus:border-accent",
      f && err(f) ? "border-danger" : "border-line hover:border-line-strong",
    );

  const contactLinks = [
    phoneHref && { label: site.contacts.phone ?? "", href: phoneHref },
    site.contacts.telegram && { label: "Telegram", href: `https://t.me/${site.contacts.telegram}` },
    site.contacts.whatsapp && {
      label: "WhatsApp",
      href: `https://wa.me/${site.contacts.whatsapp}?text=${encodeURIComponent(summaryText)}`,
    },
    site.contacts.email && {
      label: "Email",
      href: `mailto:${site.contacts.email}?subject=${encodeURIComponent(t.inquiry.summaryTitle)}&body=${encodeURIComponent(summaryText)}`,
    },
  ].filter(Boolean) as { label: string; href: string }[];


  return (
    <form noValidate onSubmit={onSubmit} aria-describedby={`${uid}-req`} className="relative grid gap-5 sm:grid-cols-2">
      <p id={`${uid}-req`} className="sr-only">
        * — {t.inquiry.required}
      </p>

      <div>
        <FieldLabel optionalText={t.inquiry.optional} f="name">{t.inquiry.name}</FieldLabel>
        <input
          id="inq-name"
          name="name"
          autoComplete="name"
          required
          maxLength={80}
          value={values.name}
          onChange={(e) => set("name", e.target.value)}
          onBlur={() => blur("name")}
          aria-invalid={err("name")}
          aria-describedby={describedBy("name")}
          className={clsx(inputCls("name"), "h-13")}
        />
        <FieldError f="name" show={err("name")} text={t.inquiry.errors.name} />
      </div>

      <div>
        <FieldLabel optionalText={t.inquiry.optional} f="phone">{t.inquiry.phone}</FieldLabel>
        <input
          id="inq-phone"
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          required
          maxLength={24}
          placeholder="+998"
          value={values.phone}
          onChange={(e) => set("phone", e.target.value)}
          onBlur={() => blur("phone")}
          aria-invalid={err("phone")}
          aria-describedby={describedBy("phone", true)}
          className={clsx(inputCls("phone"), "h-13")}
        />
        <p id="inq-phone-hint" className="mt-1.5 text-xs text-muted">
          {t.inquiry.phoneHint}
        </p>
        <FieldError f="phone" show={err("phone")} text={t.inquiry.errors.phone} />
      </div>

      <div>
        <FieldLabel optionalText={t.inquiry.optional} f="company" optional>
          {t.inquiry.company}
        </FieldLabel>
        <input
          id="inq-company"
          name="company"
          autoComplete="organization"
          maxLength={120}
          value={values.company}
          onChange={(e) => set("company", e.target.value)}
          className={clsx(inputCls(), "h-13")}
        />
      </div>

      <div>
        <FieldLabel optionalText={t.inquiry.optional} f="product">{t.inquiry.product}</FieldLabel>
        <select
          id="inq-product"
          name="product"
          required
          value={values.product}
          onChange={(e) => set("product", e.target.value)}
          onBlur={() => blur("product")}
          aria-invalid={err("product")}
          aria-describedby={describedBy("product")}
          className={clsx(inputCls("product"), "h-13 appearance-none bg-[length:16px] bg-[right_1rem_center] bg-no-repeat pr-10", !values.product && "text-muted")}
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23999' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
          }}
        >
          <option value="" disabled>
            {t.inquiry.productPlaceholder}
          </option>
          {products.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name[locale]}
            </option>
          ))}
          <option value="other">{t.inquiry.productOther}</option>
        </select>
        <FieldError f="product" show={err("product")} text={t.inquiry.errors.product} />
      </div>

      <div>
        <FieldLabel optionalText={t.inquiry.optional} f="quantity">{t.inquiry.quantity}</FieldLabel>
        {/* Box stepper: minimum order is MIN_BOXES boxes */}
        <div className={clsx("flex h-13 items-center overflow-hidden rounded-2xl border bg-surface transition-colors focus-within:border-accent", err("quantity") ? "border-danger" : "border-line hover:border-line-strong")}>
          <button
            type="button"
            aria-label={t.inquiry.less}
            onClick={() => {
              set("quantity", String(Math.max(MIN_BOXES, (parseInt(values.quantity, 10) || MIN_BOXES) - 1)));
              setTouched((tch) => ({ ...tch, quantity: true }));
            }}
            className="grid h-full w-12 shrink-0 place-items-center text-muted transition-colors hover:bg-surface-2 hover:text-text"
          >
            <Minus aria-hidden className="size-4" />
          </button>
          <input
            id="inq-quantity"
            name="quantity"
            type="number"
            inputMode="numeric"
            min={MIN_BOXES}
            max={MAX_BOXES}
            step={1}
            required
            placeholder={String(MIN_BOXES)}
            value={values.quantity}
            onChange={(e) => set("quantity", e.target.value.replace(/\D/g, ""))}
            onBlur={() => blur("quantity")}
            aria-invalid={err("quantity")}
            aria-describedby={describedBy("quantity", true)}
            className="h-full w-full min-w-0 [appearance:textfield] bg-transparent text-center text-[16px] font-semibold tabular-nums outline-none [&::-webkit-inner-spin-button]:appearance-none"
          />
          <span className="pr-2 text-sm text-muted">{t.inquiry.boxes}</span>
          <button
            type="button"
            aria-label={t.inquiry.more}
            onClick={() => {
              set("quantity", String(Math.min(MAX_BOXES, Math.max(MIN_BOXES, (parseInt(values.quantity, 10) || MIN_BOXES - 1) + 1))));
              setTouched((tch) => ({ ...tch, quantity: true }));
            }}
            className="grid h-full w-12 shrink-0 place-items-center text-muted transition-colors hover:bg-surface-2 hover:text-text"
          >
            <Plus aria-hidden className="size-4" />
          </button>
        </div>
        <p id="inq-quantity-hint" className={clsx("mt-1.5 flex items-center gap-1.5 text-xs text-muted", err("quantity") && "sr-only")}>
          <Package aria-hidden className="size-3.5 text-accent-strong" />
          {t.inquiry.quantityHint}
        </p>
        <FieldError f="quantity" show={err("quantity")} text={t.inquiry.errors.quantity} />
      </div>

      <div>
        <span className="mb-2 flex text-sm font-medium">{t.inquiry.deliveryLabel}</span>
        <div role="radiogroup" aria-label={t.inquiry.deliveryLabel} className="grid h-13 grid-cols-2 gap-1 rounded-2xl border border-line bg-surface p-1">
          {([true, false] as const).map((d) => (
            <button
              key={String(d)}
              type="button"
              role="radio"
              aria-checked={values.delivery === d}
              onClick={() => set("delivery", d)}
              className={clsx(
                "flex items-center justify-center gap-1.5 rounded-xl text-sm font-medium transition-colors",
                values.delivery === d ? "bg-accent text-accent-contrast" : "text-muted hover:text-text",
              )}
            >
              {d ? <Truck aria-hidden className="size-4" /> : <Store aria-hidden className="size-4" />}
              {d ? t.inquiry.deliveryYes : t.inquiry.deliveryNo}
            </button>
          ))}
        </div>
        <p className="mt-1.5 text-xs text-muted">{values.delivery ? t.inquiry.deliveryHint : t.inquiry.pickupHint}</p>
      </div>

      <div className="sm:col-span-2">
        <FieldLabel optionalText={t.inquiry.optional} f="message" optional>
          {t.inquiry.message}
        </FieldLabel>
        <textarea
          id="inq-message"
          name="message"
          rows={4}
          value={values.message}
          onChange={(e) => set("message", e.target.value)}
          onBlur={() => blur("message")}
          aria-invalid={err("message")}
          aria-describedby={describedBy("message", true)}
          className={clsx(inputCls("message"), "resize-y py-3.5")}
        />
        <p id="inq-message-hint" className="mt-1.5 flex justify-between gap-4 text-xs text-muted">
          <span>{t.inquiry.messageHint}</span>
          <span className={clsx("tabular-nums", values.message.length > MESSAGE_MAX && "text-danger")}>
            {values.message.length}/{MESSAGE_MAX}
          </span>
        </p>
        <FieldError f="message" show={err("message")} text={t.inquiry.errors.message} />
      </div>

      {/* Honeypot: hidden from people and assistive tech, attractive to bots. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${uid}-website`}>Website</label>
        <input id={`${uid}-website`} name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={(e) => set("website", e.target.value)} />
      </div>

      <div className="sm:col-span-2">
        <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed">
          <input
            id="inq-consent"
            type="checkbox"
            checked={values.consent}
            onChange={(e) => {
              set("consent", e.target.checked);
              setTouched((tch) => ({ ...tch, consent: true }));
            }}
            aria-invalid={err("consent")}
            aria-describedby={describedBy("consent")}
            className="mt-0.5 size-5 shrink-0 accent-[var(--accent)]"
          />
          <span className="text-muted">
            {t.inquiry.consent}{" "}
            <span className="text-accent-strong" aria-hidden>
              *
            </span>
          </span>
        </label>
        <FieldError f="consent" show={err("consent")} text={t.inquiry.errors.consent} />
      </div>

      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center">
        <Button type="submit" size="lg" disabled={status === "sending"} aria-disabled={status === "sending"} className="sm:min-w-56">
          {status === "sending" ? (
            <>
              <Loader2 aria-hidden className="size-4 animate-spin" />
              {t.inquiry.sending}
            </>
          ) : (
            <>
              {t.inquiry.submit}
              <Send aria-hidden className="size-4" />
            </>
          )}
        </Button>
        {Object.values(errors).some(Boolean) && (
          <p className="text-sm text-danger" role="alert">
            {t.inquiry.errors.summary}
          </p>
        )}
      </div>

      <div ref={summaryRef} tabIndex={-1} aria-live="polite" className="outline-none sm:col-span-2">
        <AnimatePresence mode="wait">
          {status === "sent" && (
            <Feedback key="sent" tone="success" icon={<CircleCheck className="size-5" aria-hidden />}>
              <p className="font-medium">{t.inquiry.success}</p>
            </Feedback>
          )}
          {(status === "error" || status === "spam") && (
            <Feedback key="err" tone="danger" icon={<CircleAlert className="size-5" aria-hidden />}>
              <p className="font-medium">{status === "spam" ? t.inquiry.errors.tooFast : t.inquiry.failure}</p>
            </Feedback>
          )}
          {status === "not_configured" && (
            <Feedback key="nc" tone="neutral" icon={<CircleAlert className="size-5" aria-hidden />}>
              <p className="font-semibold">{t.inquiry.notConfiguredTitle}</p>
              <p className="mt-1 text-sm text-muted">{t.inquiry.notConfiguredText}</p>
              <pre className="mt-4 max-h-48 overflow-auto rounded-xl border border-line bg-bg p-4 font-sans text-sm whitespace-pre-wrap">{summaryText}</pre>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <Button variant="secondary" onClick={copy}>
                  <ClipboardCopy aria-hidden className="size-4" />
                  {copied ? t.inquiry.copied : t.inquiry.copy}
                </Button>
                {contactLinks.length > 0 && <span className="text-sm text-muted">{t.inquiry.via}</span>}
                {contactLinks.map((l) => (
                  <a key={l.label} href={l.href} {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="text-sm font-semibold text-accent-strong underline-offset-4 hover:underline">
                    {l.label}
                  </a>
                ))}
              </div>
            </Feedback>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}

function FieldLabel({ f, children, optional, optionalText }: { f: string; children: React.ReactNode; optional?: boolean; optionalText: string }) {
  return (
    <label htmlFor={`inq-${f}`} className="mb-2 flex items-baseline gap-1.5 text-sm font-medium">
      {children}
      {optional ? (
        <span className="text-xs font-normal text-muted">({optionalText})</span>
      ) : (
        <span className="text-accent-strong" aria-hidden>
          *
        </span>
      )}
    </label>
  );
}

function FieldError({ f, show, text }: { f: InquiryField; show: boolean; text: string }) {
  if (!show) return null;
  return (
    <p id={`inq-${f}-error`} className="mt-1.5 flex items-center gap-1.5 text-xs text-danger">
      <CircleAlert aria-hidden className="size-3.5 shrink-0" />
      {text}
    </p>
  );
}

function Feedback({ tone, icon, children }: { tone: "success" | "danger" | "neutral"; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -4 }}
      className={clsx(
        "flex gap-3 rounded-2xl border p-5",
        tone === "success" && "border-success/40 text-success",
        tone === "danger" && "border-danger/40 text-danger",
        tone === "neutral" && "border-line-strong bg-surface text-text",
      )}
    >
      <span className={clsx("mt-0.5 shrink-0", tone === "neutral" && "text-accent-strong")}>{icon}</span>
      <div className="min-w-0 flex-1">{children}</div>
    </motion.div>
  );
}
