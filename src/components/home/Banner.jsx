'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { FiArrowUpRight, FiArrowDown } from 'react-icons/fi';
import { FaFacebookF, FaGithub, FaLinkedin } from 'react-icons/fa6';
import { BsDribbble } from 'react-icons/bs';
import banner_image from "../../../public/about me p.png";

// ১. সংকলিত প্রজেক্ট কাউন্টারের জন্য সাব-কম্পোনেন্ট
function AnimatedCounter({ value = 15 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    damping: 30,
    stiffness: 100,
  });

  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [isInView, value, motionValue]);

  useEffect(() => {
    springValue.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = Math.floor(latest);
      }
    });
  }, [springValue]);

  return <span ref={ref}>0</span>;
}

// ২. প্রতিটি ওয়ার্ড একের পর এক অ্যানিমেট করার জন্য হেল্পার কম্পোনেন্ট
function AnimatedWords({ text, className }) {
  const words = text.split(" ");

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.04 * i },
    }),
  };

  const childVariants = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 20,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
  };

  return (
    <motion.span
      className={`inline-block ${className}`}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {words.map((word, index) => (
        <motion.span
          variants={childVariants}
          className="inline-block mr-[0.25em]"
          key={index}
        >
          {word}
        </motion.span>
      ))}
    </motion.span>
  );
}

export default function Banner() {
  return (
    <section className="relative w-full bg-[#FDF4EA] overflow-hidden min-h-screen flex items-center pt-24 md:pt-0">
      
      {/* Yellow Diagonal Accent Background */}
      {/* 
        Fix: Mobile-এ clipPath-এর শুরুটা (65% 0%) ডানে চেপে দেওয়া হয়েছে যাতে লোগোর নিচে হলুদ না আসে।
        md (Desktop) এর ক্ষেত্রে আগের মতই বিস্তৃত থাকবে (30% 0%)।
      */}
      <div 
        className="absolute top-0 right-0 w-full md:w-[55%] h-full bg-[#F5B742] z-0 pointer-events-none transition-all duration-300
                   [clip-path:polygon(65%_0%,100%_0%,100%_100%,15%_100%)] 
                   md:[clip-path:polygon(30%_0%,100%_0%,100%_100%,0%_100%)]"
      />

      <div className="container mx-auto px-4 md:px-8 relative z-10 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-12">
          
          {/* Left Text Content */}
          <motion.div 
            className="lg:col-span-6 space-y-6"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            {/* Tagline */}
            <div className="flex items-center gap-3">
              <span className="w-12 h-[2px] bg-zinc-800"></span>
              <p className="text-lg font-semibold text-zinc-800 flex items-center gap-2">
                <AnimatedWords text="Hello, I’m" /> <span>✌️</span>
              </p>
            </div>

            {/* Main Headline (Word by Word) */}
            <div className="relative">
              <div className="absolute -left-3 top-1 w-16 h-16 md:w-20 md:h-20 bg-[#F5B742] rounded-full -z-10 opacity-90" />
              <h1 className="text-6xl md:text-8xl font-black tracking-tight leading-none text-zinc-950">
                <AnimatedWords text="Siam" /> <br />
                <AnimatedWords text="Miya" />
              </h1>
            </div>

            {/* Subtitle (Word by Word) */}
            <p className="text-lg md:text-xl font-medium text-zinc-800">
              <AnimatedWords text="MERN Stack & Next.js Developer | Based in Bangladesh" />
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/contact"
                className="bg-zinc-950 text-white px-7 py-4 rounded-xl font-semibold text-sm flex items-center gap-2 hover:bg-zinc-800 transition shadow-lg"
              >
                Let’s Talk <FiArrowUpRight size={18} />
              </Link>
              <Link
                href="/projects"
                className="border border-zinc-400 text-zinc-900 px-7 py-4 rounded-xl font-semibold text-sm flex items-center gap-2 hover:bg-zinc-900 hover:text-white transition"
              >
                My Work <FiArrowUpRight size={18} />
              </Link>
            </div>

            {/* Footer Stats & Social Links */}
            <div className="pt-8 flex flex-wrap items-center gap-6 border-t border-zinc-300/60">
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-black text-zinc-950">
                  <AnimatedCounter value={15} />+
                </span>
                <span className="text-sm text-zinc-600 font-medium">Completed Projects</span>
              </div>
              <div className="h-8 w-[1px] bg-zinc-400 hidden sm:block"></div>
              
              {/* Social Icons */}
              <div className="flex items-center gap-4 text-zinc-800">
                  <Link href="https://www.facebook.com/websitebuildstudio" target="_blank" className="hover:text-amber-600 transition">
                  <FaFacebookF size={20} />
                </Link>
                <Link href="https://github.com/siam-miya" target="_blank" rel="noreferrer" className="hover:text-amber-600 transition">
                  <FaGithub size={20} />
                </Link>
                <Link href="https://www.linkedin.com/in/siammiyawebdev/" target="_blank" rel="noreferrer" className="hover:text-amber-600 transition">
                  <FaLinkedin size={20} />
                </Link>
              
              </div>
            </div>
          </motion.div>

          {/* Right Arch Image Frame */}
          <motion.div 
            className="lg:col-span-6 relative flex justify-center lg:justify-end"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Custom Curved Arch Container matching Figma */}
            <div className="relative w-full max-w-[480px] h-[500px] md:h-[580px] bg-zinc-950 rounded-tl-[180px] md:rounded-tl-[240px] rounded-bl-[180px] md:rounded-bl-[240px] rounded-tr-3xl rounded-br-3xl overflow-hidden shadow-2xl">
              <Image
                src={banner_image}
                alt="Siam Web Dev"
                fill
                className="object-cover  transition duration-500"
                priority
              />
            </div>

            {/* Floating Circular Badge */}
            <motion.div 
              className="absolute -bottom-4 right-4 md:bottom-4 md:right-8 w-28 h-28 bg-[#F5B742] rounded-full border-4 border-[#FDF4EA] flex items-center justify-center shadow-2xl z-20"
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
            >
              <Link className='cursor-pointer' href={"/contact"}>
                <div className="relative w-full h-full flex items-center justify-center ">
                  <svg className="w-full h-full p-2" viewBox="0 0 100 100">
                    <path
                      id="circlePath"
                      d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                      fill="none"
                    />
                    <text className="text-[10px] font-bold uppercase tracking-widest fill-zinc-950">
                      <textPath href="#circlePath">
                        • CONTACT ME • CONTACT ME 
                      </textPath>
                    </text>
                  </svg>
                  <div className="absolute bg-zinc-950 text-white p-2.5 rounded-full">
                    <FiArrowDown size={16} />
                  </div>
                </div>
              </Link>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}