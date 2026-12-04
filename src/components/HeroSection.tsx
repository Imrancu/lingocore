import React from "react";
import { MessageSquare, FileText, Globe2, ShieldCheck, Users, Clock, Languages, Award } from "lucide-react";

interface HeroSectionProps {
  onRequestQuote: () => void;
  onDirectRequest: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onRequestQuote,
  onDirectRequest,
}) => {
  return (
    <section className="relative overflow-hidden hero-gradient-bg text-white pt-16 pb-20 lg:pt-24 lg:pb-32">
      {/* Background Glows and Decorative SVG Shapes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-orange-500/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -right-40 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-[600px] h-64 bg-orange-600/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Floating Feature Visual Icons Floating Around Title */}
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          
          {/* Decorative Floating Badges - Desktop Visual Elements */}
          <div className="hidden lg:block">
            {/* Top Left Floating Pill */}
            <div className="absolute -top-6 left-4 bg-white/10 backdrop-blur-md border border-white/20 p-2.5 rounded-2xl flex items-center space-x-3 shadow-2xl animate-bounce duration-1000">
              <div className="w-10 h-10 rounded-xl bg-orange-500/30 flex items-center justify-center text-orange-300">
                <Globe2 className="w-5 h-5" />
              </div>
              <div className="text-left pr-2">
                <div className="text-xs font-semibold text-orange-100">Live Video Call</div>
                <div className="text-[10px] text-slate-300">Remote Interpretation</div>
              </div>
            </div>

            {/* Top Right Floating Pill */}
            <div className="absolute top-0 right-4 bg-white/10 backdrop-blur-md border border-white/20 p-2.5 rounded-2xl flex items-center space-x-3 shadow-2xl">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/30 flex items-center justify-center text-emerald-300">
                <Languages className="w-5 h-5" />
              </div>
              <div className="text-left pr-2">
                <div className="text-xs font-semibold text-emerald-100">100+ Languages</div>
                <div className="text-[10px] text-slate-300">Certified Translation</div>
              </div>
            </div>

            {/* Middle Left Floating Pill */}
            <div className="absolute bottom-16 -left-12 bg-white/10 backdrop-blur-md border border-white/20 p-2.5 rounded-2xl flex items-center space-x-3 shadow-2xl">
              <div className="w-10 h-10 rounded-xl bg-amber-500/30 flex items-center justify-center text-amber-300">
                <FileText className="w-5 h-5" />
              </div>
              <div className="text-left pr-2">
                <div className="text-xs font-semibold text-amber-100">Official Legal Docs</div>
                <div className="text-[10px] text-slate-300">Sworn & Apostille</div>
              </div>
            </div>

            {/* Middle Right Floating Pill */}
            <div className="absolute bottom-12 -right-12 bg-white/10 backdrop-blur-md border border-white/20 p-2.5 rounded-2xl flex items-center space-x-3 shadow-2xl">
              <div className="w-10 h-10 rounded-xl bg-purple-500/30 flex items-center justify-center text-purple-300">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="text-left pr-2">
                <div className="text-xs font-semibold text-purple-100">Confidentiality</div>
                <div className="text-[10px] text-slate-300">100% NDA Protection</div>
              </div>
            </div>
          </div>

          {/* Main Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight font-serif mb-6">
LingoCore connects organizations worldwide with certified, experienced, top-tier linguists specializing in rare and Asian languages.
          </h1>

          {/* Subtitle */}
          <p className="max-w-2xl mx-auto text-base sm:text-lg lg:text-xl text-slate-300 font-normal leading-relaxed mb-10">
            Accurate communication in any language, with trust, humanity, and professionalism to connect cultures and businesses.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
            <a
href="https://wa.me/8801930032701"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 bg-orange-600 hover:bg-orange-500 text-white font-bold text-sm rounded-full shadow-lg shadow-orange-600/30 transition transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center space-x-2"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Request a quote</span>
            </a>

            <button
              onClick={onDirectRequest}
              className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold text-sm rounded-full backdrop-blur-md transition transform hover:-translate-y-0.5"
            >
              Submit a direct request
            </button>
          </div>

          {/* User Trust Avatars Banner */}
          <div className="inline-flex items-center space-x-3 bg-white/5 border border-white/10 rounded-full px-5 py-2 backdrop-blur-sm mb-16">
            <div className="flex -space-x-2 overflow-hidden">
              <img
                 className="inline-block h-8 w-8 rounded-full ring-2 ring-warm-900 object-cover"
                src="https://vibe.filesafe.space/1785864621986601817/assets/306fd768-ae12-4bdb-a181-b9b3284d1355.jpg"
                alt="User Avatar"
              />
              <img
                 className="inline-block h-8 w-8 rounded-full ring-2 ring-warm-900 object-cover"
                src="https://vibe.filesafe.space/1785864621986601817/assets/272b0238-e07c-4113-b732-8173bc421d4e.jpg"
                alt="User Avatar"
              />
              <img
                 className="inline-block h-8 w-8 rounded-full ring-2 ring-warm-900 object-cover"
                src="https://vibe.filesafe.space/1785864621986601817/assets/f67e8725-5c94-4fc6-b6e2-412bd73195de.jpg"
                alt="User Avatar"
              />
                <div className="h-8 w-8 rounded-full bg-orange-600 text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-warm-900">
                10k+
              </div>
            </div>
            <span className="text-xs text-slate-300 font-medium">
              More than 10,000 people already use our services
            </span>
          </div>

          {/* Stats Bar Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t border-white/10">
            <div className="flex flex-col items-center">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
                 5 <span className="text-orange-400 font-semibold text-lg sm:text-xl">years</span>
              </div>
              <p className="text-xs text-slate-400 mt-1 max-w-[160px]">
                of experience in the translation market.
              </p>
            </div>

            <div className="flex flex-col items-center">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
                  4,000 <span className="text-orange-400 font-semibold text-lg sm:text-xl">companies</span>
              </div>
              <p className="text-xs text-slate-400 mt-1 max-w-[160px]">
                 have entrusted their documents to LingoCore.
              </p>
            </div>

            <div className="flex flex-col items-center">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
                  200 <span className="text-orange-400 font-semibold text-lg sm:text-xl">million</span>
              </div>
              <p className="text-xs text-slate-400 mt-1 max-w-[160px]">
                words translated into several languages.
              </p>
            </div>

            <div className="flex flex-col items-center">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
                 90 <span className="text-orange-400 font-semibold text-lg sm:text-xl">collaborators</span>
              </div>
              <p className="text-xs text-slate-400 mt-1 max-w-[160px]">
                dedicated to project accuracy.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
