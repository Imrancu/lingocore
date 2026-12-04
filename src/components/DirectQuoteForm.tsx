import React, { useRef, useState } from "react";
import { CheckCircle, Upload, Send, AlertCircle, X, FileText } from "lucide-react";
import { submitQuoteRequest } from "@/lib/quoteService";

interface DirectQuoteFormProps {
  onSuccess?: () => void;
}

const SERVICE_OPTIONS = [
  "Legal & Medical Interpretation",
  "Translation & Localization",
  "AI Language Data Services",
  "Research & Language Consulting",
  "Other",
] as const;

const LANGUAGE_OPTIONS = [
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
  "Bengali",
  "Dutch",
  "Polish",
  "Ukrainian",
  "Other (specify in description)",
] as const;

const PROJECT_TYPE_OPTIONS = [
  "One-time Project",
  "Ongoing / Long-term Project",
] as const;

const VOLUME_OPTIONS = [
  "Under 1 hour",
  "1–10 hours",
  "10+ hours",
  "Under 1,000 words",
  "1,000–10,000 words",
  "10,000+ words",
  "Not Sure",
] as const;

const INITIAL_FORM_STATE = {
  fullName: "",
  company: "",
  email: "",
  phone: "",
  serviceRequired: SERVICE_OPTIONS[0] as string,
  sourceLanguage: "English",
  targetLanguage: "Spanish",
  projectType: PROJECT_TYPE_OPTIONS[0] as string,
  estimatedVolume: VOLUME_OPTIONS[6] as string,
  projectDeadline: "",
  projectDescription: "",
};

