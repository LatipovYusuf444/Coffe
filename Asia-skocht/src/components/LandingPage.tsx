"use client";

import { MotionConfig } from "motion/react";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/locales";
import { I18nProvider } from "@/components/providers/I18nProvider";
import { InquiryProvider } from "@/components/providers/InquiryProvider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BackToTop } from "@/components/layout/BackToTop";
import { Hero } from "@/components/hero/Hero";
import { ProductsSection } from "@/components/products/ProductsSection";
import { ViewerSection } from "@/components/sections/ViewerSection";
import { BrandStory } from "@/components/sections/BrandStory";
import { Manufacturing } from "@/components/manufacturing/Manufacturing";
import { Advantages } from "@/components/sections/Advantages";
import { Partners } from "@/components/sections/Partners";
import { InquirySection } from "@/components/sections/InquirySection";
import { Faq } from "@/components/faq/Faq";
import { Contact } from "@/components/sections/Contact";
import { LocaleMemory } from "@/components/providers/LocaleMemory";
import { Marquee } from "@/components/sections/Marquee";

export function LandingPage({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <I18nProvider locale={locale} dict={dict}>
      <MotionConfig reducedMotion="user">
        <InquiryProvider>
          <LocaleMemory />
          <a
            href="#main"
            className="fixed top-3 left-3 z-[100] -translate-y-24 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-accent-contrast transition-transform focus:translate-y-0"
          >
            {dict.nav.skip}
          </a>
          <Header />
          <main id="main" tabIndex={-1} className="outline-none">
            <Hero />
            <Marquee />
            <ProductsSection />
            <ViewerSection />
            <BrandStory />
            <Manufacturing />
            <Advantages />
            <Partners />
            <InquirySection />
            <Faq />
            <Contact />
          </main>
          <Footer />
          <BackToTop />
        </InquiryProvider>
      </MotionConfig>
    </I18nProvider>
  );
}
