/**
 * Inquiry form: validation + integration interface.
 *
 * To connect a real backend, set NEXT_PUBLIC_INQUIRY_ENDPOINT to an HTTPS URL
 * that accepts `POST application/json` with an `InquiryPayload` body and answers
 * 2xx on success. Without it, `submitInquiry` returns `not_configured` and the
 * UI tells the user honestly that nothing was sent.
 */
import { site } from "@/lib/site";

export interface InquiryValues {
  name: string;
  phone: string;
  company: string;
  product: string;
  /** Number of boxes (string from the input). Minimum order is MIN_BOXES. */
  quantity: string;
  /** true = delivery service, false = pickup. */
  delivery: boolean;
  message: string;
  consent: boolean;
  /** Honeypot — must stay empty (hidden from humans). */
  website: string;
}

export type InquiryField =
  | "name"
  | "phone"
  | "product"
  | "quantity"
  | "message"
  | "consent";
export type InquiryErrors = Partial<Record<InquiryField, true>>;

export const emptyInquiry: InquiryValues = {
  name: "",
  phone: "",
  company: "",
  product: "",
  quantity: "",
  delivery: true,
  message: "",
  consent: false,
  website: "",
};

export const MESSAGE_MAX = 1000;
/** Orders start at 5 boxes — 1–2 boxes are not sold. */
export const MIN_BOXES = 5;
export const MAX_BOXES = 100000;
/** Submissions faster than this after the form appears are treated as bots. */
export const MIN_FILL_MS = 2500;

export function isValidPhone(phone: string): boolean {
  const trimmed = phone.trim();
  if (!/^\+?[\d\s()-]+$/.test(trimmed)) return false;
  const digits = trimmed.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

export function validateField(field: InquiryField, v: InquiryValues): boolean {
  switch (field) {
    case "name":
      return v.name.trim().length >= 2 && v.name.trim().length <= 80;
    case "phone":
      return isValidPhone(v.phone);
    case "product":
      return v.product.trim().length > 0;
    case "quantity":
      return (
        /^\d+$/.test(v.quantity.trim()) &&
        Number(v.quantity) >= MIN_BOXES &&
        Number(v.quantity) <= MAX_BOXES
      );
    case "message":
      return v.message.length <= MESSAGE_MAX;
    case "consent":
      return v.consent;
  }
}

export const inquiryFields: InquiryField[] = [
  "name",
  "phone",
  "product",
  "quantity",
  "message",
  "consent",
];

export function validateInquiry(v: InquiryValues): InquiryErrors {
  const errors: InquiryErrors = {};
  for (const f of inquiryFields) if (!validateField(f, v)) errors[f] = true;
  return errors;
}

export interface InquiryPayload {
  name: string;
  phone: string;
  company?: string;
  product: string;
  /** Boxes, at least MIN_BOXES. */
  quantity: number;
  delivery: boolean;
  message?: string;
  locale: string;
  submittedAt: string;
}

export type SubmitResult =
  | { status: "sent" }
  | { status: "not_configured" }
  | { status: "spam" }
  | { status: "error"; message?: string };

export async function submitInquiry(
  values: InquiryValues,
  meta: { locale: string; startedAt: number },
  endpoint: string | null = site.inquiryEndpoint,
  fetchImpl: typeof fetch = fetch,
): Promise<SubmitResult> {
  // Bots usually fill hidden fields or submit instantly.
  if (values.website.trim() !== "" || Date.now() - meta.startedAt < MIN_FILL_MS)
    return { status: "spam" };
  if (!endpoint) return { status: "not_configured" };

  const payload: InquiryPayload = {
    name: values.name.trim(),
    phone: values.phone.trim(),
    company: values.company.trim() || undefined,
    product: values.product,
    quantity: Number(values.quantity),
    delivery: values.delivery,
    message: values.message.trim() || undefined,
    locale: meta.locale,
    submittedAt: new Date().toISOString(),
  };

  try {
    const res = await fetchImpl(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return res.ok
      ? { status: "sent" }
      : { status: "error", message: `HTTP ${res.status}` };
  } catch (e) {
    return {
      status: "error",
      message: e instanceof Error ? e.message : undefined,
    };
  }
}

/** Plain-text summary the user can copy or send via a verified messenger. */
export function inquiryToText(
  v: InquiryValues,
  labels: {
    title: string;
    name: string;
    phone: string;
    company: string;
    product: string;
    quantity: string;
    boxes: string;
    delivery: string;
    deliveryValue: string;
    message: string;
  },
  productName: string,
): string {
  const lines = [
    labels.title,
    `${labels.name}: ${v.name.trim()}`,
    `${labels.phone}: ${v.phone.trim()}`,
    v.company.trim() && `${labels.company}: ${v.company.trim()}`,
    `${labels.product}: ${productName}`,
    `${labels.quantity}: ${v.quantity.trim()} ${labels.boxes}`,
    `${labels.delivery}: ${labels.deliveryValue}`,
    v.message.trim() && `${labels.message}: ${v.message.trim()}`,
  ];
  return lines.filter(Boolean).join("\n");
}
