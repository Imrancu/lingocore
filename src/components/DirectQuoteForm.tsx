import React, { useState } from "react";
import { CheckCircle, Upload, ArrowRight, ArrowLeft, Send, Sparkles, AlertCircle, FileCheck } from "lucide-react";
import { postTrackingEvent } from "@/lib/tracking";

export { postTrackingEvent };

interface DirectQuoteFormProps {
  onSuccess?: () => void;
}

export const DirectQuoteForm: React.FC<DirectQuoteFormProps> = ({ onSuccess }) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    urgency: "Regular deadline",
    serviceType: "Translation",
    sourceLang: "English",
    targetLang: "Spanish",
    thematicArea: "Legal",
    materialLink: "",
    validationType: "Certified translation",
    authorizeContact: true,
  });

  const languageOptions = [
    "English",
    "Spanish",
    "Portuguese",
    "French",
    "German",
    "Italian",
    "Mandarin",
    "Japanese",
    "Arabic",
    "Russian",
    "American Sign Language (ASL)",
    "Haitian Creole",
    "Korean",
    "Vietnamese",
    "Hindi",
    "Dutch",
    "Polish",
    "Ukrainian",
  ];

  const serviceOptions = [
    "Translation",
    "Interpretation",
    "Conference Interpretation",
    "Medical Interpretation",
    "Legal Interpretation",
    "Transcription",
    "Subtitling",
    "Dubbing & Voice-over",
    "Multilingual Desktop Publishing",
    "Video Remote Interpretation (VRI)",
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const trackingPayload = {
      type: "external_form_submission" as const,
      timestamp: Date.now(),
      formId: "direct-quote-request",
      formData: {
        first_name: formData.fullName,
        email: formData.email,
        phone: formData.phone,
      },
      formLabels: {
        first_name: "Full Name",
        email: "Professional Email",
        phone: "Phone / WhatsApp",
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
        deviceType: /Mobile|Android|iPhone/i.test(navigator.userAgent)
          ? "mobile"
          : "desktop",
        source: "ai_studio",
        projectId: "1785864621986601817",
        formName: "LingoCore Quote Request",
      },
    };

    postTrackingEvent(trackingPayload, {
      customFields: {
        N4ybMYzqGXweMnh03AMb: { value: formData.urgency, label: "Level of Urgency" },
        NyAl3sWFJ6i5sKeqeFJr: { value: formData.serviceType, label: "Type of Service" },
        FscgTdFzzeY3ypYOfw5S: { value: formData.sourceLang, label: "Source Language" },
        F9TgniUhZQlHvthKTVRJ: { value: formData.targetLang, label: "Target Language" },
        XHUS96E5STcc8oFDvj8X: { value: formData.thematicArea, label: "Thematic Area" },
        k0rN5UzB6Qwy6wMJfFt9: { value: formData.materialLink, label: "Material Link" },
        epn3nw0LSWX1o61cGb1o: { value: formData.validationType, label: "Type of Validation" },
        uvHErDi7mTmsLokiDRfL: { value: formData.authorizeContact, label: "Authorize Contact" },
      },
    });

    setTimeout(() => {
      setIsSubmitting(false);
      setStep(4); // Success screen
      if (onSuccess) onSuccess();
    }, 1200);
  };

  return (
    <div id="form-request" className="py-20 lg:py-28 text-white relative" style={{ backgroundColor: "#3d0d05" }}>
      
      {/* Elevate Communication Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-orange-900 via-orange-800 to-red-950 p-8 sm:p-12 border border-orange-500/20 shadow-2xl">
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <span className="uppercase tracking-wider text-xs font-bold text-orange-300 bg-orange-500/20 px-3.5 py-1 rounded-full mb-3 inline-block">
                Get In Touch
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white mb-4">
                Elevate the quality of your communication
              </h2>
              <p className="text-blue-100 text-base mb-8">
                Increase your team&apos;s productivity and earn your clients&apos; trust with excellence-driven services.
              </p>

              <div className="flex flex-wrap gap-4">
                <a
href="https://wa.me/8801930032701"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 bg-orange-600 hover:bg-orange-500 text-white font-bold text-sm rounded-full shadow-lg transition"
                >
                  Speak with a Consultant
                </a>
                <a
                  href="#form-request"
                  className="px-6 py-3 bg-white text-slate-900 font-bold text-sm rounded-full hover:bg-slate-100 transition"
                >
                  Submit a Direct Request
                </a>
              </div>
            </div>

            <div className="relative hidden lg:flex justify-center">
              <img
                src="https://vibe.filesafe.space/1785864621986601817/assets/0561ecbf-5276-42ec-acf1-52dbe09dceae.png"
                alt="Global Connection Globe"
                className="w-full max-w-sm rounded-2xl shadow-xl border border-white/10"
              />
            </div>
          </div>

        </div>
      </div>

      {/* Main Request Form Container */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white mb-3">
            Send your material for an immediate quote
          </h2>
<p className="text-slate-300 text-sm max-w-xl mx-auto">
            Fill in your details, attach the files, or paste the content link. We&apos;ll get back to you with a timeframe and price within a few business hours.
          </p>
        </div>

        {/* Form Wizard Container */}
        <div className="bg-slate-800/90 rounded-3xl p-6 sm:p-10 border border-slate-700 shadow-2xl backdrop-blur-md">
          
          {step < 4 && (
            <>
              {/* Stepper Progress Header */}
              <div className="grid grid-cols-3 gap-2 mb-8 pb-6 border-b border-slate-700">
                <div className={`flex flex-col items-center sm:items-start ${step >= 1 ? 'text-orange-400' : 'text-slate-500'}`}>
                  <span className="text-xs font-bold uppercase tracking-wider mb-1">1 Initial Data</span>
                  <div className={`h-1.5 w-full rounded-full ${step >= 1 ? 'bg-orange-500' : 'bg-slate-700'}`} />
                </div>

                <div className={`flex flex-col items-center sm:items-start ${step >= 2 ? 'text-orange-400' : 'text-slate-500'}`}>
                  <span className="text-xs font-bold uppercase tracking-wider mb-1">2 What you need</span>
                  <div className={`h-1.5 w-full rounded-full ${step >= 2 ? 'bg-orange-500' : 'bg-slate-700'}`} />
                </div>

                <div className={`flex flex-col items-center sm:items-start ${step >= 3 ? 'text-orange-400' : 'text-slate-500'}`}>
                  <span className="text-xs font-bold uppercase tracking-wider mb-1">3 Submit material</span>
                  <div className={`h-1.5 w-full rounded-full ${step >= 3 ? 'bg-orange-500' : 'bg-slate-700'}`} />
                </div>
              </div>
            </>
          )}

          {/* Form Step 1: Initial Data */}
          {step === 1 && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <h3 className="text-xl font-bold text-white mb-4">Step 1: Contact Information</h3>

              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase mb-2">Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sarah Jenkins"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase mb-2">Professional Email *</label>
                  <input
                    type="email"
                    required
                    placeholder="sarah@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase mb-2">Phone / WhatsApp *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+1 (555) 019-2834"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase mb-2">Level of Urgency</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {["Regular deadline", "Priority / Urgent delivery"].map((urg) => (
                    <button
                      type="button"
                      key={urg}
                      onClick={() => setFormData({ ...formData, urgency: urg })}
                      className={`p-3.5 rounded-xl border text-left text-xs font-semibold transition ${
                        formData.urgency === urg
                          ? "border-orange-500 bg-orange-500/10 text-white"
                          : "border-slate-700 bg-slate-900 text-slate-400 hover:border-slate-600"
                      }`}
                    >
                      {urg}
                    </button>
                  ))}
                </div>
                <p className="text-[11px] text-slate-400 mt-2">
                  Note: deadlines and prices vary according to the chosen urgency level.
                </p>
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  disabled={!formData.fullName || !formData.email}
                  className="px-8 py-3 bg-orange-600 hover:bg-orange-500 disabled:opacity-50 text-white font-bold text-sm rounded-full flex items-center space-x-2 transition"
                >
                  <span>Continue for details</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* Form Step 2: What you need */}
          {step === 2 && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <h3 className="text-xl font-bold text-white mb-4">Step 2: Service & Language Preferences</h3>

              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase mb-2">Type of Service</label>
                <select
                  value={formData.serviceType}
                  onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 text-sm"
                >
                  {serviceOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase mb-2">Source Language</label>
                  <select
                    value={formData.sourceLang}
                    onChange={(e) => setFormData({ ...formData, sourceLang: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 text-sm"
                  >
                    {languageOptions.map((lang) => (
                      <option key={lang} value={lang}>{lang}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase mb-2">Target Language</label>
                  <select
                    value={formData.targetLang}
                    onChange={(e) => setFormData({ ...formData, targetLang: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 text-sm"
                  >
                    {languageOptions.map((lang) => (
                      <option key={lang} value={lang}>{lang}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase mb-2">Thematic Area</label>
                <div className="flex flex-wrap gap-2">
                  {["Legal", "Medical / Healthcare", "Corporate", "Academic", "Technical", "Other"].map((area) => (
                    <button
                      type="button"
                      key={area}
                      onClick={() => setFormData({ ...formData, thematicArea: area })}
                      className={`px-4 py-2 rounded-full border text-xs font-semibold transition ${
                        formData.thematicArea === area
                          ? "border-orange-500 bg-orange-500/20 text-orange-300"
                          : "border-slate-700 bg-slate-900 text-slate-400 hover:border-slate-600"
                      }`}
                    >
                      {area}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4 flex justify-between">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white font-bold text-sm rounded-full flex items-center space-x-2 transition"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>To go back</span>
                </button>

                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="px-8 py-3 bg-orange-600 hover:bg-orange-500 text-white font-bold text-sm rounded-full flex items-center space-x-2 transition"
                >
                  <span>Next: Material</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* Form Step 3: Submit Material */}
          {step === 3 && (
            <form onSubmit={handleSubmit} className="space-y-6 animate-in fade-in duration-300">
              <h3 className="text-xl font-bold text-white mb-4">Step 3: Attach Material & Legal Certification</h3>

              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase mb-2">
                  Paste the link to the material (Google Drive, Dropbox, WeTransfer)
                </label>
                <input
                  type="url"
                  placeholder="https://drive.google.com/your-file-link"
                  value={formData.materialLink}
                  onChange={(e) => setFormData({ ...formData, materialLink: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase mb-2">Type of Validation Required</label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {["Certified translation", "Sworn Certification", "Apostille"].map((val) => (
                    <button
                      type="button"
                      key={val}
                      onClick={() => setFormData({ ...formData, validationType: val })}
                      className={`p-3 rounded-xl border text-center text-xs font-semibold transition ${
                        formData.validationType === val
                          ? "border-orange-500 bg-orange-500/20 text-orange-300"
                          : "border-slate-700 bg-slate-900 text-slate-400 hover:border-slate-600"
                      }`}
                    >
                      {val}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-700/80 text-xs text-slate-400 space-y-2">
                <div className="flex items-center space-x-2 text-orange-400 font-semibold">
                  <FileCheck className="w-4 h-4" />
                  <span>All translations are issued with an official translation certificate.</span>
                </div>
                <label className="flex items-center space-x-2 pt-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.authorizeContact}
                    onChange={(e) => setFormData({ ...formData, authorizeContact: e.target.checked })}
                    className="w-4 h-4 rounded text-orange-600 focus:ring-orange-500 bg-slate-800 border-slate-600"
                  />
                  <span className="text-slate-300">I authorize LingoCore to contact me regarding this quote and timeline updates.</span>
                </label>
              </div>

              <div className="pt-4 flex justify-between">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white font-bold text-sm rounded-full flex items-center space-x-2 transition"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>To go back</span>
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-8 py-3 bg-orange-600 hover:bg-orange-500 text-white font-bold text-sm rounded-full flex items-center space-x-2 transition shadow-lg shadow-orange-600/30"
                >
                  {isSubmitting ? (
                    <span>Processing...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Submit Request Now</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}

          {/* Form Step 4: Success Screen */}
          {step === 4 && (
            <div className="text-center py-8 space-y-6 animate-in zoom-in-95 duration-300">
              <div className="w-20 h-20 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/30 shadow-lg">
                <CheckCircle className="w-10 h-10" />
              </div>

              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white">
                Thank you, we have received your request!
              </h2>

              <p className="text-slate-300 max-w-md mx-auto text-sm">
                Our specialized linguistic team is analyzing your material. You will receive the detailed quote and timeline shortly in your inbox.
              </p>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
href="https://wa.me/8801930032701"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm rounded-full transition shadow-lg"
                >
                  Get in touch now on WhatsApp
                </a>
                <button
                  onClick={() => setStep(1)}
                  className="px-6 py-3 bg-slate-700 hover:bg-slate-600 text-slate-200 font-bold text-sm rounded-full transition"
                >
                  Make new request
                </button>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