export const DirectQuoteForm: React.FC<DirectQuoteFormProps> = ({ onSuccess }) => {
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    if (file && file.size > 10 * 1024 * 1024) {
      setErrorMessage("Uploaded file must be 10 MB or smaller.");
      e.target.value = "";
      return;
    }
    setErrorMessage(null);
    setSelectedFile(file);
  };

  const clearSelectedFile = () => {
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setIsSubmitting(true);

    try {
      await submitQuoteRequest({
        ...formData,
        file: selectedFile,
      });
      setSubmitted(true);
      if (onSuccess) onSuccess();
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Something went wrong while submitting your request. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM_STATE);
    clearSelectedFile();
    setErrorMessage(null);
    setSubmitted(false);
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
                  href="#quote-form-card"
                  className="px-6 py-3 bg-white text-slate-900 font-bold text-sm rounded-full hover:bg-slate-100 transition"
                >
                  Request a Quote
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

      {/* Main Request a Quote Container */}
      <div id="quote-form-card" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white mb-3">
            Request a Quote
          </h2>
          <p className="text-slate-300 text-sm max-w-xl mx-auto">
            Share your project details below. Our team will review your requirements and respond with a tailored quote and timeline.
          </p>
        </div>

        <div className="bg-slate-800/90 rounded-3xl p-6 sm:p-10 border border-slate-700 shadow-2xl backdrop-blur-md">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              {errorMessage && (
                <div className="flex items-start space-x-3 bg-red-950/70 border border-red-500/40 text-red-200 rounded-xl p-4 text-sm">
                  <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Contact Information */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase mb-2">
                    Full Name <span className="text-orange-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sarah Jenkins"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase mb-2">
                    Company / Organization <span className="text-orange-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Baker & Associates LLP"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase mb-2">
                    Business Email <span className="text-orange-400">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="sarah@organization.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase mb-2">
                    Phone Number <span className="text-slate-400 font-normal normal-case">(Optional)</span>
                  </label>
                  <input
                    type="tel"
                    placeholder="+1 (555) 019-2834"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 text-sm"
                  />
                </div>
              </div>

              {/* Service & Language Pair */}
              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase mb-2">
                  Service Required <span className="text-orange-400">*</span>
                </label>
                <select
                  required
                  value={formData.serviceRequired}
                  onChange={(e) => setFormData({ ...formData, serviceRequired: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 text-sm"
                >
                  {SERVICE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase mb-2">
                    Source Language <span className="text-orange-400">*</span>
                  </label>
                  <select
                    required
                    value={formData.sourceLanguage}
                    onChange={(e) => setFormData({ ...formData, sourceLanguage: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 text-sm"
                  >
                    {LANGUAGE_OPTIONS.map((lang) => (
                      <option key={lang} value={lang}>
                        {lang}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase mb-2">
                    Target Language <span className="text-orange-400">*</span>
                  </label>
                  <select
                    required
                    value={formData.targetLanguage}
                    onChange={(e) => setFormData({ ...formData, targetLanguage: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 text-sm"
                  >
                    {LANGUAGE_OPTIONS.map((lang) => (
                      <option key={lang} value={lang}>
                        {lang}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Project Scope & Deadline */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase mb-2">
                    Type of Project <span className="text-orange-400">*</span>
                  </label>
                  <select
                    required
                    value={formData.projectType}
                    onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 text-sm"
                  >
                    {PROJECT_TYPE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase mb-2">
                    Estimated Volume / Duration <span className="text-orange-400">*</span>
                  </label>
                  <select
                    required
                    value={formData.estimatedVolume}
                    onChange={(e) => setFormData({ ...formData, estimatedVolume: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 text-sm"
                  >
                    {VOLUME_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase mb-2">
                    Project Deadline <span className="text-orange-400">*</span>
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.projectDeadline}
                    onChange={(e) => setFormData({ ...formData, projectDeadline: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 text-sm [color-scheme:dark]"
                  />
                </div>
              </div>

              {/* Project Description */}
              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase mb-2">
                  Additional Details / Project Description <span className="text-orange-400">*</span>
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Briefly describe your project, subject matter, formatting needs, or any special instructions..."
                  value={formData.projectDescription}
                  onChange={(e) => setFormData({ ...formData, projectDescription: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 text-sm"
                />
              </div>

              {/* Optional File Upload */}
              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase mb-2">
                  Upload File <span className="text-slate-400 font-normal normal-case">(Optional, max 10 MB)</span>
                </label>
                {!selectedFile ? (
                  <label className="flex items-center justify-center gap-3 w-full bg-slate-900/80 border border-dashed border-slate-600 hover:border-orange-500 rounded-xl px-4 py-4 cursor-pointer transition text-sm text-slate-300">
                    <Upload className="w-4 h-4 text-orange-400 shrink-0" />
                    <span>Choose a document or reference file</span>
                    <input
                      ref={fileInputRef}
                      type="file"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </label>
                ) : (
                  <div className="flex items-center justify-between bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-sm">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <FileText className="w-4 h-4 text-orange-400 shrink-0" />
                      <span className="truncate text-slate-200">{selectedFile.name}</span>
                      <span className="text-xs text-slate-400 shrink-0">
                        ({(selectedFile.size / 1024).toFixed(0)} KB)
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={clearSelectedFile}
                      className="text-slate-400 hover:text-white p-1 transition"
                      aria-label="Remove uploaded file"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>

              {/* Submit Button */}
              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto px-8 py-3.5 bg-orange-600 hover:bg-orange-500 disabled:opacity-50 text-white font-bold text-sm rounded-full flex items-center justify-center space-x-2 transition shadow-lg shadow-orange-600/30"
                >
                  {isSubmitting ? (
                    <span>Submitting...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Request a Quote</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          ) : (
            <div className="text-center py-8 space-y-6 animate-in zoom-in-95 duration-300">
              <div className="w-20 h-20 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/30 shadow-lg">
                <CheckCircle className="w-10 h-10" />
              </div>

              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white">
                Thank you, we have received your request!
              </h2>

              <p className="text-slate-300 max-w-md mx-auto text-sm">
                Our team is reviewing your project details. You will receive a tailored quote and timeline in your inbox shortly.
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
                  type="button"
                  onClick={handleReset}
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
