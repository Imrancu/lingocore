import React, { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { DirectQuoteForm } from "@/components/DirectQuoteForm";
import PageTransition from "@/components/PageTransition";
import { Linkedin, Home, ChevronRight, Award, Globe, Briefcase, ArrowLeft, CheckCircle2 } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { teamMembers } from "@/data/teamMembers";

const TeamMemberDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [currentLang, setCurrentLang] = useState("EN");
  const [directFormOpen, setDirectFormOpen] = useState(false);
  const member = teamMembers.find((m) => m.slug === slug);

  if (!member) {
    return (
      <PageTransition>
        <div className="min-h-screen bg-slate-50 flex flex-col text-slate-800">
          <Header
            currentLang={currentLang}
            onLanguageChange={setCurrentLang}
            onDirectRequestClick={() => setDirectFormOpen(true)}
          />
          <main className="flex-grow flex items-center justify-center">
            <div className="text-center space-y-4">
              <h1 className="text-3xl font-serif font-bold text-slate-900">Team member not found</h1>
              <Link to="/about-us" className="text-orange-600 font-semibold hover:text-orange-700">
                Back to About Us
              </Link>
            </div>
          </main>
          <Footer />
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <div className="min-h-screen bg-slate-50 flex flex-col text-slate-800">
        <Header
          currentLang={currentLang}
          onLanguageChange={setCurrentLang}
          onDirectRequestClick={() => setDirectFormOpen(true)}
        />

        <main className="flex-grow">
          {/* Hero */}
          <section className="bg-slate-950 text-white pt-12 pb-20 relative overflow-hidden">
            <div className="absolute inset-0 pointer-events-none opacity-20 bg-[radial-gradient(#ea580c_1px,transparent_1px)] [background-size:16px_16px]" />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <nav className="flex items-center space-x-2 text-xs text-slate-400 mb-8">
                <Link to="/" className="hover:text-orange-400 flex items-center space-x-1">
                  <Home className="w-3.5 h-3.5" />
                  <span>Home</span>
                </Link>
                <ChevronRight className="w-3 h-3 text-slate-600" />
                <Link to="/about-us" className="hover:text-orange-400">About Us</Link>
                <ChevronRight className="w-3 h-3 text-slate-600" />
                <span className="text-orange-400 font-semibold">{member.name}</span>
              </nav>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="relative">
                  <div className="rounded-3xl overflow-hidden border border-slate-800 shadow-2xl">
                    <img
                      src={member.photo}
                      alt={`${member.name} — ${member.role}`}
                      className="w-full h-96 object-cover object-center"
                    />
                  </div>
                </div>
                <div>
                  <span className="text-xs font-bold text-orange-400 uppercase tracking-widest">
                    {member.role}
                  </span>
                  <h1 className="text-4xl sm:text-5xl font-serif font-bold text-white mt-3 mb-6">
                    {member.name}
                  </h1>
                  <p className="text-slate-300 leading-relaxed mb-6">{member.shortBio}</p>
                  <div className="flex flex-wrap gap-4 pt-4 border-t border-slate-800">
                    <div className="flex items-center space-x-2 text-sm text-slate-300">
                      <Briefcase className="w-4 h-4 text-orange-500" />
                      <span>{member.experience}</span>
                    </div>
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 text-sm text-slate-300 hover:text-white transition"
                    >
                      <Linkedin className="w-4 h-4 text-orange-500" />
                      <span>LinkedIn</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Bio + Expertise */}
          <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                <div className="lg:col-span-2 space-y-6">
                  <span className="text-xs font-bold text-orange-600 uppercase tracking-widest">
                    Biography
                  </span>
                  <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
                    {member.longBio.map((para, idx) => (
                      <p key={idx}>{para}</p>
                    ))}
                  </div>
                </div>

                <div className="space-y-8">
                  <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                    <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider mb-4 flex items-center space-x-2">
                      <Award className="w-4 h-4 text-orange-600" />
                      <span>Expertise</span>
                    </h3>
                    <ul className="space-y-2.5">
                      {member.expertise.map((skill, idx) => (
                        <li key={idx} className="flex items-start space-x-2 text-sm text-slate-600">
                          <CheckCircle2 className="w-4 h-4 text-orange-600 flex-shrink-0 mt-0.5" />
                          <span>{skill}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                    <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider mb-4 flex items-center space-x-2">
                      <Globe className="w-4 h-4 text-orange-600" />
                      <span>Languages</span>
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {member.languages.map((lang, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1.5 bg-orange-100 text-orange-700 text-xs font-semibold rounded-full"
                        >
                          {lang}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-12">
                <Link
                  to="/about-us"
                  className="inline-flex items-center space-x-2 text-orange-600 font-semibold hover:text-orange-700 transition"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to About Us</span>
                </Link>
              </div>
            </div>
          </section>
          {/* Quote Form Section */}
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

export default TeamMemberDetail;
