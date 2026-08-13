'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "What web development services do you offer?",
      answer: "I specialize in building full-stack web applications using the MERN stack (MongoDB, Express.js, React.js, Node.js) and Next.js. My services include custom e-commerce platforms, portfolio sites, dynamic web apps, API integration, and performance optimization."
    },
    {
      question: "How long does it take to complete a project?",
      answer: "The timeline depends on the project's scope and complexity. A simple landing page or portfolio usually takes 3-5 days, while a full-featured custom MERN/Next.js web app or e-commerce store generally takes 2 to 4 weeks."
    },
    {
      question: "Can you convert Figma or Photoshop (PSD) designs into React/Next.js code?",
      answer: "Yes, absolutely! I can convert your Figma, PSD, or Adobe XD designs into fully pixel-perfect, responsive, and clean React or Next.js code using Tailwind CSS or Bootstrap."
    },
    {
      question: "Will my website be mobile-friendly and SEO-optimized?",
      answer: "Yes, 100%. All websites I build are fully responsive across all device sizes (mobile, tablet, desktop). Additionally, using Next.js allows me to implement server-side rendering (SSR) for superior SEO performance and fast loading speeds."
    },
    {
      question: "Do you provide support and maintenance after project completion?",
      answer: "Yes! I provide post-launch support to ensure your website runs smoothly. I am available for bug fixes, performance updates, and adding new features as your business grows."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-slate-50 py-16 px-6 sm:px-12 lg:px-20">
      <div className="container mx-auto max-w-4xl">
        
        {/* হেডিং */}
        <div className="text-center mb-12">
          <span className="text-[#f1b438] font-bold text-sm tracking-wider uppercase block mb-2">
            Got Questions?
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">
            Frequently Asked Questions
          </h2>
        </div>

        {/* FAQ লিস্ট */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div 
                key={index}
                className="bg-white rounded-2xl border border-gray-200 overflow-hidden transition-all duration-200 shadow-sm"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full text-left px-6 py-5 flex justify-between items-center gap-4 focus:outline-none"
                >
                  <span className="font-bold text-base sm:text-lg text-slate-950">
                    {faq.question}
                  </span>
                  <div className={`p-1 rounded-full bg-slate-100 transition-transform duration-300 ${isOpen ? 'rotate-180 bg-[#f1b438] text-white' : 'text-slate-950'}`}>
                    <ChevronDown className="w-5 h-5 stroke-[2.5]" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-gray-600 text-sm sm:text-base leading-relaxed border-t border-gray-100">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default FAQSection;