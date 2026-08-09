'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import { FaServer, FaCode, FaMobileAlt, FaDatabase } from 'react-icons/fa';
import { SiNextdotjs, SiTailwindcss } from 'react-icons/si';
import gmaiphoto from "../../../public/gmailphoto.png";

export default function Specialties() {
  const specialties = [
    {
      title: 'React / Next.js Development',
      icon: <SiNextdotjs className="text-xl text-amber-600" />,
      href: '/services',
    },
    {
      title: 'Backend & REST APIs',
      icon: <FaServer className="text-xl text-amber-600" />,
      href: '/services',
    },
    {
      title: 'Full-Stack Web Development',
      icon: <FaCode className="text-xl text-amber-600" />,
      href: '/services',
    },
    {
      title: 'Database & Architecture',
      icon: <FaDatabase className="text-xl text-amber-600" />,
      href: '/services',
    },
    {
      title: 'Tailwind CSS & UI Design',
      icon: <SiTailwindcss className="text-xl text-amber-600" />,
      href: '/services',
    },
    {
      title: 'Responsive Web Design',
      icon: <FaMobileAlt className="text-xl text-amber-600" />,
      href: '/services',
    },
  ];

  return (
    <section className="py-20 bg-[#FDF4EA] text-zinc-900">
      <div className="container mx-auto px-4 md:px-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-amber-500 font-bold text-sm tracking-wide block mb-1">
              Services
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-zinc-950 tracking-tight flex items-center gap-3">
              <span className="relative inline-flex items-center justify-center">
                <span className="absolute -left-2 -top-1 w-10 h-10 md:w-12 md:h-12 bg-[#F5B742] rounded-full -z-0" />
                <span className="relative z-10">My</span>
              </span>
              <span>specialties</span>
            </h2>
          </div>
          <p className="text-zinc-600 max-w-md text-sm leading-relaxed">
            Building performant, scalable, and modern full-stack web applications tailored to your business needs.
          </p>
        </div>

        {/* Main Grid Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Left Cards Grid (3 Columns x 2 Rows) */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
            {specialties.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <Link
                  href={item.href}
                  className="group relative flex flex-col justify-between p-6 bg-[#FAF4ED] hover:bg-white rounded-2xl border border-zinc-200/60 shadow-sm hover:shadow-md transition-all duration-300 min-h-[160px]"
                >
                  {/* Icon Container */}
                  <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center">
                    {item.icon}
                  </div>

                  {/* Title & Arrow */}
                  <div className="flex items-end justify-between gap-2 mt-6">
                    <h3 className="font-extrabold text-zinc-950 text-base leading-snug group-hover:text-amber-600 transition-colors">
                      {item.title}
                    </h3>
                    <FiArrowUpRight className="text-zinc-400 group-hover:text-zinc-950 text-lg transition-colors flex-shrink-0" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Right Dark Call to Action Card with Visible Gmail Image */}
          <motion.div 
            className="lg:col-span-4 bg-zinc-950 rounded-2xl p-8 text-white flex flex-col justify-between relative overflow-hidden min-h-[320px] group"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {/* Top Right Arrow */}
            <div className="flex justify-end relative z-10">
              <Link href="/contact" className="hover:opacity-80 transition">
                <FiArrowUpRight className="text-amber-500 text-4xl" />
              </Link>
            </div>

            {/* Middle Gmail Image (Clearly Visible) */}
            <div className="my-auto py-4 flex items-center justify-center relative z-10">
              <Image 
                src={gmaiphoto} 
                alt="Gmail Icon" 
                className="w-24 h-24 sm:w-28 sm:h-28 object-contain group-hover:scale-110 transition-transform duration-300" 
              />
            </div>

            {/* Bottom Content */}
            <div className="space-y-2 relative z-10">
              <span className="text-amber-500 text-xs font-bold uppercase tracking-widest">
                SAY HELLO!
              </span>
              <a 
                href="mailto:siammiya@gmail.com" 
                className="block text-2xl md:text-3xl font-black text-white hover:text-amber-500 transition break-all"
              >
                siammiya@gmail.com
              </a>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}