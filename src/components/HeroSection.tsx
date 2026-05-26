/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Sparkles, ChevronDown } from "lucide-react";
import { motion } from "motion/react";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-0 pb-20 md:pb-24 bg-gradient-to-b from-brand-blush-50 via-peach-55 to-white">
      {/* Decorative Pastel Soft Shapes (Gradients & Blobs) */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-tr from-brand-blush-200/40 to-peach-200/40 rounded-full blur-3xl animate-pulse-slow pointer-events-none" />
      <div className="absolute right-10 bottom-20 w-[450px] h-[450px] bg-gradient-to-br from-brand-blush-100/30 to-peach-300/30 rounded-full blur-3xl animate-pulse-slow pointer-events-none" style={{ animationDelay: "2s" }} />
      <div className="absolute top-1/2 left-1/3 w-96 h-96 bg-pink-100/20 rounded-full blur-2xl animate-float pointer-events-none" />

      <div className="max-w-[1600px] mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch mb-24">
          
          {/* Left Column: Premium Left Image attached directly to the top and left side */}
          <div className="lg:col-span-6 relative w-full h-[320px] sm:h-[450px] md:h-[500px] lg:h-[580px] overflow-hidden border-b lg:border-b-0 lg:border-r border-brand-blush-100/30 group">
            <img 
              src="https://give.do/blog/wp-content/uploads/2021/11/Education-top-10-blog-banner.jpg" 
              alt="Children studying in active classroom environment" 
              className="w-full h-full object-cover object-center transition-all duration-700 group-hover:scale-[1.03]"
              referrerPolicy="no-referrer"
            />
            {/* Ambient overlay gradient to fade out on the right side into the text content */}
            <div className="absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-brand-blush-50/95 via-brand-blush-50/20 to-transparent pointer-events-none hidden lg:block" />
          </div>

          {/* Right Column: Original Hero text content kept on the right side */}
          <div className="lg:col-span-6 flex flex-col justify-center text-left px-6 py-12 md:py-16 lg:py-16 lg:pr-12 lg:pl-12 xl:pl-16">
            {/* Heading with Elegant Font Pairing */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-slate-900 leading-[1.15] mb-6"
            >
              She Can <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blush-500 to-peach-400 pr-1 italic select-none">Rise</span>, <br />
              She Can <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blush-500 to-brand-blush-600 relative inline-block">
                Lead
                <svg className="absolute -bottom-2 left-0 w-full h-2 text-brand-blush-200/60" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0,0 Q50,11 100,0" stroke="currentColor" strokeWidth="4" fill="none" />
                </svg>
              </span>
            </motion.h1>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="font-sans text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl leading-relaxed font-light mb-8 lg:mb-10"
            >
              The She Can Foundation is an Indian registered non-profit organization dedicated to uplifting underprivileged women. We focus on promoting gender equality, improving essential healthcare access, and creating economic independence opportunities in marginalized rural communities.
            </motion.p>

            {/* Responsive Buttons and Anchors */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="flex flex-col sm:flex-row items-center justify-start space-y-4 sm:space-y-0 sm:space-x-4"
            >
              <a
                href="#contact"
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-brand-blush-500 to-brand-blush-600 text-white rounded-full font-semibold text-base shadow-lg shadow-brand-blush-200 hover:shadow-brand-blush-300 hover:scale-[1.02] active:scale-95 transition-all text-center cursor-pointer"
              >
                Partner With Us
              </a>
              <a
                href="#about"
                className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-brand-blush-50/50 text-gray-700 border border-brand-blush-200/80 rounded-full font-semibold text-base transition-all text-center cursor-pointer"
              >
                Explore Impact Report
              </a>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
