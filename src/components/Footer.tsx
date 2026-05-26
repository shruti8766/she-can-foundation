/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Shield } from "lucide-react";

function NewsletterForm() {
  const [email, setEmail] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() && email.includes("@")) {
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <div className="bg-emerald-50 border border-emerald-100 text-emerald-800 text-xs rounded-lg p-3 mt-2">
        ✓ Subscribed! Thank you for staying connected.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="relative mt-2">
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="email address"
        className="w-full pl-3 pr-10 py-2.5 bg-brand-blush-50/50 border border-brand-blush-100 rounded-lg text-xs text-slate-700 placeholder-brand-blush-300 focus:outline-none focus:border-brand-blush-400 focus:bg-white transition-all"
      />
      <button 
        type="submit"
        className="absolute right-2 top-1/2 -translate-y-1/2 text-brand-blush-500 hover:text-brand-blush-600 text-xs font-bold px-1"
      >
        Go
      </button>
    </form>
  );
}

export default function Footer() {
  return (
    <footer className="bg-white/60 text-slate-500 font-sans border-t border-brand-blush-100 select-none">
      <div className="max-w-[1600px] mx-auto px-4 md:px-12 pt-16 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-brand-blush-100">
          
          {/* Col 1: Brand Pitch */}
          <div className="lg:col-span-8 space-y-4">
            <div className="flex items-center">
              <div className="w-9 h-9 rounded-full overflow-hidden flex items-center justify-center shadow-md shadow-brand-blush-200 bg-white border border-brand-blush-100/50">
                <img
                  src="https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=192,h=192,fit=crop,f=png/Aq2NJ23MzBH2rx2j/she-A0x4keRWN9FkzVg3.jpg"
                  alt="She Can Foundation Logo"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="ml-3">
                <span className="font-serif text-lg font-bold tracking-tight text-brand-blush-900">
                  She Can
                </span>
                <span className="block text-[9px] uppercase tracking-[0.15em] text-brand-blush-500 font-bold">
                  Foundation
                </span>
              </div>
            </div>
            
            <p className="text-sm text-slate-500 font-light leading-relaxed max-w-2xl">
              An Indian registered non-profit organization under the Indian Society Registration Act of 1860, dedicated to promoting gender equality, improving menstrual and essential healthcare access, and creating sustainable economic independence for underprivileged women.
            </p>
          </div>

          {/* Col 2: Micro newsletter */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-brand-blush-600">
              The Dispatch
            </h4>
            <p className="text-[11px] text-slate-400 font-light leading-normal">
              Subscribe to standard secure weekly updates on grants, initiatives, and regional roundtables.
            </p>
            <NewsletterForm />
          </div>

        </div>

        {/* Lower Row: Disclaimers & Copyrights */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-[11px] text-slate-400">
          <div>
            <p>© {new Date().getFullYear()} She Can Foundation • Non-Profit Organization</p>
          </div>
          <div className="flex space-x-6">
            <a href="#" className="hover:underline hover:text-brand-blush-600">Terms of Engagement</a>
            <a href="#" className="hover:underline hover:text-brand-blush-600">Security Framework</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
