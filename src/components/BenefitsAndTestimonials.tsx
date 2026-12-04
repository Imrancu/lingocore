import React, { useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, CheckCircle2, ShieldCheck, Globe, Users, Headphones } from "lucide-react";

interface BenefitsAndTestimonialsProps {
  onDirectRequest: () => void;
  onRequestQuote: () => void;
}

export const BenefitsAndTestimonials: React.FC<BenefitsAndTestimonialsProps> = ({
  onDirectRequest,
  onRequestQuote,
}) => {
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
      role: "State-certified Court Interpreter",
    },
    {
      quote:
        "“During the time I worked with Mrs. Franco, I came to know her as a dedicated interpreter, always willing to help others and with an excellent work ethic. She also proved to be an eager learner, asking all kinds of relevant questions about our work together to enhance her knowledge, whether in vocabulary or other subjects. She is also someone who accepts constructive criticism very positively...”",
      author: "C. C.",
      role: "Senior Multilingual Consultant",
    },
  ];

  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <div id="about" className="overflow-hidden">
      
      {/* Why Choose Words.Work / Main Benefits */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="inline-block uppercase tracking-wider text-xs font-bold text-orange-600 bg-orange-100/80 px-4 py-1.5 rounded-full mb-3">
              Main Benefits
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-slate-900 leading-tight">
              Why choose <span className="text-orange-600">LingoCore</span>?
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-600">
              Well-defined processes that combine technology, experience, and human service.
            </p>
          </div>

          {/* Benefit Block 1 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-24">
            <div className="bg-gradient-to-br from-orange-50 to-amber-50/50 rounded-3xl p-8 sm:p-12 border border-orange-100/80 flex flex-col justify-center items-center text-center">
              <div className="w-20 h-20 rounded-full bg-white shadow-md flex items-center justify-center mb-6">
                <Globe className="w-10 h-10 text-orange-600" />
              </div>
              <div className="flex space-x-3 mb-4">
                <span className="bg-orange-600 text-white text-xs font-bold px-3 py-1 rounded-full">Global Reach</span>
                <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full">100+ Dialects</span>
              </div>
              <p className="text-slate-600 font-medium text-sm">Translating culture, tone, and technical nuances seamlessly.</p>
            </div>

            <div>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 mb-4">
                Multilingual and Multicultural Support
              </h3>
              <p className="text-slate-600 leading-relaxed mb-8">
                We connect people in different languages, respecting cultures and contexts to ensure clarity in all communication.
              </p>
              <button
                onClick={onDirectRequest}
                className="inline-flex items-center px-6 py-3.5 bg-orange-600 hover:bg-orange-700 text-white text-sm font-bold rounded-full shadow-md transition"
              >
                <span>Start now</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </button>
            </div>
          </div>

          {/* Benefit Block 2 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-24">
            <div className="order-2 lg:order-1">
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 mb-4">
                Professionals with Proven Experience
              </h3>
              <p className="text-slate-600 leading-relaxed mb-8">
                Our team works in courts, hospitals, companies, and at in-person, hybrid, and online conferences, offering accuracy in highly complex environments.
              </p>
              <a
                href="#about"
                className="inline-flex items-center px-6 py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-900 text-sm font-bold rounded-full transition"
              >
                <span>About our company</span>
              </a>
            </div>

            <div className="order-1 lg:order-2 rounded-3xl overflow-hidden shadow-2xl border border-slate-100">
              <img
                src="https://vibe.filesafe.space/1785864621986601817/assets/7b6204f5-560c-4388-ab23-ec61240f9fc0.png"
                alt="Professional Interpreter in video call"
                className="w-full h-80 lg:h-96 object-cover"
              />
            </div>
          </div>

          {/* Benefit Block 3 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-24">
            <div className="bg-gradient-to-br from-slate-50 to-orange-50/30 rounded-3xl p-8 sm:p-12 border border-slate-200/80 flex flex-col justify-center items-center text-center">
              <div className="w-20 h-20 rounded-full bg-white shadow-md flex items-center justify-center mb-6">
                <ShieldCheck className="w-10 h-10 text-blue-600" />
              </div>
              <div className="text-blue-900 font-serif font-bold text-xl mb-2">Maximum Security & Privacy</div>
              <p className="text-slate-600 font-medium text-sm">Strict non-disclosure agreements & HIPAA/legal compliant handling.</p>
            </div>

            <div>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 mb-4">
                Guaranteed Confidentiality and Precision
              </h3>
              <p className="text-slate-600 leading-relaxed mb-8">
                We handle every piece of information with absolute confidentiality and deliver accurate translations in every detail.
              </p>
              <button
                onClick={onDirectRequest}
                className="inline-flex items-center px-6 py-3.5 bg-orange-600 hover:bg-orange-700 text-white text-sm font-bold rounded-full shadow-md transition"
              >
                <span>Submit a direct request</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </button>
            </div>
          </div>

          {/* Benefit Block 4 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="order-2 lg:order-1">
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 mb-4">
                Fast and Personalized Support
              </h3>
              <p className="text-slate-600 leading-relaxed mb-8">
                We resolve your demands with agility, innovation, and human service adapted to your needs.
              </p>
              <a
href="https://wa.me/8801930032701"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-6 py-3.5 bg-orange-600 hover:bg-orange-700 text-white text-sm font-bold rounded-full shadow-md transition"
              >
                <span>Request a quote</span>
              </a>
            </div>

            <div className="order-1 lg:order-2 rounded-3xl overflow-hidden shadow-2xl border border-slate-100">
              <img
                src="https://vibe.filesafe.space/1785864621986601817/assets/72a3f5d0-0599-4d19-acb9-62ab922c66d5.png"
                alt="Translator at work"
                className="w-full h-80 lg:h-96 object-cover"
              />
            </div>
          </div>

        </div>
      </section>

      {/* Testimonials Slider Section */}
      <section className="py-20 lg:py-24 border-y border-orange-100" style={{ backgroundColor: "#3d0d05" }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-10">
<span className="inline-block uppercase tracking-wider text-xs font-bold text-orange-300 bg-white/15 px-4 py-1 rounded-full border border-orange-400/30">
              Testimonials
            </span>
          </div>

          {/* Testimonial Card */}
          <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-8 sm:p-12 shadow-xl border border-white/10 relative">
            
            <p className="text-slate-700 text-base sm:text-lg lg:text-xl font-serif italic leading-relaxed mb-8 text-center sm:text-left">
              {testimonials[currentTestimonial].quote}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-between pt-6 border-t border-slate-100 gap-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-orange-600 text-white font-bold flex items-center justify-center text-sm">
                  {testimonials[currentTestimonial].author}
                </div>
                <div>
                  <div className="flex items-center space-x-1.5 font-bold text-slate-900 text-sm">
                    <span>{testimonials[currentTestimonial].author}</span>
                    <CheckCircle2 className="w-4 h-4 text-orange-600 fill-orange-100" />
                  </div>
                  <div className="text-xs text-slate-500 font-medium">
                    {testimonials[currentTestimonial].role}
                  </div>
                </div>
              </div>

              {/* Slider Controls */}
              <div className="flex items-center space-x-3">
                <button
                  onClick={prevTestimonial}
                  aria-label="Previous Testimonial"
                  className="w-10 h-10 rounded-full bg-slate-100 hover:bg-orange-600 hover:text-white text-slate-700 flex items-center justify-center transition"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <div className="flex space-x-1.5">
                  {testimonials.map((_, i) => (
                    <span
                      key={i}
                      className={`w-2.5 h-2.5 rounded-full transition-all ${
                        currentTestimonial === i ? "bg-orange-600 w-6" : "bg-slate-300"
                      }`}
                    />
                  ))}
                </div>
                <button
                  onClick={nextTestimonial}
                  aria-label="Next Testimonial"
                  className="w-10 h-10 rounded-full bg-slate-100 hover:bg-orange-600 hover:text-white text-slate-700 flex items-center justify-center transition"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

            </div>

          </div>

        </div>
      </section>

    </div>
  );
};
