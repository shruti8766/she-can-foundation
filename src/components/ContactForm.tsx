/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { User, Mail, MessageSquare, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ContactFormProps {
  onSubmissionSuccess: () => void;
}

export default function ContactForm({ onSubmissionSuccess }: ContactFormProps) {
  // Input fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  // States
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [validationErrors, setValidationErrors] = useState<{
    name?: string;
    email?: string;
    message?: string;
  }>({});

  // Handlers
  const validateForm = () => {
    const errors: typeof validationErrors = {};
    if (!name.trim()) {
      errors.name = "Your beautiful name is required.";
    } else if (name.trim().length < 2) {
      errors.name = "Name must be at least 2 characters.";
    }

    if (!email.trim()) {
      errors.email = "Your email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errors.email = "Please enter a valid email address.";
    }

    if (!message.trim()) {
      errors.message = "Please write a message to share with us.";
    } else if (message.trim().length < 10) {
      errors.message = "Message must be at least 10 characters long.";
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!validateForm()) return;

    setIsLoading(true);

    try {
      const response = await fetch("/api/submissions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong while submitting the form.");
      }

      setSuccess(true);
      setName("");
      setEmail("");
      setMessage("");
      setValidationErrors({});
      
      // Let parent node reload counts
      onSubmissionSuccess();
    } catch (err: any) {
      setErrorMessage(err.message || "Failed to submit. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-[1600px] mx-auto px-4 md:px-12">
        
        {/* Visual Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Supportive Copy Section */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-semibold text-brand-blush-500 uppercase tracking-widest block">
              Contact & Collaboration
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 tracking-tight leading-tight">
              Partner & Connect <br className="hidden sm:inline" />
              With She Can
            </h2>
            <p className="text-gray-500 text-base font-light leading-relaxed">
              Whether you are looking to support menstrual hygiene, enroll in a vocational skill program, volunteer at our rural workshops, or share feedback, we are excited to work together.
            </p>

            <div className="pt-6 border-t border-brand-blush-100 space-y-4">
              <div className="flex items-start">
                <div className="w-10 h-10 rounded-full bg-brand-blush-50 border border-brand-blush-100 flex items-center justify-center shrink-0">
                  <span className="text-sm">📍</span>
                </div>
                <div className="ml-4">
                  <h4 className="text-sm font-semibold text-slate-800">NGO Registered Office</h4>
                  <p className="text-xs text-gray-400">She Can Foundation, Mumbai, Maharashtra, India</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-10 h-10 rounded-full bg-brand-blush-50 border border-brand-blush-100 flex items-center justify-center shrink-0">
                  <span className="text-sm">📧</span>
                </div>
                <div className="ml-4">
                  <h4 className="text-sm font-semibold text-slate-800">Direct Inquiries</h4>
                  <p className="text-xs text-gray-400">hello@shecanfoundation.org</p>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Form Component Container */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-[32px] p-8 sm:p-10 shadow-[0_20px_50px_rgba(232,126,142,0.12)] border border-brand-blush-100/50 relative">
              
              <form onSubmit={handleSubmit} className="space-y-5">
                
                {errorMessage && (
                  <div className="flex items-center space-x-2 bg-red-50 border border-red-200 text-red-600 p-4 rounded-xl text-sm">
                    <AlertCircle className="w-5 h-5 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {/* Name */}
                <div className="space-y-1">
                  <label htmlFor="form-name" className="text-[10px] uppercase font-bold tracking-wider text-brand-blush-400 ml-1 block">
                    Full Name
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-brand-blush-300">
                      <User className="w-4 h-4" />
                    </div>
                    <input
                      id="form-name"
                      type="text"
                      className={`w-full pl-10 pr-4 py-3.5 bg-brand-blush-50/30 border rounded-2xl text-slate-800 placeholder:text-brand-blush-200 focus:outline-none focus:ring-2 focus:ring-brand-blush-200 focus:border-brand-blush-300 transition-all ${
                        validationErrors.name ? "border-red-300 focus:ring-red-200" : "border-brand-blush-100"
                      }`}
                      placeholder="Jane Doe"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (validationErrors.name) setValidationErrors({ ...validationErrors, name: undefined });
                      }}
                    />
                  </div>
                  {validationErrors.name && (
                    <p className="text-xs text-red-500 mt-1">{validationErrors.name}</p>
                  )}
                </div>

                {/* Email Address */}
                <div className="space-y-1">
                  <label htmlFor="form-email" className="text-[10px] uppercase font-bold tracking-wider text-brand-blush-400 ml-1 block">
                    Email Address
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-brand-blush-300">
                      <Mail className="w-4 h-4" />
                    </div>
                    <input
                      id="form-email"
                      type="email"
                      className={`w-full pl-10 pr-4 py-3.5 bg-brand-blush-50/30 border rounded-2xl text-slate-800 placeholder:text-brand-blush-200 focus:outline-none focus:ring-2 focus:ring-brand-blush-200 focus:border-brand-blush-300 transition-all ${
                        validationErrors.email ? "border-red-300 focus:ring-red-200" : "border-brand-blush-100"
                      }`}
                      placeholder="jane@example.com"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (validationErrors.email) setValidationErrors({ ...validationErrors, email: undefined });
                      }}
                    />
                  </div>
                  {validationErrors.email && (
                    <p className="text-xs text-red-500 mt-1">{validationErrors.email}</p>
                  )}
                </div>

                {/* Message Box */}
                <div className="space-y-1">
                  <label htmlFor="form-message" className="text-[10px] uppercase font-bold tracking-wider text-brand-blush-400 ml-1 block">
                    Your Message
                  </label>
                  <div className="relative">
                    <div className="absolute top-4 left-3.5 pointer-events-none text-brand-blush-300">
                      <MessageSquare className="w-4 h-4" />
                    </div>
                    <textarea
                      id="form-message"
                      rows={3}
                      className={`w-full pl-10 pr-4 py-3.5 bg-brand-blush-50/30 border rounded-2xl text-slate-800 placeholder:text-brand-blush-200 focus:outline-none focus:ring-2 focus:ring-brand-blush-200 focus:border-brand-blush-300 transition-all resize-none ${
                        validationErrors.message ? "border-red-300 focus:ring-red-200" : "border-brand-blush-100"
                      }`}
                      placeholder="How can we help?"
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (validationErrors.message) setValidationErrors({ ...validationErrors, message: undefined });
                      }}
                    />
                  </div>
                  {validationErrors.message && (
                    <p className="text-xs text-red-500 mt-1">{validationErrors.message}</p>
                  )}
                </div>

                {/* Submission CTA */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-4 bg-brand-blush-500 hover:bg-brand-blush-600 text-white rounded-2xl text-sm font-semibold shadow-lg shadow-brand-blush-200/50 hover:shadow-brand-blush-200 transition-all duration-300 disabled:opacity-75 cursor-pointer disabled:cursor-not-allowed transform active:scale-98"
                >
                  {isLoading ? (
                    <div className="flex items-center space-x-2">
                      <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      <span>Transmitting Form Security Securely...</span>
                    </div>
                  ) : (
                    <>
                      <span>Submit Inquiry</span>
                      <Send className="w-4 h-4 ml-1" />
                    </>
                  )}
                </button>

              </form>

            </div>
          </div>

        </div>

      </div>

      {/* Modern Pop-up Dialog on success */}
      <AnimatePresence>
        {success && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              transition={{ type: "spring", duration: 0.4 }}
              className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl border border-brand-blush-100 text-center relative overflow-hidden"
            >
              {/* Top soft aesthetic background flair */}
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-brand-blush-400 via-brand-blush-500 to-peach-400" />
              
              <div className="mx-auto w-16 h-16 bg-brand-blush-50 rounded-full flex items-center justify-center mb-6 border border-brand-blush-200">
                <CheckCircle2 className="w-8 h-8 text-brand-blush-500 fill-brand-blush-50/10" />
              </div>

              <h3 className="font-serif text-2xl font-bold text-slate-800 mb-2">
                Form Submitted Successfully
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-6 font-light">
                Thank you for taking the first step. Our grassroots team is excited to coordinate your interest with our local district coordinators, health trainers, and vocational educators. We will reach back shortly.
              </p>

              <button
                onClick={() => setSuccess(false)}
                className="w-full py-3 bg-brand-blush-500 hover:bg-brand-blush-600 text-white font-semibold rounded-xl shadow-md shadow-brand-blush-100 cursor-pointer transition-all"
              >
                Continue Exploring
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
