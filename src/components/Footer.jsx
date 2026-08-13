'use client';

import Link from 'next/link';
import { FiArrowUpRight, FiArrowUp, FiGithub, FiLinkedin, FiFacebook } from 'react-icons/fi';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0D0D0D] text-white pt-20 pb-8 overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        
        {/* Top Grid Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-16">
          
          {/* Left Column: Heading & Socials */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div>
              <h2 className="text-4xl sm:text-5xl font-black tracking-tight leading-tight">
                <span className="relative inline-block">
                  <span className="absolute -left-1 -top-1 w-10 h-10 sm:w-12 sm:h-12 bg-amber-500 rounded-full -z-0" />
                  <span className="relative z-10 pl-1">L</span>
                </span>
                ets work <br />
                together
              </h2>
            </div>

            {/* Location & Social Icons */}
            <div className="flex flex-wrap items-center gap-4 text-zinc-400 text-sm font-medium pt-4">
              <span>Based in Bangladesh</span>
              <span className="text-zinc-600">|</span>
              <div className="flex items-center gap-3 text-lg text-zinc-300">
                <Link href="https://github.com/siam-miya" target="_blank" rel="noopener noreferrer" className="hover:text-amber-500 transition-colors">
                  <FiGithub />
                </Link>
                <Link href="https://www.linkedin.com/in/siammiyawebdev/" target="_blank" rel="noopener noreferrer" className="hover:text-amber-500 transition-colors">
                  <FiLinkedin />
                </Link>
                <Link href="https://www.facebook.com/websitebuildstudio" target="_blank" rel="noopener noreferrer" className="hover:text-amber-500 transition-colors">
                  <FiFacebook />
                </Link>
              </div>
            </div>
          </div>

          {/* Middle Card: Email CTA */}
<div className="lg:col-span-3 bg-[#171717] rounded-2xl p-6 border border-zinc-800/80 flex flex-col justify-between group hover:border-zinc-700 transition-all min-h-[180px]">
  <p className="text-zinc-400 text-sm font-medium leading-snug">
    Looking for a dedicated MERN & Next.js Developer?
  </p>
  <div className="flex items-center justify-between gap-2 mt-6">
    <a 
      href="https://mail.google.com/mail/?view=cm&fs=1&to=siammiya2024@gmail.com&su=Project%20Inquiry" 
      target="_blank" 
      rel="noopener noreferrer"
      className="text-amber-500 font-bold text-base sm:text-lg hover:underline truncate"
    >
      siammiya2024@gmail.com
    </a>
    <FiArrowUpRight className="text-amber-500 text-xl flex-shrink-0 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
  </div>
</div>

          {/* Right Card: Secondary CTA / Contact */}
          <div className="lg:col-span-4 bg-[#171717] rounded-2xl p-6 border border-zinc-800/80 flex flex-col justify-between group hover:border-zinc-700 transition-all min-h-[180px]">
            <p className="text-zinc-400 text-sm font-medium leading-snug">
              Want a more in-depth look at my background and projects?
            </p>
            <div className="flex items-center justify-between gap-2 mt-6">
              <Link 
                href="/contact" 
                className="text-amber-500 font-bold text-base sm:text-lg hover:underline"
              >
                Get in Touch
              </Link>
              <FiArrowUpRight className="text-amber-500 text-xl flex-shrink-0 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </div>
          </div>

        </div>

        {/* Huge Name Branding */}
        <div className="border-t border-zinc-900 pt-8 pb-4">
          <h1 className="text-[12vw] font-black tracking-tighter text-center text-[#FAF4ED] leading-none select-none uppercase font-sans">
            MD SIAM MIYA
          </h1>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="border-t border-zinc-900/80 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} MD Siam Miya. All Rights Reserved.</p>
          
          <button 
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-zinc-400 hover:text-amber-500 font-semibold transition-colors"
          >
            Back to Top <FiArrowUp className="text-amber-500" />
          </button>
        </div>

      </div>
    </footer>
  );
}