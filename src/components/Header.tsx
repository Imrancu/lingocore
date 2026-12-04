import React, { useState } from "react";
import { ChevronDown, Menu, X, MessageSquare, Globe, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

interface HeaderProps {
  onDirectRequestClick: () => void;
  currentLang: string;
  onLanguageChange: (lang: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  onDirectRequestClick,
  currentLang,
  onLanguageChange,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);

  const services = [
    { name: "Interpretation", href: "/services/interpretation" },
    { name: "Translation", href: "/services/translation" },
    { name: "Transcription", href: "/services/transcription" },
    { name: "Subtitling", href: "/services/subtitling" },
    { name: "Dubbing & Voice-over", href: "/services/dubbing-voice-over" },
    { name: "Multilingual Desktop Publishing", href: "/services/multilingual-desktop-publishing" },
    { name: "Audiovisual for Justice and Authorities", href: "/services/audiovisual-for-justice-and-authorities" },
  ];

  const languages = [
    { code: "EN", label: "EN", flag: "🇺🇸" },
    { code: "PT-BR", label: "PT-BR", flag: "🇧🇷" },
    { code: "ES", label: "ES", flag: "🇪🇸" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo */}
          <Link to="/" className="flex items-center group">
            <img
              src="https://vibe.filesafe.space/1785864621986601817/attachments/66cd6fdc-750f-4fbf-9ac8-d81bb1844bec.png"
              alt="LingoCore Agency — Localization Made Easy"
className="h-[44px] w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-8">
            {/* Services Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <Link 
                to="/services" 
                className="flex items-center space-x-1 text-slate-700 font-semibold text-sm hover:text-orange-600 transition py-2"
              >
                <span>Services</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${servicesOpen ? 'rotate-180 text-orange-600' : ''}`} />
              </Link>

              {servicesOpen && (
                <div className="absolute top-full left-0 w-72 bg-white rounded-2xl shadow-xl border border-slate-100 py-3 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                  {services.map((item, idx) => (
                    <Link
                      key={idx}
                      to={item.href}
                      className="block px-4 py-2.5 text-sm text-slate-600 hover:bg-orange-50 hover:text-orange-700 font-medium transition flex items-center justify-between group"
                    >
                      <span>{item.name}</span>
                      <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-orange-600 transition" />
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link to="/about-us" className="text-slate-700 font-semibold text-sm hover:text-orange-600 transition">
              About us
            </Link>
            
            <Link to="/contact" className="text-slate-700 font-semibold text-sm hover:text-orange-600 transition">
              Contact
            </Link>
          </nav>

          {/* Right Action Controls */}
          <div className="hidden lg:flex items-center space-x-5">
            {/* Language Selector */}
            <div className="relative">
              <button
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full border border-slate-200 text-slate-700 hover:border-orange-300 hover:bg-slate-50 transition text-xs font-semibold"
              >
                <Globe className="w-3.5 h-3.5 text-orange-600" />
                <span>{currentLang}</span>
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>

              {langDropdownOpen && (
                <div className="absolute right-0 mt-2 w-32 bg-white rounded-xl shadow-lg border border-slate-100 py-1 z-50">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        onLanguageChange(lang.code);
                        setLangDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 text-xs font-medium flex items-center space-x-2 hover:bg-orange-50 hover:text-orange-600 transition ${
                        currentLang === lang.code ? "text-orange-600 font-bold bg-orange-50/50" : "text-slate-600"
                      }`}
                    >
                      <span>{lang.flag}</span>
                      <span>{lang.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Direct Request CTA */}
            <button
              onClick={onDirectRequestClick}
              className="text-xs font-bold text-slate-800 bg-slate-100 hover:bg-slate-200 px-4 py-2.5 rounded-full transition"
            >
              Submit direct request
            </button>

            {/* Contact Specialist WhatsApp Button */}
            <a
href="https://wa.me/8801930032701"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold px-5 py-2.5 rounded-full shadow-md shadow-orange-500/20 hover:shadow-lg transition transform active:scale-95"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Contact our Specialists</span>
            </a>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="flex md:hidden items-center space-x-3">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-4 pb-6 space-y-4 animate-in slide-in-from-top duration-200">
          <div className="space-y-2">
            <Link
              to="/services"
              onClick={() => setMobileMenuOpen(false)}
              className="block font-semibold text-slate-800 text-sm py-1 border-b border-slate-100 hover:text-orange-600"
            >
              Services
            </Link>
            <div className="pl-3 space-y-1">
              {services.map((item, idx) => (
                <Link
                  key={idx}
                  to={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-1.5 text-xs text-slate-600 hover:text-orange-600"
                >
                  {item.name}
                </Link>
              ))}
            </div>
            <Link
              to="/about-us"
              onClick={() => setMobileMenuOpen(false)}
              className="block font-semibold text-slate-800 text-sm py-2 hover:text-orange-600"
            >
              About us
            </Link>
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block font-semibold text-slate-800 text-sm py-2 hover:text-orange-600"
            >
              Contact
            </Link>
          </div>

          <div className="pt-3 border-t border-slate-100 space-y-3">
            <div className="flex items-center space-x-2">
              <span className="text-xs font-semibold text-slate-500">Language:</span>
              <div className="flex space-x-2">
                {languages.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => onLanguageChange(l.code)}
                    className={`px-2.5 py-1 text-xs rounded-full border ${
                      currentLang === l.code
                        ? "border-orange-600 bg-orange-50 text-orange-600 font-bold"
                        : "border-slate-200 text-slate-600"
                    }`}
                  >
                    {l.flag} {l.code}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onDirectRequestClick();
              }}
              className="w-full text-center py-2.5 text-xs font-bold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-xl transition"
            >
              Submit direct request
            </button>

            <a
href="https://wa.me/8801930032701"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center space-x-2 w-full py-2.5 bg-orange-600 text-white text-xs font-bold rounded-xl shadow transition"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Contact our Specialists</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
