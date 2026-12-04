import React, { useState, useEffect } from "react";
import { Linkedin, Globe, MessageSquare, ArrowUp, Shield, X } from "lucide-react";

export const Footer: React.FC = () => {
  const [showCookie, setShowCookie] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("words_work_cookies");
    if (!consent) {
      setShowCookie(true);
    }
  }, []);

  const handleAcceptCookies = () => {
    localStorage.setItem("words_work_cookies", "accepted");
    setShowCookie(false);
  };

  const handleDeclineCookies = () => {
    localStorage.setItem("words_work_cookies", "declined");
    setShowCookie(false);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
<footer className="text-slate-300 text-xs border-t border-slate-700 pt-16 pb-12 relative" style={{ backgroundColor: "#3d0d05" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-16">
          
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-1 space-y-4">
            <a href="#" className="inline-block">
              <img
                src="https://vibe.filesafe.space/1785864621986601817/attachments/66cd6fdc-750f-4fbf-9ac8-d81bb1844bec.png"
                alt="LingoCore Agency"
                className="h-10 w-auto object-contain brightness-0 invert opacity-90 hover:opacity-100 transition"
              />
            </a>
<p className="text-slate-300 text-xs leading-relaxed">
              Your Localization Partner. Premium translation, interpretation, subtitling & voice-over services worldwide.
            </p>
            <div className="pt-2 flex items-center space-x-3">
              <a
                href="https://www.linkedin.com/company/lingocore"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                 className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:bg-orange-600 transition flex items-center justify-center"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Services */}
          <div>
            <h4 className="font-bold text-white uppercase tracking-wider mb-4 text-xs">
              Services
            </h4>
            <ul className="space-y-2.5">
              {[
                "Interpretation",
                "Translation",
                "Transcription",
                "Subtitling",
                "Dubbing & Voice-over",
                "Multilingual Desktop Publishing",
                "Audiovisual for Justice and Authorities",
              ].map((s, idx) => (
                <li key={idx}>
                   <a href="#services" className="hover:text-orange-400 transition">
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Institutional */}
          <div>
            <h4 className="font-bold text-white uppercase tracking-wider mb-4 text-xs">
              Institutional
            </h4>
            <ul className="space-y-2.5">
              <li>
                 <a href="#about" className="hover:text-orange-400 transition">
                  About us
                </a>
              </li>
              <li>
                 <a href="#contact" className="hover:text-orange-400 transition">
                  Work with us
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Support */}
          <div>
            <h4 className="font-bold text-white uppercase tracking-wider mb-4 text-xs">
              Support
            </h4>
            <ul className="space-y-2.5">
              <li>
                 <a href="#contact" className="hover:text-orange-400 transition">
                  Contact
                </a>
              </li>
              <li>
                <a
href="https://wa.me/8801930032701"
                  target="_blank"
                  rel="noopener noreferrer"
                   className="hover:text-orange-400 transition flex items-center space-x-1.5 text-orange-400 font-semibold"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Speak to a Consultant</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Col 5: Legal */}
          <div>
            <h4 className="font-bold text-white uppercase tracking-wider mb-4 text-xs">
              Legal
            </h4>
            <ul className="space-y-2.5">
              <li>
                 <a href="/privacy-policy" className="hover:text-orange-400 transition">
                   Privacy Policy
                 </a>
               </li>
              <li>
                 <a href="#" className="hover:text-orange-400 transition">
                  Terms of Use
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Footer Bottom Bar */}
<div className="pt-8 border-t border-slate-700 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-400 gap-4">
          <div>
             Copyright © 2026 LingoCore, LLC | Your Localization Partner.
          </div>
          <div className="flex items-center space-x-4">
            <span>Developed by: Studio Visual</span>
            <button
              onClick={scrollToTop}
               className="p-2 rounded-full bg-slate-900 hover:bg-orange-600 text-slate-400 hover:text-white transition"
              title="Scroll to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>

      {/* Floating Cookie Consent Banner */}
      {showCookie && (
        <div className="fixed bottom-[1%] left-[5%] right-[5%] w-[90%] bg-slate-900 border border-slate-800 text-white p-5 shadow-2xl z-50 animate-in slide-in-from-bottom duration-300 rounded-2xl">
          <div className="flex items-start space-x-3 pr-8 relative">
             <Shield className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
            <button
              onClick={handleDeclineCookies}
              className="absolute top-0 right-0 p-1 rounded-full text-slate-400 hover:text-white hover:bg-slate-700 transition"
              aria-label="Close cookie banner"
            >
              <X className="w-4 h-4" />
            </button>
            <div>
              <h5 className="font-bold text-sm mb-1">This site uses Cookies</h5>
              <p className="text-slate-400 text-xs leading-relaxed mb-4">
                By clicking "Allow Cookies", you agree to store cookies for site navigation, usage analysis, and marketing. Read our <a href="/privacy-policy" className="text-orange-400 hover:text-orange-300 underline font-semibold">Privacy Policy</a>.
              </p>
              <div className="flex items-center space-x-3">
                <button
                   onClick={handleAcceptCookies}
                   className="px-4 py-2 bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs rounded-full transition"
                 >
                   Allow Cookies
                 </button>
                 <button
                   onClick={handleDeclineCookies}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs rounded-full transition"
                 >
                   Decline
                 </button>
               </div>
             </div>
          </div>
        </div>
      )}
    </footer>
  );
};
