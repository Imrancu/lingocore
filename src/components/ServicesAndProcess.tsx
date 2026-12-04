import React from "react";
import {
  Mic,
  Languages,
  FileText,
  Subtitles,
  Volume2,
  Layout,
  ArrowRight,
  Send,
  HelpCircle,
  Headphones,
  CheckCircle2,
} from "lucide-react";

interface ServicesAndProcessProps {
  onRequestQuote: () => void;
  onDirectRequest: () => void;
}

export const ServicesAndProcess: React.FC<ServicesAndProcessProps> = ({
  onRequestQuote,
  onDirectRequest,
}) => {
  const specialties = [
    {
      title: "Interpretation",
      icon: <Mic className="w-7 h-7 text-orange-600" />,
      description:
        "Accurate oral communication in legal, medical, corporate, and live or virtual event contexts.",
      href: "#services",
    },
    {
      title: "Translation",
      icon: <Languages className="w-7 h-7 text-orange-600" />,
      description:
        "Legal, medical, corporate, and personal documents translated with accuracy and cultural adaptation.",
      href: "#services",
    },
    {
      title: "Transcription",
      icon: <FileText className="w-7 h-7 text-orange-600" />,
      description:
        "Audio and video converted into accurate text, ideal for interviews, legal evidence, and official records.",
      href: "#services",
    },
    {
      title: "Subtitling",
      icon: <Subtitles className="w-7 h-7 text-orange-600" />,
      description:
        "Synchronized and accessible subtitles for institutional, educational, and judicial content.",
      href: "#services",
    },
    {
      title: "Dubbing & Voice-over",
      icon: <Volume2 className="w-7 h-7 text-orange-600" />,
      description:
        "Audio adaptation in multiple languages, preserving emotion, clarity, and natural delivery.",
      href: "#services",
    },
    {
      title: "Multilingual Desktop Publishing",
      icon: <Layout className="w-7 h-7 text-orange-600" />,
      description:
        "Formatting of materials (brochures, manuals, marketing) ensuring visual precision across scripts.",
      href: "#services",
    },
  ];

  const processSteps = [
    {
      step: "01",
      title: "Request a quote",
      description:
        "Send copies of your documents and receive a quick estimate and deadline.",
      icon: <Send className="w-6 h-6 text-orange-600" />,
    },
    {
      step: "02",
      title: "Clear your doubts",
      description: "Contact our team via WhatsApp, email, or phone.",
      icon: <HelpCircle className="w-6 h-6 text-orange-600" />,
    },
    {
      step: "03",
      title: "Customer service",
      description:
        "Stay updated by receiving notifications from our business consultants.",
      icon: <Headphones className="w-6 h-6 text-orange-600" />,
    },
    {
      step: "04",
      title: "Receive your translations",
      description:
        "Receive your translations and apostilles by email or at home, in Brazil or abroad.",
      icon: <CheckCircle2 className="w-6 h-6 text-orange-600" />,
    },
  ];

  return (
    <div id="services">
      {/* Services Specialties Section */}
      <section className="py-20 lg:py-28 services-light-bg relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block uppercase tracking-wider text-xs font-bold text-orange-600 bg-orange-100/80 px-4 py-1.5 rounded-full mb-3">
              Our Services
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-slate-900 leading-tight">
              Specialties of <span className="text-orange-600">LingoCore</span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-600">
              We offer complete solutions in translation, interpreting, and linguistic services, always with quality and precision.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {specialties.map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl p-8 border border-slate-100 card-shadow card-hover-shadow flex flex-col justify-between group"
              >
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-orange-50 flex items-center justify-center mb-6 group-hover:bg-orange-600 group-hover:text-white transition duration-300">
                    <div className="group-hover:text-white transition duration-300">
                      {item.icon}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-orange-600 transition">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>

                <a
                  href={item.href}
                  onClick={onDirectRequest}
                  className="inline-flex items-center text-sm font-bold text-orange-600 hover:text-orange-800 transition group/link pt-2"
                >
                  <span>Access service</span>
                  <ArrowRight className="w-4 h-4 ml-2 transform group-hover/link:translate-x-1 transition" />
                </a>
              </div>
            ))}
          </div>

          {/* Action Buttons below Specialties */}
          <div className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
href="https://wa.me/8801930032701"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-3.5 bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm rounded-full shadow-lg shadow-orange-600/20 transition text-center"
            >
              Request a quote
            </a>
            <button
              onClick={onDirectRequest}
              className="w-full sm:w-auto px-8 py-3.5 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 font-bold text-sm rounded-full shadow-sm transition text-center"
            >
              See all services
            </button>
          </div>

        </div>
      </section>

      {/* Process Workflow Section */}
      <section className="py-20 lg:py-28 bg-slate-50/70 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block uppercase tracking-wider text-xs font-bold text-orange-600 bg-orange-100/80 px-4 py-1.5 rounded-full mb-3">
              Our Process
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-slate-900 leading-tight">
              From request to final results
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-600">
              Well-defined processes that combine technology, experience, and human service.
            </p>
          </div>

          {/* Steps Timeline Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {processSteps.map((step, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-md transition relative flex flex-col items-start"
              >
                <div className="flex items-center justify-between w-full mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-orange-50 flex items-center justify-center">
                    {step.icon}
                  </div>
                  <span className="text-2xl font-black text-slate-200 tracking-wider">
                    {step.step}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>
    </div>
  );
};
