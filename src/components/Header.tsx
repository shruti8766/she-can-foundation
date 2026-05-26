/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Heart, Menu, X, Settings2, UserCheck, BarChart3 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface HeaderProps {
  currentView: "landing" | "admin";
  setView: (view: "landing" | "admin") => void;
  submissionCount: number;
}

export default function Header({ currentView, setView, submissionCount }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll);
    // Initial call
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Home", href: "#" },
  ];

  const handleNavClick = (href: string) => {
    setView("landing");
    setIsOpen(false);
    
    // Smooth scroll to element after small timeout (to ensure we are on the landing view)
    setTimeout(() => {
      if (href === "#") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }, 50);
  };

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? "bg-white/70 backdrop-blur-md border-b border-brand-blush-100 shadow-sm" 
        : "bg-transparent border-b-transparent border-b"
    }`}>
      <div className="max-w-[1600px] mx-auto px-4 md:px-12">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Brand Title */}
          <div 
            className="flex items-center cursor-pointer group"
            onClick={() => { setView("landing"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
          >
            <div className="w-10 h-10 rounded-full overflow-hidden flex items-center justify-center shadow-md shadow-brand-blush-200 group-hover:scale-105 transition-transform duration-300 bg-white border border-brand-blush-100/50">
              <img
                src="https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=192,h=192,fit=crop,f=png/Aq2NJ23MzBH2rx2j/she-A0x4keRWN9FkzVg3.jpg"
                alt="She Can Foundation Logo"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="ml-3 font-serif">
              <span className="text-xl sm:text-2xl font-bold tracking-tight block leading-none">
                <span className="bg-gradient-to-r from-brand-blush-600 to-brand-blush-500 bg-clip-text text-transparent">She </span>
                <span className="bg-gradient-to-r from-brand-blush-500 to-peach-400 bg-clip-text text-transparent relative inline-block pb-1">
                  Can
                  <svg className="absolute -bottom-1 left-0 w-full h-1.5 text-brand-blush-300/80" viewBox="0 0 100 10" preserveAspectRatio="none">
                    <path d="M0,0 Q50,11 100,0" stroke="currentColor" strokeWidth="4" fill="none" />
                  </svg>
                </span>
              </span>
              <span className="block text-[10px] uppercase tracking-[0.15em] text-gray-400 font-semibold font-sans mt-1">
                Foundation
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            {currentView === "landing" && navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.href)}
                className="text-gray-600 hover:text-brand-blush-500 font-medium text-sm transition-colors duration-200 cursor-pointer relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-brand-blush-400 after:transition-all hover:after:w-full"
              >
                {item.label}
              </button>
            ))}

            {/* Portal Action Toggle Button */}
            <button
              onClick={() => {
                setView(currentView === "landing" ? "admin" : "landing");
              }}
              className={`flex items-center space-x-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 shadow-sm cursor-pointer ${
                currentView === "admin"
                  // Active on Admin mode
                  ? "bg-slate-800 text-white hover:bg-slate-700 hover:shadow-slate-200"
                  // Active on Landing page
                  : "bg-brand-blush-100 hover:bg-brand-blush-200 text-brand-blush-600 hover:shadow-brand-blush-200 hover:shadow-md"
              }`}
            >
              {currentView === "admin" ? (
                <>
                  <UserCheck className="w-4 h-4" />
                  <span>Public Website</span>
                </>
              ) : (
                <>
                  <Settings2 className="w-4 h-4" />
                  <span>Admin Dashboard</span>
                  {submissionCount > 0 && (
                    <span className="inline-flex items-center justify-center px-2 py-0.5 ml-1 text-xs font-bold leading-none text-white bg-brand-blush-500 rounded-full animate-bounce">
                      {submissionCount}
                    </span>
                  )}
                </>
              )}
            </button>
          </div>

          {/* Mobile Screen Menu Triggers */}
          <div className="flex md:hidden items-center space-x-3">
            {submissionCount > 0 && currentView !== "admin" && (
              <span className="inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white bg-brand-blush-500 rounded-full">
                {submissionCount}
              </span>
            )}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-gray-500 hover:text-brand-blush-500 hover:bg-brand-blush-50 focus:outline-none"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Overlay Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-t border-brand-blush-100 bg-white"
          >
            <div className="px-4 pt-2 pb-6 space-y-3">
              {currentView === "landing" && navItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => handleNavClick(item.href)}
                  className="block w-full text-left py-2.5 px-4 rounded-xl text-gray-600 hover:text-brand-blush-500 hover:bg-brand-blush-50 font-medium text-base transition-all cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
              
              <div className="pt-3 border-t border-gray-100">
                <button
                  onClick={() => {
                    setView(currentView === "landing" ? "admin" : "landing");
                    setIsOpen(false);
                  }}
                  className={`flex items-center justify-center space-x-2 w-full py-3 px-4 rounded-xl text-base font-semibold transition-all ${
                    currentView === "admin"
                      ? "bg-slate-800 text-white"
                      : "bg-brand-blush-100 text-brand-blush-600 hover:bg-brand-blush-200"
                  }`}
                >
                  {currentView === "admin" ? (
                    <>
                      <UserCheck className="w-5 h-5" />
                      <span>Back to Public Website</span>
                    </>
                  ) : (
                    <>
                      <Settings2 className="w-5 h-5" />
                      <span>Admin Dashboard ({submissionCount})</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
