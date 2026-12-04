import React, { useState } from "react";
import { Header } from "../components/Header";
import { HeroSection } from "../components/HeroSection";
import { ServicesAndProcess } from "../components/ServicesAndProcess";
import { BenefitsAndTestimonials } from "../components/BenefitsAndTestimonials";
import ServiceEstimator from "../components/ServiceEstimator";
import { DirectQuoteForm } from "../components/DirectQuoteForm";
import { Footer } from "../components/Footer";
import PageTransition from "@/components/PageTransition";

export default function Index() {
  const [currentLang, setCurrentLang] = useState("EN");

  const scrollToForm = () => {
    const el =
      document.getElementById("quote-form-card") ||
      document.getElementById("form-request");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <PageTransition>
      <div className="min-h-screen bg-background text-foreground flex flex-col font-sans">
      
      {/* Header */}
      <Header
        onDirectRequestClick={scrollToForm}
        currentLang={currentLang}
        onLanguageChange={(lang) => setCurrentLang(lang)}
      />

      {/* Main Content Sections */}
      <main className="flex-grow">
        <HeroSection
          onRequestQuote={scrollToForm}
          onDirectRequest={scrollToForm}
        />

        <ServicesAndProcess
          onRequestQuote={scrollToForm}
          onDirectRequest={scrollToForm}
        />

        <ServiceEstimator onRequestQuote={scrollToForm} />

        <BenefitsAndTestimonials
          onDirectRequest={scrollToForm}
          onRequestQuote={scrollToForm}
        />

        <DirectQuoteForm onSuccess={() => {}} />
      </main>

      {/* Footer */}
      <Footer />

    </div>
    </PageTransition>
  );
}
