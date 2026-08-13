'use client';

import React from 'react';
import { motion } from 'framer-motion';

const MissionVision = () => {
  return (
    <section className="bg-white py-20 px-6 sm:px-12 lg:px-20 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        
        {/* বামপাশ: হেডিং, ডেসক্রিপশন এবং স্ট্যাটস সেকশন */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="space-y-8"
        >
          {/* হেডিং */}
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-950 tracking-tight leading-[1.1]">
            My vision is to <br className="hidden sm:block" />
            create happy <br className="hidden sm:block" />
            my clients
          </h2>

          {/* প্যারাগ্রাফ / ডেসক্রিপশন */}
          <p className="text-slate-500 text-base sm:text-lg leading-relaxed max-w-xl">
            Building performant, scalable, and modern full-stack web applications tailored to your business needs. Delivering clean code, high precision, and seamless user experiences from frontend to backend.
          </p>

          {/* কাউন্টার স্ট্যাটস সেকশন */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="grid grid-cols-3 gap-4 sm:gap-8 pt-4 border-t border-slate-200/60"
          >
            {/* অ্যাওয়ার্ড */}
            <div>
              <h3 className="text-2xl sm:text-3xl font-black text-slate-950">
                02
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1">
                Award winner
              </p>
            </div>

            {/* ক্লায়েন্ট */}
            <div>
              <h3 className="text-2xl sm:text-3xl font-black text-slate-950">
                20+
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1">
                Worldwide client
              </p>
            </div>

            {/* জব কমপ্লিট */}
            <div>
              <h3 className="text-2xl sm:text-3xl font-black text-slate-950">
                08
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1">
                Job done successfully
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* ডানপাশ: ইয়ার্স অব এক্সপেরিয়েন্স ও কন্টাক্ট বক্স */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
          className="flex flex-col justify-between space-y-12 lg:pl-10"
        >
          {/* ইয়ার্স অব এক্সপেরিয়েন্স অ্যানিমেটেড সেকশন */}
          <div className="relative pt-6">
            {/* ব্যাকগ্রাউন্ড ইয়েলো সার্কেল */}
            <div className="absolute top-0 left-0 w-24 h-24 sm:w-28 sm:h-28 bg-[#f1b438] rounded-full z-0" />

            {/* টেক্সট কন্টেন্ট */}
            <div className="relative z-10 pl-6 pt-2">
              <span className="text-5xl sm:text-6xl font-black text-slate-950 block">
                02+
              </span>
              <h3 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-950 tracking-tight mt-1 font-outline-2">
                Years of <br />
                experience
              </h3>
            </div>
          </div>

          {/* SAY HELLO / ইমেইল ব্ল্যাক কার্ড */}
          <motion.a
            href="mailto:siammiya2024@gmail.com"
            whileHover={{ scale: 1.02, y: -4 }}
            whileTap={{ scale: 0.98 }}
            className="group bg-slate-950 text-white p-6 sm:p-8 rounded-2xl flex items-center justify-between shadow-xl cursor-pointer transition-shadow duration-300 hover:shadow-2xl"
          >
            <div>
              <span className="text-xs font-bold text-[#f1b438] tracking-widest uppercase block mb-1">
                SAY HELLO!
              </span>
              <span className="text-lg sm:text-2xl font-bold text-white tracking-tight break-all">
                siammiya2024@gmail.com
              </span>
            </div>

            {/* অ্যারো আইকন */}
            <div className="bg-transparent p-2 rounded-full group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300">
              <svg
                className="w-6 h-6 sm:w-8 sm:h-8 text-[#f1b438]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M7 17L17 7M17 7H8M17 7V16"
                />
              </svg>
            </div>
          </motion.a>
        </motion.div>

      </div>
    </section>
  );
};

export default MissionVision;