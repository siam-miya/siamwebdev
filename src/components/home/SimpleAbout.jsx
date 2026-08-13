'use client';

import Image from 'next/image';
import { FiArrowUpRight } from 'react-icons/fi';
import about_image from "../../../public/aboutimage.jpg";

export default function SimpleAbout() {
  return (
    <section className="py-24 bg-[#FDF4EA] text-zinc-900 overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Image with Organic Shape & Badge */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-start">
            <div className="relative w-[320px] h-[360px] sm:w-[400px] sm:h-[450px]">

              <div className="w-full h-full bg-zinc-300 overflow-hidden rounded-[40%_60%_70%_30%/50%_60%_40%_50%] shadow-inner relative">
                <Image
                  src={about_image}
                  alt="MD Siam Miya"
                  fill
                  className="object-cover"
                  priority
                />
              </div>

              {/* Experience Badge */}
              <div className="absolute -bottom-6 -right-2 sm:bottom-0 sm:right-0 bg-transparent flex items-baseline gap-2 z-10">
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-amber-500 rounded-full flex items-center justify-center font-black text-2xl sm:text-3xl text-zinc-950 flex-shrink-0 shadow-md">
                  2+
                </div>
                <div className="text-3xl sm:text-4xl font-black text-[#F5B742] bg-clip-text [-webkit-text-stroke:1.5px_#27272a] leading-none select-none">
                  Years of <br /> experience
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Bio Content & Stats */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Tagline */}
            <span className="text-amber-600 font-bold text-sm tracking-wide block">
              Hello I am
            </span>

            {/* Main Title with Yellow Circle Behind 'S' */}
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-zinc-950 tracking-tight leading-[1.15]">
              MD{' '}
              <span className="relative inline-block">
                <span className="absolute -left-1.5 -top-1 w-9 h-9 sm:w-11 sm:h-11 bg-amber-500 rounded-full -z-10 opacity-90" />
                <span className="relative z-10 pl-1">S</span>
              </span>
              iam Miya, <br />
              MERN Stack & Next.js <br />
              Developer
            </h2>

            {/* Description Paragraph */}
            <p className="text-zinc-600 text-sm sm:text-base leading-relaxed max-w-2xl font-normal">
              Passionate full-stack developer specializing in building fast, responsive, and scalable web applications using MongoDB, Express.js, React, Node.js, and Next.js. Focused on clean code, seamless user experiences, and modern UI design principles.
            </p>

            {/* Stats Counter Row */}
            <div className="grid grid-cols-3 gap-4 pt-4 max-w-lg">
              <div>
                <h3 className="text-3xl sm:text-4xl font-black text-zinc-950">15+</h3>
                <p className="text-xs text-zinc-500 font-medium mt-1">Projects Completed</p>
              </div>
              <div>
                <h3 className="text-3xl sm:text-4xl font-black text-zinc-950">13+</h3>
                <p className="text-xs text-zinc-500 font-medium mt-1">Happy Clients</p>
              </div>
              <div>
                <h3 className="text-3xl sm:text-4xl font-black text-zinc-950">100%</h3>
                <p className="text-xs text-zinc-500 font-medium mt-1">Job Satisfaction</p>
              </div>
            </div>

            {/* Resume Action Button (Fixed standard <a> tag with public relative path) */}
            <div className="pt-4">
              <a
                href="/MD_Siam_Miya_Resume.pdf"
                download="MD_Siam_Miya_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-zinc-950 text-white font-bold text-sm px-7 py-4 rounded-xl hover:bg-amber-600 transition-all duration-300 shadow-md group"
              >
                Download my resume
                <FiArrowUpRight className="text-lg group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}