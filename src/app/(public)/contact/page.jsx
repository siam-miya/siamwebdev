'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Fallback: Form submit করলে জিমেইল মেসেজ উইন্ডো ওপেন করবে
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=siammiya2024@gmail.com&su=${encodeURIComponent(
      formData.subject || 'New Contact Request'
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\n\nMessage:\n${formData.message}`
    )}`;

    window.open(gmailUrl, '_blank');
  };

  return (
    <section className="min-h-screen bg-white py-16 px-6 sm:px-12 lg:px-20 flex items-center justify-center">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* বাম দিক - কন্টাক্ট ইনফরমেশন সেকশন */}
          <div className="lg:col-span-5 space-y-10">
            {/* হেডিং */}
            <div>
              <span className="text-[#f1b438] font-bold text-sm tracking-wider block mb-2">
                Contact
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-950 tracking-tight leading-none">
                <span className="relative inline-block z-10 mr-1">
                  <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 sm:w-12 h-10 sm:h-12 bg-[#f1b438] rounded-full -z-10" />
                  L
                </span>
                et’s<br />connect
              </h1>
            </div>

            {/* ইনফো লিস্ট */}
            <div className="space-y-6 pt-2">
              
              {/* ইমেইল */}
              <div className="border-b border-gray-100 pb-6">
                <div className="flex items-start gap-4">
                  <div className="p-1 text-slate-950 mt-1">
                    <Mail className="w-6 h-6 stroke-[1.8]" />
                  </div>
                  <div>
                    <span className="text-xs text-gray-500 font-medium block mb-1">
                      Email me
                    </span>
                    <a 
                      href="https://mail.google.com/mail/?view=cm&fs=1&to=siammiya2024@gmail.com" 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-lg sm:text-xl font-bold text-slate-950 hover:text-[#f1b438] transition-colors break-all cursor-pointer"
                    >
                      siammiya2024@gmail.com
                    </a>
                  </div>
                </div>
              </div>

              {/* ফোন নম্বর */}
              <div className="border-b border-gray-100 pb-6">
                <div className="flex items-start gap-4">
                  <div className="p-1 text-slate-950 mt-1">
                    <Phone className="w-6 h-6 stroke-[1.8]" />
                  </div>
                  <div>
                    <span className="text-xs text-gray-500 font-medium block mb-1">
                      Call me
                    </span>
                    <a 
                      href="tel:01925909902" 
                      className="text-base sm:text-lg font-bold text-slate-950 hover:text-[#f1b438] transition-colors"
                    >
                      01925909902
                    </a>
                    <span className="font-normal text-gray-400 mx-1.5">|</span>
                    <a 
                      href="tel:01301097256" 
                      className="text-base sm:text-lg font-bold text-slate-950 hover:text-[#f1b438] transition-colors"
                    >
                      01301097256
                    </a>
                  </div>
                </div>
              </div>

              {/* অফিস এড্রেস */}
              <div className="border-b border-gray-100 pb-6">
                <div className="flex items-start gap-4">
                  <div className="p-1 text-slate-950 mt-1">
                    <MapPin className="w-6 h-6 stroke-[1.8]" />
                  </div>
                  <div>
                    <span className="text-xs text-gray-500 font-medium block mb-1">
                      Office address
                    </span>
                    <p className="text-base sm:text-lg font-bold text-slate-950 leading-snug max-w-xs">
                      Sornali Tower, Uttor Bisil, Kusumbag, Mirpur-1, Dhaka-1216, Bangladesh.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ডান দিক - কন্টাক্ট ফর্ম ও সোশাল লিংকস */}
          <div className="lg:col-span-7 space-y-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Row 1: Name & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name*"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-slate-950 transition-colors placeholder:text-gray-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Your email*"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-slate-950 transition-colors placeholder:text-gray-400"
                  />
                </div>
              </div>

              {/* Row 2: Phone & Subject */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Your number"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-slate-950 transition-colors placeholder:text-gray-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-2">
                    Subject*
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Your subject*"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-slate-950 transition-colors placeholder:text-gray-400"
                  />
                </div>
              </div>

              {/* Row 3: Message */}
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-2">
                  Message
                </label>
                <textarea
                  rows={5}
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Type your message"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-slate-950 transition-colors placeholder:text-gray-400 resize-y"
                ></textarea>
              </div>

              {/* Submit Button */}
              <div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-7 py-3.5 cursor-pointer bg-black hover:bg-slate-800 text-white font-medium text-sm rounded-xl transition-all active:scale-95 shadow-sm"
                >
                  Submit
                  <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                </button>
              </div>
            </form>

            {/* Follow Me Section */}
            <div className="pt-8 flex items-center gap-6 border-t border-gray-100">
              <span className="text-base sm:text-lg font-bold text-slate-950">
                Follow me
              </span>
              <div className="flex items-center gap-5 text-slate-950">
                
                <Link 
                  href="https://www.facebook.com/websitebuildstudio" target='_blank'
                  className="hover:text-[#f1b438] transition-colors"
                  aria-label="Facebook"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </Link>

                <Link 
                  href="https://www.linkedin.com/in/siammiyawebdev/" target='_blank'
                  className="hover:text-[#f1b438] transition-colors font-bold text-base"
                  aria-label="LinkedIn"
                >
                  in
                </Link>

                <Link 
                  href="https://github.com/siam-miya" target='_blank'
                  className="hover:text-[#f1b438] transition-colors"
                  aria-label="GitHub"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                </Link>

              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactPage;