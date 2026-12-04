import React, { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { DirectQuoteForm } from "@/components/DirectQuoteForm";
import PageTransition from "@/components/PageTransition";
import { ServicesAndProcess } from "@/components/ServicesAndProcess";
import { Home, ChevronRight, Globe2, Languages, FileText, Headphones, Video, Layers, Scale } from "lucide-react";
import { Link, useParams } from "react-router-dom";

export const ServicesPage: React.FC = () => {
  const [currentLang, setCurrentLang] = useState("EN");
  const [directFormOpen, setDirectFormOpen] = useState(false);
  const { category } = useParams<{ category?: string }>();

  const serviceCategories = [
    {
      slug: "interpretation",
      title: "Interpretation Services",
      icon: Languages,
      desc: "Accurate oral communication in legal, medical, corporate, and live or virtual event contexts.",
      details:
        "Our certified interpreters operate across Remote Video Interpretation (VRI), Over-the-Phone Interpretation (OPI), and On-Site Interpretation (OSI). We support court hearings, asylum interviews, medical consultations, and international hybrid summits.",
      features: [
        "Court-Certified Interpreters (USCIS, State & Federal Courts)",
        "HIPAA-Compliant Medical Interpreters",
        "Simultaneous & Consecutive Interpretation Modes",
        "High-density Multilingual Conference Equipment",
      ],
    },
    {
      slug: "translation",
      title: "Translation Services",
      icon: Globe2,
      desc: "Legal, medical, corporate, and personal documents translated with accuracy and cultural adaptation.",
      details:
        "Every document undergoes a strict multi-pass review workflow: primary native translation, domain-expert editing, and final proofreading. All translations come with an official Certificate of Accuracy.",
      features: [
        "Sworn, Certified & Apostilled Translations",
        "Legal Contracts, Patents, and Corporate Filings",
        "Medical Records & Clinical Trial Reports",
        "Academic Diplomas & Transcripts",
      ],
    },
    {
      slug: "transcription",
      title: "Transcription Services",
      icon: FileText,
      desc: "Audio and video converted into accurate text, ideal for interviews, legal evidence, and official records.",
      details:
        "We handle verbatim and clean transcription of single or multi-speaker audio recordings, including courtroom evidence, law enforcement wiretaps, focus groups, and corporate meetings.",
      features: [
        "Verbatim & Timestamped Audio/Video Transcripts",
        "Legal Evidence & Forensic Audio Transcription",
        "Strict NDA & HIPAA Security Protocols",
        "Multilingual Audio Transcription into English or Target Language",
      ],
    },
    {
      slug: "subtitling",
      title: "Subtitling Services",
      icon: Video,
      desc: "Synchronized and accessible subtitles for institutional, educational, and judicial content.",
      details:
        "Create global video content with timed closed captions, open captions, and localized subtitles formatted for broadcast, YouTube, Vimeo, and e-learning platforms.",
      features: [
        "Frame-Accurate Timecode Synchronization",
        "SRT, VTT, WebVTT & Hardcoded Subtitles",
        "Accessibility (SDH) Subtitles for Hard of Hearing",
        "Localization for Marketing & Corporate Films",
      ],
    },
    {
      slug: "dubbing-voice-over",
      title: "Dubbing & Voice-over",
      icon: Headphones,
      desc: "Audio adaptation in multiple languages, preserving emotion, clarity, and natural delivery.",
      details:
        "Native voice actors bring your video commercials, training modules, animations, and audiobooks to life in over 100 languages with broadcast-grade recording quality.",
      features: [
        "Native Professional Voice Talent",
        "Lip-Sync Dubbing & UN-Style Voiceover",
        "Professional Studio Mixing & Mastering",
        "Corporate Training & Commercial Audio",
      ],
    },
    {
      slug: "multilingual-desktop-publishing",
      title: "Multilingual Desktop Publishing (DTP)",
      icon: Layers,
      desc: "Formatting of complex materials (brochures, manuals, marketing flyers) matching exact original design layout.",
      details:
        "Our DTP specialists re-format translated text inside Adobe InDesign, Illustrator, Photoshop, and Canva files, handling right-to-left scripts (Arabic, Hebrew) and font expansion seamlessly.",
      features: [
        "InDesign, Illustrator & FrameMaker File Layouts",
        "Right-to-Left (RTL) & Complex Script Typesetting",
        "Print-Ready PDFs & Vector Graphics Adjustment",
        "Exact Visual Match to Source Document",
      ],
    },
    {
      slug: "audiovisual-for-justice-and-authorities",
      title: "Audiovisual for Justice and Authorities",
      icon: Scale,
      desc: "Specialized audiovisual localization and court-admissible evidence preparation for legal bodies.",
      details:
        "Tailored specifically for district attorneys, defense councils, law enforcement, and federal courts needing admissible translation of body-cam recordings, phone taps, and video evidence.",
      features: [
        "Court-Admissible Dual-Language Transcripts",
        "Certified Video Evidence Subtitling",
        "Chain of Custody Data Security",
        "Expert Witness Testimony Support",
      ],
    },
  ];

  const selectedService = category
    ? serviceCategories.find((s) => s.slug === category.toLowerCase())
    : null;

  return (
    <PageTransition>
    <div className="min-h-screen bg-slate-50 flex flex-col text-slate-800">
      <Header
        onDirectRequestClick={() => setDirectFormOpen(true)}
        currentLang={currentLang}
        onLanguageChange={setCurrentLang}
      />

      <main className="flex-grow">
        {/* Header Breadcrumb */}
        <section className="bg-slate-900 text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav className="flex items-center space-x-2 text-xs text-slate-400 mb-4">
              <Link to="/" className="hover:text-orange-400 flex items-center space-x-1">
                <Home className="w-3.5 h-3.5" />
                <span>Home page</span>
              </Link>
              <ChevronRight className="w-3 h-3 text-slate-600" />
              <Link to="/services" className="hover:text-orange-400">
                Services
              </Link>
              {selectedService && (
                <>
                  <ChevronRight className="w-3 h-3 text-slate-600" />
                  <span className="text-orange-400 font-semibold">{selectedService.title}</span>
                </>
              )}
            </nav>

            <h1 className="text-3xl sm:text-5xl font-extrabold font-serif text-white tracking-tight">
              {selectedService ? selectedService.title : "Our Services"}
            </h1>
            <p className="text-slate-300 text-sm sm:text-base mt-2 max-w-2xl">
              {selectedService
                ? selectedService.desc
                : "Complete linguistic and localization solutions tailored for businesses, law firms, healthcare institutions, and private individuals worldwide."}
            </p>
          </div>
        </section>

        {/* Selected Service Detail or Full Catalog */}
        {selectedService ? (
          <section className="py-16 bg-white">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
              <div className="bg-slate-50 rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
                <div className="w-16 h-16 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center">
                  <selectedService.icon className="w-8 h-8" />
                </div>
                <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
                  {selectedService.details}
                </p>

                <div className="pt-6 border-t border-slate-200">
                  <h3 className="font-bold text-slate-900 text-base mb-4 uppercase tracking-wider text-xs">
                    Key Features & Capabilities:
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {selectedService.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start space-x-3 bg-white p-4 rounded-xl border border-slate-200">
                        <div className="w-2 h-2 rounded-full bg-orange-600 mt-2 flex-shrink-0" />
                        <span className="text-xs sm:text-sm font-semibold text-slate-800">
                          {feat}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={() => setDirectFormOpen(true)}
                    className="px-8 py-3.5 bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs rounded-full shadow-md transition"
                  >
                    Request Quote for {selectedService.title}
                  </button>
                  <a
href="https://wa.me/8801930032701"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-8 py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-full transition text-center"
                  >
                    Speak with Specialist
                  </a>
                </div>
              </div>

              {/* Related Services */}
              <div className="space-y-6">
                <h3 className="text-xl font-bold font-serif text-slate-900">Explore Other Services</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {serviceCategories
                    .filter((s) => s.slug !== selectedService.slug)
                    .slice(0, 3)
                    .map((s, idx) => (
                      <Link
                        key={idx}
                        to={`/services/${s.slug}`}
                        className="p-6 bg-slate-50 hover:bg-orange-50/50 rounded-2xl border border-slate-200 hover:border-orange-300 transition space-y-2 group"
                      >
                        <h4 className="font-bold text-slate-900 text-sm group-hover:text-orange-600 transition">
                          {s.title}
                        </h4>
                        <p className="text-slate-500 text-xs line-clamp-2">{s.desc}</p>
                      </Link>
                    ))}
                </div>
              </div>
            </div>
          </section>
        ) : (
          <ServicesAndProcess 
            onRequestQuote={() => setDirectFormOpen(true)}
            onDirectRequest={() => setDirectFormOpen(true)} 
          />
        )}

        {directFormOpen && (
          <div className="p-8 bg-slate-100">
            <div className="max-w-4xl mx-auto bg-white rounded-3xl p-6 sm:p-10 shadow-2xl">
              <DirectQuoteForm onSuccess={() => setDirectFormOpen(false)} />
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
    </PageTransition>
  );
};

export default ServicesPage;
