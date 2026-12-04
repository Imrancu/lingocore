import React, { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { DirectQuoteForm } from "@/components/DirectQuoteForm";
import PageTransition from "@/components/PageTransition";
import { Linkedin, Home, ChevronRight, Award, ShieldCheck, Heart, Briefcase, CheckCircle2, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { teamMembers } from "@/data/teamMembers";

export const AboutUs: React.FC = () => {
  const [currentLang, setCurrentLang] = useState("EN");
  const [directFormOpen, setDirectFormOpen] = useState(false);

  const values = [
    {
      icon: Award,
      title: "Excellence",
      desc: "Every project is handled with rigor, quality, and attention to detail.",
    },
    {
      icon: ShieldCheck,
      title: "Trust",
      desc: "Absolute commitment to ethics and information security.",
    },
    {
      icon: Heart,
      title: "Empathy",
      desc: "We understand cultures and contexts beyond words.",
    },
    {
      icon: Briefcase,
      title: "Professionalism",
      desc: "We meet deadlines, respect clients, and guarantee quality.",
    },
  ];

  const differentiators = [
    {
      title: "Personalized Service",
      desc: "Tailored solutions for each client, always adapted to the specific context and need.",
    },
    {
      title: "Specialization in Immigration and Legal",
      desc: "Interpreters and translators with extensive experience in courts, USCIS, and asylum interviews.",
    },
    {
      title: "Tested Methodology",
      desc: "Years of practice in high-pressure environments ensure accuracy, security, and clarity in every service.",
    },
    {
      title: "Integrated Multilingual Services",
      desc: "Interpretation, translation, transcription, and audiovisual solutions all in one place.",
    },
  ];

  const testimonials = [
    {
      quote:
        "“...It is with great pleasure that I work with Mrs. Franco, and I am proud to call her a colleague and a member of my team. I know I can count on her both in emergency situations and in scheduled assignments, as she always strives to meet the highest standards of accuracy and professionalism in all her interpretations.”",
      author: "A. P. O.",
      role: "Executive Director — Multi-Language Solutions, LLC",
    },
    {
      quote:
        "“It is a pleasure to recommend Denise Franco for consideration as a candidate for your scholarship program. I am a state-certified Spanish court interpreter in Louisiana. I have known Denise Grimsley as an interpreter and have worked alongside her on various occasions as a colleague since 2017. She has demonstrated integrity, determination, and a strong desire to learn...”",
      author: "D. G.",
      role: "Certified Court Interpreter",
    },
    {
      quote:
        "“During the time I worked with Mrs. Franco, I came to know her as a dedicated interpreter, always willing to help others and with an excellent work ethic. She also proved to be an eager learner, asking all kinds of relevant questions about our work together to enhance her knowledge...”",
      author: "C. C.",
      role: "Senior Legal Linguist",
    },
  ];

  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  return (
    <PageTransition>
    <div className="min-h-screen bg-slate-50 flex flex-col text-slate-800">
      <Header
        onDirectRequestClick={() => setDirectFormOpen(true)}
        currentLang={currentLang}
        onLanguageChange={setCurrentLang}
      />

      <main className="flex-grow">
        {/* Dark Hero Section */}
        <section className="text-white pt-12 pb-20 relative overflow-hidden" style={{ backgroundColor: "#3d0d05" }}>
          <div className="absolute inset-0 pointer-events-none opacity-20 bg-[radial-gradient(#ea580c_1px,transparent_1px)] [background-size:16px_16px]" />
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {/* Breadcrumb */}
<nav className="flex items-center space-x-2 text-xs text-slate-300 mb-8">
              <Link to="/" className="hover:text-orange-400 flex items-center space-x-1">
                <Home className="w-3.5 h-3.5" />
                <span>Home page</span>
              </Link>
<ChevronRight className="w-3 h-3 text-slate-400" />
              <span className="text-orange-400 font-semibold">About us</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-serif tracking-tight text-white mb-6">
                  About us
                </h1>
                <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-8 max-w-xl">
                  LingoCore, LLC was born with the mission of connecting people through language, ensuring clarity and cultural respect in every communication.
                </p>
<div className="flex items-center space-x-4 pt-4 border-t border-slate-700">
<span className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                    Follow us on social media:
                  </span>
                  <a
                    href="https://www.linkedin.com/company/lingocore"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-full bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:bg-orange-600 transition"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div className="relative flex items-center justify-center">
                <div className="relative group">
                  {/* Glow effect behind logo */}
                  <div className="absolute -inset-4 bg-gradient-to-r from-orange-600/20 via-orange-500/30 to-amber-500/20 rounded-3xl blur-2xl opacity-70 group-hover:opacity-100 transition duration-500 animate-pulse-glow" />
<div className="relative rounded-3xl overflow-hidden border border-orange-500/30 shadow-2xl bg-white p-12 sm:p-16 backdrop-blur-sm animate-float pl-[22px] pr-[22px] pb-[22px] pt-[22px]">
                    <img
                      src="https://vibe.filesafe.space/1785864621986601817/attachments/66cd6fdc-750f-4fbf-9ac8-d81bb1844bec.png"
                      alt="LingoCore — Localization Made Easy"
                      className="w-full max-w-sm mx-auto object-contain drop-shadow-[0_4px_24px_rgba(234,88,12,0.3)]"
                    />
                    <p className="text-center text-orange-400 text-xs font-bold uppercase tracking-widest mt-6 opacity-80">
                      Localization Made Easy
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Team Members Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-xs font-bold text-orange-600 uppercase tracking-widest bg-orange-100/80 px-3.5 py-1.5 rounded-full">
                OUR TEAM
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-slate-900 mt-4 mb-4">
                Who makes it happen
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                Meet the dedicated professionals behind LingoCore's exceptional language services.
              </p>
            </div>

            <div className="space-y-12">
              {teamMembers.map((member, idx) => {
                const photoLeft = idx % 2 === 0;
                return (
                  <div
                    key={member.slug}
                    className="bg-slate-50 rounded-3xl p-6 sm:p-10 border border-slate-100 shadow-sm hover:shadow-md transition grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
                  >
                    {/* Photo */}
                    <div className={`lg:col-span-5 ${photoLeft ? "lg:order-1" : "lg:order-2"}`}>
                      <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-200 aspect-[3/4]">
                        <img
                          src={member.photo}
                          alt={`${member.name} — ${member.role}`}
                          className="w-full h-full object-cover object-center"
                        />
                      </div>
                    </div>

                    {/* Info */}
                    <div className={`lg:col-span-7 space-y-4 ${photoLeft ? "lg:order-2" : "lg:order-1"}`}>
                      <span className="text-xs font-bold text-orange-600 uppercase tracking-widest">
                        {member.role}
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900">
                        {member.name}
                      </h3>
                      <p className="text-slate-600 text-sm leading-relaxed">
                        {member.shortBio}
                      </p>
                      <div className="flex flex-wrap items-center gap-4 pt-2">
                        <Link
                          to={`/team/${member.slug}`}
                          className="inline-flex items-center space-x-2 px-5 py-2.5 bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs rounded-full transition"
                        >
                          <span>See More</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                        <a
                          href={member.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2.5 rounded-full bg-slate-200 text-slate-600 hover:bg-orange-600 hover:text-white transition"
                          aria-label={`${member.name} LinkedIn`}
                        >
                          <Linkedin className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Our Values Section */}
        <section className="py-20 bg-orange-50/30 border-y border-orange-100/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-xs font-bold text-orange-600 uppercase tracking-widest bg-orange-100/80 px-3.5 py-1.5 rounded-full">
                OUR VALUES
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-slate-900 mt-4 mb-4">
                The principles that guide <span className="text-orange-600">LingoCore</span>
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                Every project is carried out with excellence, trust, and empathy, reflecting the commitment we have to our clients and partners.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((v, idx) => {
                const IconComponent = v.icon;
                return (
                  <div
                    key={idx}
                    className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-md transition text-center space-y-4"
                  >
                    <div className="w-14 h-14 mx-auto rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center">
                      <IconComponent className="w-7 h-7" />
                    </div>
                    <h3 className="font-bold text-slate-900 text-lg">{v.title}</h3>
                    <p className="text-slate-600 text-xs leading-relaxed">{v.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Differentiators Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs font-bold text-orange-600 uppercase tracking-widest">
                DIFFERENTIATORS
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-slate-900 mt-2">
                Why choose us?
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-5">
                <div className="rounded-3xl overflow-hidden border border-slate-100 shadow-xl">
                  <img
                    src="https://vibe.filesafe.space/1785864621986601817/assets/f67e8725-5c94-4fc6-b6e2-412bd73195de.jpg"
                    alt="LingoCore team collaboration"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {differentiators.map((diff, idx) => (
                  <div
                    key={idx}
                    className="p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:border-orange-200 transition space-y-2"
                  >
                    <div className="w-8 h-8 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center mb-3">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <h4 className="font-bold text-slate-900 text-sm">{diff.title}</h4>
                    <p className="text-slate-600 text-xs leading-relaxed">{diff.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-12 flex flex-col sm:flex-row justify-center items-center gap-4">
              <button
                onClick={() => setDirectFormOpen(true)}
                className="w-full sm:w-auto px-8 py-3.5 bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs rounded-full shadow-md transition"
              >
                Make a Direct Request
              </button>
              <a
href="https://wa.me/8801930032701"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-full transition text-center"
              >
                Request a Quote
              </a>
            </div>
          </div>
        </section>

        {/* Testimonials */}
<section className="py-20 text-white" style={{ backgroundColor: "#3d0d05" }}>
          <div className="max-w-4xl mx-auto px-4 text-center">
            <span className="text-xs font-bold text-orange-400 uppercase tracking-widest bg-orange-950/60 px-3.5 py-1.5 rounded-full border border-orange-800/40">
              TESTIMONIALS
            </span>
            <div className="mt-8 min-h-[180px] flex flex-col justify-center">
              <p className="text-base sm:text-xl font-serif italic text-slate-200 leading-relaxed">
                {testimonials[currentTestimonial].quote}
              </p>
              <div className="mt-6">
                <div className="font-bold text-orange-400 text-sm">
                  {testimonials[currentTestimonial].author}
                </div>
<div className="text-xs text-slate-300 mt-0.5">
                  {testimonials[currentTestimonial].role}
                </div>
              </div>
            </div>

            <div className="flex justify-center space-x-2 mt-8">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentTestimonial(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    currentTestimonial === idx ? "bg-orange-500 w-8" : "bg-slate-700"
                  }`}
                  aria-label={`Go to testimonial ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-orange-600 to-orange-700 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-orange-200">
                GET IN TOUCH
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white mt-1">
                Elevate the quality of your communication
              </h2>
              <p className="text-orange-100 text-xs sm:text-sm mt-2 max-w-xl">
                Increase your team's productivity and earn your clients' trust with excellence-driven services.
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <a
href="https://wa.me/8801930032701"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-white text-orange-600 font-bold text-xs rounded-full shadow hover:bg-orange-50 transition"
              >
                Speak with a Consultant
              </a>
              <button
                onClick={() => setDirectFormOpen(true)}
                className="px-6 py-3 bg-orange-800 hover:bg-orange-900 text-white font-bold text-xs rounded-full border border-orange-500/50 transition"
              >
                Submit a Direct Request
              </button>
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

export default AboutUs;
