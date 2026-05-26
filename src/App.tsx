/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import ContactForm from "./components/ContactForm";
import AdminDashboard from "./components/AdminDashboard";
import Footer from "./components/Footer";
import { Sparkles, HeartPulse, Quote, ArrowUpRight, GraduationCap, Coins, Briefcase, Users, Heart } from "lucide-react";
import { motion } from "motion/react";

export default function App() {
  const [view, setView] = useState<"landing" | "admin">("landing");
  const [submissionCount, setSubmissionCount] = useState<number>(0);

  // Fetch count of submissions for Navbar Badge statistics
  const fetchSubmissionStats = async () => {
    try {
      const res = await fetch("/api/submissions/stats");
      if (res.ok) {
        const data = await res.json();
        setSubmissionCount(data.totalCount || 0);
      }
    } catch (err) {
      console.error("Failed to read submission statistics", err);
    }
  };

  useEffect(() => {
    fetchSubmissionStats();
  }, []);

  const testimonials = [
    {
      name: "Priyanshi Sharma • Jaipur",
      role: "Beneficiary, 'Her Period Shouldn't End Her Education' Campaign",
      img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=300&auto=format&fit=crop",
      quote: "Thanks to the She Can Foundation's Menstrual Hygiene workshops and the regular distribution of free sanitary pads and dignity kits, I no longer have to skip school days every month. They turned my hesitation into self-confidence.",
    },
    {
      name: "Lakshmi Devi • rural Bihar",
      role: "Owner, Lakshmi Tailors (Skill Development & Micro-Entrepreneurship)",
      img: "https://images.unsplash.com/photo-1589156280159-27698a70f29e?auto=format&fit=crop&q=80&w=300",
      quote: "With the Rural Women Empowerment program, I learned professional sewing, tailoring, and micro-business skills. Today, I run my custom boutique independently and help feed my entire family with pride and honor.",
    },
    {
      name: "Anjali Patil • Pune",
      role: "Grassroots Volunteer, Women's Rights & Advocacy Program",
      img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=300&auto=format&fit=crop",
      quote: "The advocacy campaigns conducted by She Can Foundation didn't just teach us about our rights, they gave rural assemblies the tools to challenge gender inequality and improve local healthcare access safely.",
    }
  ];

  return (
    <div id="applet-root" className="min-h-screen flex flex-col bg-brand-blush-50 text-gray-700">
      
      {/* Universal Sticky Elegant Navigation BAR */}
      <Header 
        currentView={view} 
        setView={setView} 
        submissionCount={submissionCount} 
      />

      {/* Dynamic Main Viewport Display Router */}
      <main className="flex-1">
        {view === "landing" ? (
          <div>
            
            {/* 1. Immersive Hero Landing Hub */}
            <HeroSection />

            {/* 2. Impact Indicators & Pillars section */}
            <section id="impact" className="py-20 bg-gradient-to-b from-white to-brand-blush-50">
              <div className="max-w-[1600px] mx-auto px-4 md:px-12">
                
                <div className="text-center max-w-3xl mx-auto mb-16">
                  <span className="text-xs font-semibold text-brand-blush-500 uppercase tracking-widest block mb-1">
                    Grassroots Community Upliftment
                  </span>
                  <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
                    Promoting Equality, Health, & Economic Freedom
                  </h2>
                  <p className="text-sm text-gray-500 mt-2 font-light">
                    Registered under the Indian Society Registration Act of 1860, we drive systemic change in underprivileged and marginalized communities.
                  </p>
                  <div className="w-12 h-1 bg-brand-blush-300 mx-auto rounded-full mt-4" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  
                  {/* Card 1 */}
                  <div className="bg-white p-8 rounded-3xl border border-brand-blush-100 shadow-sm hover:shadow-md transition">
                    <div className="w-12 h-12 rounded-2xl bg-brand-blush-50 flex items-center justify-center text-brand-blush-500 mb-6">
                      <HeartPulse className="w-6 h-6" />
                    </div>
                    <h3 className="font-serif text-xl font-bold text-slate-800 mb-2">Menstrual Hygiene & Kits</h3>
                    <p className="text-gray-500 text-sm leading-relaxed font-light">
                      Spearheading the core campaign <strong>“Her Period Shouldn’t End Her Education”</strong> by distributing thousands of free sanitary pads, hygiene dignity kits, and hosting school awareness workshops.
                    </p>
                  </div>

                  {/* Card 2 */}
                  <div className="bg-white p-8 rounded-3xl border border-brand-blush-100 shadow-sm hover:shadow-md transition">
                    <div className="w-12 h-12 rounded-2xl bg-peach-100/50 flex items-center justify-center text-peach-500 mb-6">
                      <Coins className="w-6 h-6" />
                    </div>
                    <h3 className="font-serif text-xl font-bold text-slate-800 mb-2">Skill Development & Trades</h3>
                    <p className="text-gray-500 text-sm leading-relaxed font-light">
                      Uplifting rural women through tailored vocational training programs like tailoring, apparel design, handicraft production, computer literacy, and micro-entrepreneurship.
                    </p>
                  </div>

                  {/* Card 3 */}
                  <div className="bg-white p-8 rounded-3xl border border-brand-blush-100 shadow-sm hover:shadow-md transition">
                    <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-500 mb-6">
                      <Sparkles className="w-6 h-6" />
                    </div>
                    <h3 className="font-serif text-xl font-bold text-slate-800 mb-2">Advocacy & Healthcare</h3>
                    <p className="text-gray-500 text-sm leading-relaxed font-light">
                      Organizing nationwide rights awareness drives, helping women gain medical access, promoting gender equality, and driving legal empowerment inside marginalized districts.
                    </p>
                  </div>

                </div>

              </div>
            </section>

            {/* 3. Deepening Our Roots split section */}
            <section id="about" className="py-20 md:py-24 bg-gradient-to-b from-brand-blush-50 via-white to-white overflow-hidden">
              <div className="max-w-[1600px] mx-auto px-4 md:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                  
                  {/* Left Column: Info list */}
                  <div className="lg:col-span-7 space-y-10">
                    <div>
                      <span className="text-xs font-semibold text-brand-blush-500 uppercase tracking-widest block mb-1">
                        Our Mission & Journey
                      </span>
                      <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
                        Deepening Our Roots of Social Upliftment
                      </h2>
                      <div className="w-12 h-1 bg-brand-blush-300 rounded-full mt-3" />
                    </div>

                    <div className="space-y-8">
                      {/* Point 1 */}
                      <div className="flex items-start space-x-4">
                        <div className="p-3 bg-brand-blush-50 rounded-2xl text-brand-blush-500 shrink-0 mt-1 shadow-sm border border-brand-blush-105">
                          <Heart className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="font-sans font-bold text-slate-800 text-base mb-1">
                            Eradicating Shame & Restoring Dignity
                          </h4>
                          <p className="text-sm text-gray-500 font-light leading-relaxed">
                            For many adolescent girls in marginalized communities, the lack of resources during menstruation leads to deadly diseases, lost education, and profound shame. The foundation combats this by providing dignity kits and sanitary pads, allowing girls to continue their education without fear or humiliation.
                          </p>
                        </div>
                      </div>

                      {/* Point 2 */}
                      <div className="flex items-start space-x-4">
                        <div className="p-3 bg-amber-50 rounded-2xl text-amber-600 shrink-0 mt-1 shadow-sm border border-amber-100">
                          <Coins className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="font-sans font-bold text-slate-800 text-base mb-1">
                            Breaking Cycles of Poverty
                          </h4>
                          <p className="text-sm text-gray-500 font-light leading-relaxed">
                            The foundation views empowerment as the ultimate catalyst for societal change. When women are given access to skill-building, vocational training, and economic resources, they step out of the shadows and become change agents within their own families and communities.
                          </p>
                        </div>
                      </div>

                      {/* Point 3 */}
                      <div className="flex items-start space-x-4">
                        <div className="p-3 bg-indigo-50 rounded-2xl text-indigo-500 shrink-0 mt-1 shadow-sm border border-indigo-100">
                          <Sparkles className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="font-sans font-bold text-slate-800 text-base mb-1">
                            Holistic Wellness & Safety
                          </h4>
                          <p className="text-sm text-gray-500 font-light leading-relaxed">
                            True empowerment goes beyond financial growth; it encompasses emotional healing and the courage to speak up against gender violence. The foundation curates safe spaces where women are taught to embrace self-awareness, heal from trauma, and withstand societal obstacles.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Premium Image with absolute geometric shadow */}
                  <div className="lg:col-span-5 relative">
                    <div className="absolute inset-0 bg-gradient-to-tr from-brand-blush-200/40 to-peach-200/20 rounded-3xl blur-xl -z-10 transform translate-x-2 translate-y-4" />
                    <div className="overflow-hidden rounded-3xl shadow-xl hover:shadow-2xl transition duration-500 border border-brand-blush-100/50">
                      <img 
                        src="https://akm-img-a-in.tosshub.com/indiatoday/images/story/202407/how-to-start-an-ngo-175922739-16x9_0.jpg?VersionId=buesIO_jv.Z1G3PFC7JPztLdZ8qtdHUA&size=690:388" 
                        alt="Empowering through solidarity and education"
                        className="w-full h-auto object-cover transition-transform duration-700 hover:scale-[1.02]"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </div>

                </div>
              </div>
            </section>

            {/* 4. Community Testimonials: Voices of Change */}
            <section id="testimonials" className="py-20 bg-white">
              <div className="max-w-[1600px] mx-auto px-4 md:px-12">
                
                <div className="text-center max-w-3xl mx-auto mb-16">
                  <span className="text-xs font-semibold text-brand-blush-500 uppercase tracking-widest block mb-1">
                    Fellowship Stories
                  </span>
                  <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
                    Voices of Change
                  </h2>
                  <div className="w-12 h-1 bg-brand-blush-300 mx-auto rounded-full mt-4" />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {testimonials.map((t, idx) => (
                    <motion.div
                      whileHover={{ scale: 1.01 }}
                      key={idx}
                      className="bg-brand-blush-50/40 p-8 rounded-3xl border border-brand-blush-100 flex flex-col justify-between"
                    >
                      <div>
                        <div className="text-brand-blush-400 mb-6">
                          <Quote className="w-8 h-8 opacity-40 fill-current" />
                        </div>
                        <p className="text-gray-600 text-sm leading-relaxed font-light italic mb-8">
                          "{t.quote}"
                        </p>
                      </div>

                      <div className="flex items-center pt-6 border-t border-brand-blush-100">
                        <img 
                          src={t.img} 
                          alt={t.name}
                          referrerPolicy="no-referrer"
                          className="w-12 h-12 rounded-full object-cover border-2 border-brand-blush-200"
                        />
                        <div className="ml-3">
                          <h4 className="font-sans font-bold text-slate-800 text-sm">{t.name}</h4>
                          <p className="text-[11px] text-brand-blush-500 font-semibold">{t.role}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

              </div>
            </section>

            {/* 4. Elegant Action submission Form Panel */}
            <ContactForm onSubmissionSuccess={fetchSubmissionStats} />

          </div>
        ) : (
          
          /* Admin Dashboard Suite */
          <div className="animate-fade-in">
            <AdminDashboard onRefreshCount={fetchSubmissionStats} />
          </div>

        )}
      </main>

      {/* Elegant Universal Footer */}
      <Footer />
    </div>
  );
}
