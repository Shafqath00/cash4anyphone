"use client";

import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from "lucide-react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // In production, send to an API
    setSubmitted(true);
  }

  return (
    <div className="bg-[#FCFAF8] min-h-screen">
      {/* ══════════════════════════════════════
          HERO HEADER
      ══════════════════════════════════════ */}
      <section className="relative bg-[#1A1A1A] text-white py-16 lg:py-24 border-b border-[#8B5E3C]/20 overflow-hidden">
        {/* Subtle Ambient Glow */}
        <div className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 rounded-full bg-[#8B5E3C]/15 blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-32 -mb-32 w-80 h-80 rounded-full bg-[#8B5E3C]/10 blur-[100px] pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-6 tracking-tighter">
            Contact <span className="text-[#8B5E3C]">Us</span>
          </h1>
          <p className="text-[#A3A3A3] text-lg sm:text-xl font-medium max-w-2xl mx-auto tracking-tight leading-relaxed">
            Have a question or need help? Get in touch and we&apos;ll be happy to assist.
          </p>
        </div>
      </section>

      {/* ══════════════════════════════════════
          MAIN CONTENT
      ══════════════════════════════════════ */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            
            {/* Contact Info Sidebar */}
            <div className="space-y-6">
              <div className="bg-white border border-[#F4EDE4] rounded-[24px] p-6 sm:p-8 shadow-sm">
                <h3 className="text-2xl font-black text-[#1A1A1A] mb-8 tracking-tight">Get In Touch</h3>
                <ul className="space-y-6">
                  <li className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#8B5E3C]/10 text-[#8B5E3C] rounded-2xl flex items-center justify-center shrink-0 border border-[#8B5E3C]/10">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div className="pt-1">
                      <p className="text-[11px] font-bold uppercase tracking-widest text-[#A3A3A3] mb-1">Phone</p>
                      <p className="text-sm font-bold text-[#1A1A1A]">0800 123 4567</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#8B5E3C]/10 text-[#8B5E3C] rounded-2xl flex items-center justify-center shrink-0 border border-[#8B5E3C]/10">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="pt-1">
                      <p className="text-[11px] font-bold uppercase tracking-widest text-[#A3A3A3] mb-1">Email</p>
                      <p className="text-sm font-bold text-[#1A1A1A]">hello@cash4anyphone.co.uk</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#8B5E3C]/10 text-[#8B5E3C] rounded-2xl flex items-center justify-center shrink-0 border border-[#8B5E3C]/10">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div className="pt-1">
                      <p className="text-[11px] font-bold uppercase tracking-widest text-[#A3A3A3] mb-1">Address</p>
                      <p className="text-sm font-bold text-[#1A1A1A]">United Kingdom</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#8B5E3C]/10 text-[#8B5E3C] rounded-2xl flex items-center justify-center shrink-0 border border-[#8B5E3C]/10">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div className="pt-1">
                      <p className="text-[11px] font-bold uppercase tracking-widest text-[#A3A3A3] mb-1">Hours</p>
                      <p className="text-sm font-bold text-[#1A1A1A] mb-1">Mon - Fri: 9am - 6pm</p>
                      <p className="text-sm font-medium text-[#6B6B6B]">Sat: 10am - 4pm</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            {/* Contact Form Section */}
            <div className="lg:col-span-2">
              {submitted ? (
                <div className="bg-white border border-[#F4EDE4] rounded-[32px] p-12 text-center shadow-sm h-full flex flex-col justify-center">
                  <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-10 h-10 text-emerald-600" />
                  </div>
                  <h3 className="text-3xl font-black text-[#1A1A1A] mb-4 tracking-tight">Message Sent!</h3>
                  <p className="text-lg text-[#6B6B6B] font-medium leading-relaxed max-w-md mx-auto">
                    Thank you for getting in touch. We&apos;ll get back to you as soon as possible.
                  </p>
                </div>
              ) : (
                <div className="bg-white border border-[#F4EDE4] rounded-[24px] p-6 sm:p-10 shadow-sm">
                  <h3 className="text-2xl font-black text-[#1A1A1A] mb-8 tracking-tight">Send Us a Message</h3>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#6B6B6B] mb-2">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="John Smith"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className="w-full px-4 py-3 bg-[#FCFAF8] border border-[#F4EDE4] rounded-xl text-sm font-medium text-[#1A1A1A] placeholder:text-[#A3A3A3] focus:outline-none focus:ring-4 focus:ring-[#8B5E3C]/10 focus:border-[#8B5E3C] transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#6B6B6B] mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="john@example.com"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          className="w-full px-4 py-3 bg-[#FCFAF8] border border-[#F4EDE4] rounded-xl text-sm font-medium text-[#1A1A1A] placeholder:text-[#A3A3A3] focus:outline-none focus:ring-4 focus:ring-[#8B5E3C]/10 focus:border-[#8B5E3C] transition-all"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#6B6B6B] mb-2">
                        Subject *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="What's this about?"
                        value={form.subject}
                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                        className="w-full px-4 py-3 bg-[#FCFAF8] border border-[#F4EDE4] rounded-xl text-sm font-medium text-[#1A1A1A] placeholder:text-[#A3A3A3] focus:outline-none focus:ring-4 focus:ring-[#8B5E3C]/10 focus:border-[#8B5E3C] transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#6B6B6B] mb-2">
                        Message *
                      </label>
                      <textarea
                        rows={6}
                        required
                        placeholder="How can we help?"
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        className="w-full px-4 py-3 bg-[#FCFAF8] border border-[#F4EDE4] rounded-xl text-sm font-medium text-[#1A1A1A] placeholder:text-[#A3A3A3] focus:outline-none focus:ring-4 focus:ring-[#8B5E3C]/10 focus:border-[#8B5E3C] transition-all resize-none"
                      />
                    </div>
                    
                    <div className="pt-2">
                      <button
                        type="submit"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-10 py-4 bg-[#8B5E3C] text-white font-bold rounded-full hover:bg-[#724D31] transition-all shadow-md shadow-[#8B5E3C]/20 hover:scale-[1.02]"
                      >
                        <Send className="w-4 h-4" />
                        Send Message
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}