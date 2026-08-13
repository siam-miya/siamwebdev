'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import image_1 from "../../../../public/home1.png";
import image_2 from "../../../../public/home2.png";

const categories = [
  { name: 'All', slug: 'all' },
  { name: 'E-commerce', slug: 'ecommerce' },
  { name: 'Restaurant', slug: 'restaurant' },
  { name: 'Portfolio', slug: 'portfolio' },
  { name: 'Agency', slug: 'agency' },
  { name: 'Blog', slug: 'blog' },
];

const projects = [
  {
    id: '1',
    slug: 'classy-bazar-bd',
    title: 'Classy Bazar BD',
    category: 'ecommerce',
    desc: 'A full-stack MERN and Next.js e-commerce platform with real-time order tracking.',
    image: image_1,
    liveUrl: 'https://classybazar.vercel.app/',
  },
  {
    id: '2',
    slug: 'foodie-delight-restaurant',
    title: 'Foodie Delight Restaurant',
    category: 'restaurant',
    desc: 'Online restaurant management system with table booking and live menu ordering.',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=600&auto=format&fit=crop',
    liveUrl: 'https://tiles-gallery-coral.vercel.app/',
  },
  {
    id: '3',
    slug: 'tech-pulse-blog',
    title: 'Tech Pulse Blog',
    category: 'blog',
    desc: 'Modern tech blogging platform built with Next.js, MDX, and Tailwind CSS.',
    image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=600&auto=format&fit=crop',
    liveUrl: 'https://example.com',
  },
  {
    id: '4',
    slug: 'developer-portfolio',
    title: 'Developer Portfolio',
    category: 'portfolio',
    desc: 'Interactive personal portfolio showcasing modern web architecture and UI designs.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop',
    liveUrl: 'https://example.com',
  },
  {
    id: '5',
    slug: 'creative-agency-studio',
    title: 'Creative Agency Studio',
    category: 'agency',
    desc: 'Sleek landing page and service platform designed for digital growth agencies.',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=600&auto=format&fit=crop',
    liveUrl: 'https://example.com',
  },
  {
    id: '6',
    slug: 'tiles-gallery',
    title: 'Tiles Gallery',
    category: 'ecommerce',
    desc: 'A full-stack MERN and Next.js e-commerce platform.',
    image: image_2,
    liveUrl: 'https://tiles-gallery-coral.vercel.app/',
  }
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  exit: { opacity: 0, scale: 0.9, transition: { duration: 0.2 } }
};

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredProjects =
    activeCategory === 'all'
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="bg-[#FAF0E6] text-slate-900 min-h-screen py-16 px-4 sm:px-6 lg:px-8 mt-20"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold text-[#f1b438] uppercase tracking-wider block mb-1">
            Portfolio
          </span>
          <div className="relative inline-block">
            <span className="absolute -top-3 -left-3 sm:-top-4 sm:-left-4 w-11 h-11 sm:w-10 sm:h-10 bg-[#f1b438] rounded-full z-0"></span>
            <h1 className="relative z-10 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl uppercase">
              Our <span className="text-[#f1b438]">Featured</span> Work
            </h1>
          </div>
          <p className="mt-4 text-base text-gray-600">
            Explore our latest projects built with precision, high performance, and modern technologies.
          </p>
        </div>

        {/* Category Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-14">
          {categories.map((cat) => (
            <button
              key={cat.slug}
              onClick={() => setActiveCategory(cat.slug)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-colors duration-300 border ${
                activeCategory === cat.slug
                  ? 'bg-[#f1b438] text-[#000] border-[#f1b438] shadow-lg shadow-[#f1b438]/20'
                  : 'bg-white/80 text-gray-700 border-gray-300 hover:border-[#f1b438] hover:text-black'
              } cursor-pointer`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                exit="exit"
                viewport={{ once: true, margin: '-50px' }}
                whileHover={{ y: -8 }}
                className="group bg-white/70 backdrop-blur-sm rounded-[10px] overflow-hidden border border-amber-900/10 hover:border-[#f1b438] shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col justify-between"
              >
                {/* Image Link */}
                <Link href={`/projects/${project.slug}`}>
                  <div className="relative h-56 w-full overflow-hidden bg-slate-200 cursor-pointer">
                    <Image
                      src={project.image}
                      alt={project.title}
                      width={600}
                      height={400}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </Link>

                {/* Content Area */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Title + Category Badge (Red Mark Location) */}
                    <div className="flex items-start justify-between gap-2">
                      <Link href={`/projects/${project.slug}`}>
                        <h3 className="text-xl font-bold text-slate-900 group-hover:text-[#d49924] transition-colors cursor-pointer">
                          {project.title}
                        </h3>
                      </Link>

                      {/* Small Category Badge */}
                      <span className="text-[10px] font-bold text-slate-800 bg-amber-100 uppercase tracking-wider px-2.5 py-1 rounded-full whitespace-nowrap border border-amber-300/60 shadow-sm">
                        {project.category}
                      </span>
                    </div>

                    <p className="mt-2 text-sm text-gray-600 line-clamp-2 leading-relaxed">
                      {project.desc}
                    </p>
                  </div>

                  {/* Bottom Action Buttons */}
                  <div className="mt-6 pt-4 border-t border-gray-200/80 flex items-center justify-between gap-2">
                    
                    {/* View Details Button (Left) */}
                    <Link
                      href={`/projects/${project.slug}`}
                      className="text-xs font-bold text-white bg-slate-950 hover:bg-slate-800 px-4 py-2.5 rounded-lg transition-colors shadow-sm"
                    >
                      View Details
                    </Link>

                    {/* View Project Button (Right - Direct Live Link) */}
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-bold text-black bg-[#f1b438] hover:bg-[#e0a227] px-4 py-2.5 rounded-lg shadow-md transition-colors flex items-center gap-1"
                    >
                      View Project →
                    </a>

                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </motion.div>
  );
}