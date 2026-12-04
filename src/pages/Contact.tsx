import React, { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { DirectQuoteForm } from "@/components/DirectQuoteForm";
import PageTransition from "@/components/PageTransition";
import { Home, ChevronRight, Phone, Mail, MessageSquare, ShieldCheck, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import { postTrackingEvent } from "@/lib/tracking";

export const ContactPage: React.FC = () => {
  const [currentLang, setCurrentLang] = useState("EN");
  const [directFormOpen, setDirectFormOpen] = useState(false);

  // Form State for Contact Message
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    privacyAgree: false,
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.privacyAgree) return;

    setIsSubmitting(true);

    try {
      await postTrackingEvent({
        type: "external_form_submission",
        timestamp: Date.now(),
        formId: "contact-form",
        formData: {
          first_name: formData.name,
          email: formData.email,
          phone: formData.phone,
        },
        formLabels: {
          first_name: "Full Name",
          email: "E-mail",
          phone: "Phone/WhatsApp",
        },
        url: window.location.href,
        title: document.title,
        path: window.location.pathname,
        userAgent: navigator.userAgent,
        trackingId: "tk_8de889eca3d941fe8d481ac2376a1699",
        locationId: "QZL5iOxFKqj4yZaUL1uh",
        projectId: "1785864621986601817",
        sessionId: crypto.randomUUID(),
        properties: {
          deviceType: /Mobile|Android|iPhone/i.test(navigator.userAgent) ? "mobile" : "desktop",
          source: "ai_studio",
          formName: "LingoCore Contact Page Form",
        },
      }, {
        customFields: {
          message_field: { value: formData.message, label: "Message" },
        },
      });
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
      setSubmitted(true);
    }
  };

  return (
    <PageTransition>
    <div className="min-h-screen bg-slate-50 flex flex-col text-slate-800">
      <Header
        onDirectRequestClick={() => setDirectFormOpen(true)}
        currentLang={currentLang}
        onLanguageChange={setCurrentLang}
      />

      <main className="flex-grow">
        {/* Contact Main Header & Form Section */}
        <section className="py-12 lg:py-16 bg-white border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Breadcrumb */}
            <nav className="flex items-center space-x-2 text-xs text-slate-400 mb-8">
              <Link to="/" className="hover:text-orange-600 flex items-center space-x-1">
                <Home className="w-3.5 h-3.5" />
                <span>Home page</span>
              </Link>
              <ChevronRight className="w-3 h-3 text-slate-300" />
              <span className="text-orange-600 font-semibold">Contact</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Left Column: Title & Form */}
              <div className="lg:col-span-6 space-y-6">
                <div>
                  <h1 className="text-3xl sm:text-5xl font-extrabold font-serif text-slate-900 tracking-tight">
                    Get in touch
                  </h1>
                  <p className="text-slate-600 text-sm sm:text-base mt-3">
                    We are ready to meet your communication needs. Contact us using the options beside.
                  </p>
                </div>

                {!submitted ? (
                  <form onSubmit={handleSubmit} className="space-y-4 pt-2">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                        Full Name <span className="text-orange-600">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Enter your name"
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                        E-mail <span className="text-orange-600">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="Enter your email"
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                        Phone/WhatsApp <span className="text-slate-400 font-normal">(Optional)</span>
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="(11) 00000-0000"
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                        Message <span className="text-orange-600">*</span>
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="How can we help you?"
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition"
                      />
                    </div>

                    <div className="flex items-start space-x-3 pt-2">
                      <input
                        type="checkbox"
                        id="privacy"
                        required
                        checked={formData.privacyAgree}
                        onChange={(e) => setFormData({ ...formData, privacyAgree: e.target.checked })}
                        className="mt-1 h-4 w-4 rounded border-slate-300 text-orange-600 focus:ring-orange-500"
                      />
                      <label htmlFor="privacy" className="text-xs text-slate-600 leading-normal">
                        Do you agree with our{" "}
                        <a href="#" className="text-orange-600 underline font-semibold">
                          Privacy Policy
                        </a>
                        .
                      </label>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm rounded-xl shadow-md transition disabled:opacity-50"
                    >
                      {isSubmitting ? "Sending..." : "Send the message"}
                    </button>
                  </form>
                ) : (
                  <div className="bg-orange-50 border border-orange-200 rounded-2xl p-8 text-center space-y-4 animate-in fade-in duration-300">
                    <CheckCircle2 className="w-12 h-12 text-orange-600 mx-auto" />
                    <h3 className="text-2xl font-bold text-slate-900 font-serif">
                      Thank you for getting in touch!
                    </h3>
                    <p className="text-slate-600 text-xs sm:text-sm">
                      Your message has been sent successfully. Our team will get in touch as soon as possible.
                    </p>
                  </div>
                )}
              </div>

              {/* Right Column: Hero Graphic */}
              <div className="lg:col-span-6">
                <div className="rounded-3xl overflow-hidden border border-slate-100 shadow-xl relative">
                  <img
                    src="https://vibe.filesafe.space/1785864621986601817/assets/306fd768-ae12-4bdb-a181-b9b3284d1355.jpg"
                    alt="LingoCore Support Specialists"
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Doubts / Direct Contact Details */}
        <section className="py-16 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-3xl font-serif font-bold text-slate-900">
                Still have questions?
              </h2>
              <p className="text-slate-600 text-sm mt-2">
                Reach out to us via WhatsApp, phone, or email below.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Phone Card */}
              <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm space-y-3">
                <div className="w-12 h-12 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center">
                  <Phone className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-slate-900 text-base">Phone</h3>
                <a
href="tel:+12675202556"
                  className="block font-extrabold text-orange-600 text-lg hover:underline"
                >
                  +1 (267) 520-2556
                </a>
                <p className="text-xs text-slate-500">
                  General – English, Spanish, and Portuguese
                </p>
              </div>

              {/* Email Card */}
              <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm space-y-3">
                <div className="w-12 h-12 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center">
                  <Mail className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-slate-900 text-base">Email</h3>
                <a
                  href="mailto:info@lingocore.org"
                  className="block font-extrabold text-orange-600 text-lg hover:underline"
                >
                  info@lingocore.org
                </a>
                <p className="text-xs text-slate-500">
                  Direct inquiry & document submissions
                </p>
              </div>

              {/* WhatsApp Card */}
              <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm space-y-3">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-slate-900 text-base">WhatsApp</h3>
<a
                  href="https://wa.me/8801930032701"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block font-extrabold text-emerald-600 text-lg hover:underline"
                >
                  +880 19300-32701
                </a>
              </div>
            </div>

            <div className="mt-12 bg-white rounded-2xl p-6 border border-slate-200 text-center max-w-3xl mx-auto text-xs text-slate-600">
              Personalized <strong className="text-slate-900">support</strong> available remotely via Zoom, Teams, Google Meet, or in person in serviced regions.
            </div>
          </div>
        </section>

        {/* Form Request Section trigger */}
        <section className="py-12 bg-slate-900 text-white text-center">
          <div className="max-w-3xl mx-auto px-4 space-y-4">
            <h3 className="text-2xl font-serif font-bold">
              Send your material for an immediate quote
            </h3>
            <p className="text-xs text-slate-300">
              Fill in your details, attach the files, or paste the content link. We'll get back to you with a timeframe and price within a few business hours.
            </p>
            <button
              onClick={() => setDirectFormOpen(true)}
              className="px-8 py-3.5 bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs rounded-full shadow-lg transition"
            >
              Open Direct Quote Wizard
            </button>
          </div>
        </section>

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

export default ContactPage;
