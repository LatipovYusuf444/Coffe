import { describe, expect, it, beforeAll } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { I18nProvider } from "@/components/providers/I18nProvider";
import { InquiryProvider } from "@/components/providers/InquiryProvider";
import { Faq } from "@/components/faq/Faq";
import { InquiryForm } from "@/components/forms/InquiryForm";
import uz from "@/locales/uz";

beforeAll(() => {
  // jsdom lacks these browser APIs.
  window.matchMedia ??= ((q: string) => ({
    matches: false,
    media: q,
    addEventListener() {},
    removeEventListener() {},
    addListener() {},
    removeListener() {},
    onchange: null,
    dispatchEvent: () => false,
  })) as unknown as typeof window.matchMedia;
  globalThis.IntersectionObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
    takeRecords() {
      return [];
    }
  } as unknown as typeof IntersectionObserver;
});

const wrap = (ui: React.ReactNode) =>
  render(
    <I18nProvider locale="uz" dict={uz}>
      <InquiryProvider>{ui}</InquiryProvider>
    </I18nProvider>,
  );

describe("FAQ accordion", () => {
  it("toggles answers with aria-expanded", async () => {
    wrap(<Faq />);
    const q2 = screen.getByRole("button", { name: uz.faq.items[1]!.q });
    expect(q2).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(q2);
    expect(q2).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText(uz.faq.items[1]!.a)).toBeInTheDocument();
  });
});

describe("Inquiry form", () => {
  it("shows accessible errors on empty submit", async () => {
    wrap(<InquiryForm />);
    await userEvent.click(screen.getByRole("button", { name: uz.inquiry.submit }));
    expect(screen.getByLabelText(new RegExp(uz.inquiry.name))).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByText(uz.inquiry.errors.phone)).toBeInTheDocument();
    expect(screen.getByRole("alert")).toHaveTextContent(uz.inquiry.errors.summary);
  });
});
