import React, { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import PageTransition from "@/components/PageTransition";
import { Home, ChevronRight, Shield, FileText, Lock, Eye, Cookie, Mail, Globe, UserCheck } from "lucide-react";
import { Link } from "react-router-dom";

export const PrivacyPolicy: React.FC = () => {
  const [currentLang, setCurrentLang] = useState("EN");

  const lastUpdated = "August 4, 2026";

  const sections = [
    {
      icon: FileText,
      title: "1. Introduction",
      body: [
        "LingoCore, LLC (\"we,\" \"our,\" or \"us\") is a language services agency providing translation, interpretation, transcription, subtitling, dubbing, voice-over, and multilingual desktop publishing services. We are committed to protecting the privacy of our clients, website visitors, and business partners.",
        "This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services. By accessing our website or engaging our services, you consent to the practices described in this policy.",
      ],
    },
    {
      icon: Eye,
      title: "2. Information We Collect",
      body: [
        "We collect information that you provide directly to us, such as your name, email address, phone number, company name, and project details when you submit a quote request, contact us, or register for our services.",
        "We also automatically collect certain technical data when you visit our website, including your IP address, browser type, device information, pages visited, and usage statistics. This data is gathered through cookies and similar technologies.",
        "For interpretation and translation projects, we may receive confidential documents and materials. These are handled under strict confidentiality protocols and non-disclosure agreements (NDAs) where applicable.",
      ],
    },
    {
      icon: UserCheck,
      title: "3. How We Use Your Information",
      body: [
        "We use your personal information to: (a) provide and manage our language services, (b) respond to inquiries and quote requests, (c) communicate with you about projects and deadlines, (d) process payments and maintain billing records, (e) improve our website and service offerings, and (f) send important updates and, where consented, marketing communications.",
        "We do not sell, rent, or trade your personal information to third parties. Client project materials and documents are used solely for the purpose of delivering the requested service.",
      ],
    },
    {
      icon: Globe,
      title: "4. Information Sharing & Disclosure",
      body: [
        "We may share your information with trusted third-party service providers who assist us in operating our business, such as payment processors and cloud storage providers. These parties are bound by confidentiality obligations.",
        "We may also disclose information when required by law, court order, or government regulation, particularly in the context of legal interpretation and certified translation services for courts and immigration authorities.",
        "Our linguists and interpreters are bound by professional confidentiality standards and, where applicable, signed NDAs to protect client materials.",
      ],
    },
    {
      icon: Lock,
      title: "5. Data Security",
      body: [
        "We implement industry-standard technical and organizational measures to protect your personal information and project materials, including encrypted storage, access controls, and secure file transfer protocols.",
        "Despite these safeguards, no method of transmission over the internet or electronic storage is 100% secure. We cannot guarantee absolute security but strive to protect your information using commercially acceptable means.",
      ],
    },
    {
      icon: Cookie,
      title: "6. Cookies & Tracking Technologies",
      body: [
        "Our website uses cookies and similar technologies to enhance your browsing experience, analyze website traffic, and remember your preferences. You may control cookies through your browser settings, and our cookie consent banner allows you to accept or decline non-essential cookies.",
        "Essential cookies are necessary for the website to function properly and cannot be disabled. Analytics cookies help us understand how visitors interact with our site so we can improve its performance.",
      ],
    },
    {
      icon: Shield,
      title: "7. Your Privacy Rights",
      body: [
        "Depending on your jurisdiction, you may have the right to: (a) access the personal information we hold about you, (b) request correction of inaccurate information, (c) request deletion of your personal data, (d) object to or restrict certain processing, and (e) withdraw consent for marketing communications at any time.",
        "To exercise any of these rights, please contact us using the information provided in the Contact section below. We will respond to your request within a reasonable timeframe and in accordance with applicable law.",
      ],
    },
    {
      icon: Mail,
      title: "8. Contact Us",
      body: [
        "If you have questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us:",
"LingoCore, LLC — Email: privacy@lingocore.org — Phone: +1 (267) 520-2556 — WhatsApp: wa.me/8801930032701",
        "We are committed to resolving any privacy-related inquiries promptly and transparently.",
      ],
    },
  ];

  return (
    <PageTransition>
      <div className="min-h-screen bg-slate-50 flex flex-col text-slate-800">
        <Header
          onDirectRequestClick={() => (window.location.href = "/contact")}
          currentLang={currentLang}
          onLanguageChange={setCurrentLang}
        />

        <main className="flex-grow">
          {/* Hero Section */}
          <section className="bg-slate-950 text-white pt-12 pb-16 relative overflow-hidden">
            <div className="absolute inset-0 pointer-events-none opacity-20 bg-[radial-gradient(#ea580c_1px,transparent_1px)] [background-size:16px_16px]" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              {/* Breadcrumb */}
              <nav className="flex items-center space-x-2 text-xs text-slate-400 mb-8">
                <Link to="/" className="hover:text-orange-400 flex items-center space-x-1">
                  <Home className="w-3.5 h-3.5" />
                  <span>Home page</span>
                </Link>
                <ChevronRight className="w-3 h-3 text-slate-600" />
                <span className="text-orange-400 font-semibold">Privacy Policy</span>
              </nav>

              <div className="flex items-center space-x-4">
                <div className="w-14 h-14 rounded-2xl bg-orange-600/20 border border-orange-600/30 text-orange-500 flex items-center justify-center">
                  <Shield className="w-7 h-7" />
                </div>
                <div>
                  <h1 className="text-4xl sm:text-5xl font-extrabold font-serif tracking-tight text-white">
                    Privacy Policy
                  </h1>
                  <p className="text-sm text-slate-400 mt-2">
                    Last updated: {lastUpdated}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Content Section */}
          <section className="py-16 bg-white">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="prose prose-slate max-w-none">
                <p className="text-slate-600 text-base leading-relaxed mb-12">
                  At LingoCore, LLC, your privacy is fundamental to us. This Privacy Policy describes how we collect, use, and protect your information when you use our language services or visit our website. We are committed to full transparency and compliance with applicable data protection laws.
                </p>

                <div className="space-y-12">
                  {sections.map((section, idx) => {
                    const IconComponent = section.icon;
                    return (
                      <div key={idx} className="scroll-mt-20">
                        <div className="flex items-center space-x-3 mb-4">
                          <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center flex-shrink-0">
                            <IconComponent className="w-5 h-5" />
                          </div>
                          <h2 className="text-xl sm:text-2xl font-serif font-bold text-slate-900">
                            {section.title}
                          </h2>
                        </div>
                        <div className="pl-0 sm:pl-13 space-y-3 text-slate-600 text-sm sm:text-base leading-relaxed">
                          {section.body.map((para, pIdx) => (
                            <p key={pIdx}>{para}</p>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* Quick Navigation Sidebar (sticky on desktop) */}
          <section className="py-12 bg-slate-50 border-t border-slate-100">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-100 shadow-sm">
                <h3 className="text-lg font-serif font-bold text-slate-900 mb-4">
                  Need more information?
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  If you have any questions about our privacy practices or how we handle your data, our team is here to help.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    to="/contact"
                    className="px-6 py-3 bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs rounded-full shadow-md transition text-center"
                  >
                    Contact Us
                  </Link>
                  <Link
                    to="/about-us"
                    className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-full transition text-center"
                  >
                    Learn About Us
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </PageTransition>
  );
};

export default PrivacyPolicy;
