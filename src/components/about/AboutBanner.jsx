'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import image from '../../../public/about me p.png';

// টাইপিং এনিমেশন কম্পোনেন্ট
const Typewriter = ({ text, delay = 0, speed = 0.03 }) => {
  const characters = text.split("");

  const containerVariants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: speed,
        delayChildren: delay,
      },
    },
  };

  const childVariants = {
    hidden: { opacity: 0, y: `5px` },
    visible: {
      opacity: 1,
      y: `0px`,
      transition: {
        duration: 0.01,
      },
    },
  };

  return (
    <motion.span
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="inline-block"
    >
      {characters.map((char, index) => (
        <motion.span key={index} variants={childVariants} className="inline">
          {char}
        </motion.span>
      ))}
    </motion.span>
  );
};

const AboutBanner = () => {
  return (
    // ডেস্কটপে lg:h-[80vh] এবং অটোমেটিক ভার্টিক্যাল এলাইনমেন্টের জন্য flex items-center দেওয়া হয়েছে
    <section className="pt-28 sm:pt-32 pb-12 sm:pb-16 lg:py-0 lg:h-[80vh] px-4 sm:px-8 lg:px-20 flex items-center justify-center">
      
      <div className="container mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
        
        {/* ১. ইমেজ সেকশন */}
        <motion.div 
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="order-1 lg:order-2 flex justify-center lg:justify-end pt-4 lg:pt-0"
        >
          <div className="relative w-full max-w-[260px] xs:max-w-[280px] sm:max-w-[340px] lg:max-w-[380px]">
            {/* ইয়োলো শ্যাপ */}
            <div className="absolute top-1/2 -translate-y-1/2 -inset-x-3 h-3/5 bg-[#f1b438] rounded-[35px] sm:rounded-[50px] z-0 transform scale-105" />
            
            <div className="relative z-10 w-full h-[300px] xs:h-[340px] sm:h-[380px] lg:h-[420px] bg-slate-300 rounded-[30px] sm:rounded-[45px] overflow-hidden shadow-xl border-4 border-[#FAF0E6]">
              <Image
                src={image}
                alt="MD Siam Miya - MERN Stack Developer"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </motion.div>

        {/* ২. টেক্সট সেকশন */}
        <motion.div 
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="order-2 lg:order-1 space-y-4"
        >
          <div>
            <span className="text-[#f1b438] font-bold text-xs sm:text-sm tracking-wider uppercase block mb-1">
              About me
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 tracking-tight">
              MD Siam Miya
            </h1>
            <h2 className="text-lg sm:text-xl font-bold text-slate-800 mt-1">
              MERN Stack & Next.js Developer
            </h2>
          </div>

          {/* হাইলাইট টেক্সট */}
          <p className="text-slate-900 font-semibold text-base sm:text-lg leading-relaxed">
            <Typewriter 
              text="A passionate Full-Stack Developer specializing in MERN stack & Next.js. I build scalable, high-performance web applications with seamless user experiences."
              delay={0.6}
              speed={0.02}
            />
          </p>

          {/* বিস্তারিত বিবরণ */}
          <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
            <Typewriter 
              text="I turn complex ideas into modern, full-stack digital products. From designing responsive frontends using React, Next.js, and Tailwind CSS to architecting robust backends with Node.js, Express, and MongoDB — I bring high precision, clean code, and performance-focused architecture to every project."
              delay={2.8}
              speed={0.015}
            />
          </p>

          {/* সিগনেচার অংশ */}
          <div className="pt-2">
            <span className="font-serif italic text-2xl sm:text-3xl text-slate-900 tracking-wide block transform -rotate-3">
              <Typewriter 
                text="Siam Miya"
                delay={5.8}
                speed={0.08}
              />
            </span>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default AboutBanner;