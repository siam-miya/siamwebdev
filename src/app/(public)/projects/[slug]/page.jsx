'use client';

import React, { use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ExternalLink, ArrowLeft } from 'lucide-react';
import image_1 from "../../../../../public/home1.png";
import image_2 from "../../../../../public/home1.png";

const projectsData = [
  {
    id: '1',
    slug: 'classy-bazar-bd',
    title: 'Classy Bazar BD',
    category: 'E-commerce',
    date: '12 Jan 2026',
    client: 'Classy Bazar Team',
    tools: 'Next.js, React, Tailwind CSS, Node.js, MongoDB',
    desc: 'A full-stack MERN and Next.js e-commerce platform with real-time order tracking.',
    overview: 'Classy Bazar BD is a high-performance, full-stack e-commerce solution engineered for an effortless online shopping experience. Designed with speed and security in mind, it features real-time inventory management, modern UI animations, and seamless order lifecycle tracking.',
    features: [
      'Full-stack MERN architecture with Next.js App Router',
      'Real-time order status and shipment tracking',
      'Dynamic product search with smart filtering',
      'Responsive design optimized for mobile-first shopping'
    ],
    typography: 'Designed with clean modern aesthetics, utilizing warm accent tones and high-contrast typography to elevate product visibility.',
    image: image_1,
    gallery: [
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=600&auto=format&fit=crop'
    ],
    liveUrl: 'https://classybazar.vercel.app/',
  },
  {
    id: '2',
    slug: 'foodie-delight-restaurant',
    title: 'Foodie Delight Restaurant',
    category: 'Restaurant',
    date: '20 Feb 2026',
    client: 'Foodie Group',
    tools: 'React, Tailwind CSS, Firebase',
    desc: 'Online restaurant management system with table booking and live menu ordering.',
    overview: 'Foodie Delight brings table reservations and direct menu ordering right to customers. Built for speed, this application ensures zero delay during peak dining hours.',
    features: [
      'Interactive live menu with dietary filters',
      'Instant online table reservation system',
      'Integrated payment gateways for fast checkout'
    ],
    typography: 'Features mouth-watering visual layouts with bold heading font hierarchies for clear readability.',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=600&auto=format&fit=crop'
    ],
    liveUrl: 'https://tiles-gallery-coral.vercel.app/',
  },
  {
    id: '3',
    slug: 'tech-pulse-blog',
    title: 'Tech Pulse Blog',
    category: 'Blog',
    date: '05 Mar 2026',
    client: 'Self Project',
    tools: 'Next.js, MDX, Tailwind CSS',
    desc: 'Modern tech blogging platform built with Next.js, MDX, and Tailwind CSS.',
    overview: 'A lightweight, ultra-fast tech blog built to deliver rich developer articles with code syntax highlighting and dark mode support.',
    features: [
      'MDX integration for embedded React components inside posts',
      'Automated table of contents generation',
      'SEO friendly structure with automated sitemap'
    ],
    typography: 'Focuses on maximum reading comfort with tailored line-heights and crisp monospace font snippets.',
    image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=800&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop'
    ],
    liveUrl: 'https://example.com',
  },
  {
    id: '4',
    slug: 'developer-portfolio',
    title: 'Developer Portfolio',
    category: 'Portfolio',
    date: '10 Apr 2026',
    client: 'Personal',
    tools: 'Next.js, Framer Motion, Tailwind CSS',
    desc: 'Interactive personal portfolio showcasing modern web architecture and UI designs.',
    overview: 'A sleek personal portfolio site demonstrating animations, clean code practices, and modern design principles.',
    features: [
      'Smooth scroll and section transitions',
      'Dynamic project filtering and detailed breakdown pages',
      'Fully interactive contact section'
    ],
    typography: 'Sleek and minimalist sans-serif typography paired with bright yellow geometric accents.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=600&auto=format&fit=crop'
    ],
    liveUrl: 'https://example.com',
  },
  {
    id: '5',
    slug: 'creative-agency-studio',
    title: 'Creative Agency Studio',
    category: 'Agency',
    date: '18 May 2026',
    client: 'Studio X',
    tools: 'Next.js, Tailwind CSS, GSAP',
    desc: 'Sleek landing page and service platform designed for digital growth agencies.',
    overview: 'Designed for a high-end branding agency to display their creative portfolio and service offerings.',
    features: [
      'Custom cursor animations and smooth page scrolls',
      'Interactive client showcase grid',
      'Fast-loading optimized media assets'
    ],
    typography: 'Bold, expressive display headlines combined with clean body typography.',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=800&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=600&auto=format&fit=crop'
    ],
    liveUrl: 'https://example.com',
  },
  {
    id: '6',
    slug: 'tiles-gallery',
    title: 'Tiles Gallery',
    category: 'E-commerce',
    date: '01 Jun 2026',
    client: 'Tiles Gallery',
    tools: 'MERN Stack, Next.js, Tailwind CSS',
    desc: 'A full-stack MERN and Next.js e-commerce platform.',
    overview: 'An elegant showroom and e-commerce portal tailored for premium home interior tiles and bath fittings.',
    features: [
      'High-resolution product gallery with zoom support',
      'Instant quote request system',
      'Categorized collection navigation'
    ],
    typography: 'Elegant and professional serif and sans-serif combination.',
    image: image_2,
    gallery: [
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop'
    ],
    liveUrl: 'https://tiles-gallery-coral.vercel.app/',
  }
];

export default function ProjectDetailsPage({ params }) {
  const resolvedParams = use(params);
  const projectSlug = resolvedParams?.slug;

  const project = projectsData.find((p) => p.slug === projectSlug) || projectsData[0];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-white text-slate-900 overflow-x-hidden pt-24 sm:mt-10 md:mt-20"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 pb-16">
        
        {/* Back Button */}
        <div className="mb-12">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm font-bold text-slate-800 hover:text-[#f1b438] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Projects
          </Link>
        </div>

        {/* 1. Header & Meta Info Section */}
        <div className="mb-16">
          <div className="flex items-center gap-3 text-xs font-semibold text-[#f1b438] uppercase tracking-widest mb-3">
            <span>• {project.category}</span>
            <span>• {project.date}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-12">
            <div className="lg:col-span-7">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-950 tracking-tight leading-tight max-w-2xl">
                {project.title}
              </h1>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-x-6 gap-y-5 text-xs sm:text-sm pt-2">
              <div>
                <span className="text-gray-400 block mb-1">Client</span>
                <span className="font-bold text-slate-900">{project.client}</span>
              </div>
              <div>
                <span className="text-gray-400 block mb-1">Category</span>
                <span className="font-bold text-slate-900 capitalize">{project.category}</span>
              </div>
              <div className="col-span-2">
                <span className="text-gray-400 block mb-1">Tools / Tech Stack</span>
                <span className="font-bold text-slate-900 leading-snug">{project.tools}</span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden h-[300px] sm:h-[450px] lg:h-[500px] bg-slate-100 relative shadow-md">
            <Image
              src={project.image}
              alt={project.title}
              fill
              priority
              className="object-cover"
            />
          </div>
        </div>

        {/* 2. Content Body */}
        <div className="max-w-4xl space-y-16">
          <div className="space-y-5">
            <h2 className="text-3xl font-black text-slate-950">Overview</h2>
            <p className="text-gray-700 leading-relaxed text-base sm:text-lg">
              {project.overview}
            </p>

            {project.features && (
              <ul className="mt-5 space-y-3 list-disc list-inside text-base sm:text-lg text-gray-800 font-medium max-w-2xl">
                {project.features.map((feature, idx) => (
                  <li key={idx} className="leading-snug">{feature}</li>
                ))}
              </ul>
            )}
          </div>

          <div className="space-y-6">
            <h2 className="text-3xl font-black text-slate-950">Typography & Visual Design</h2>
            <p className="text-gray-700 leading-relaxed text-base sm:text-lg max-w-3xl">
              {project.typography}
            </p>

            {project.gallery && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                {project.gallery.map((imgUrl, idx) => (
                  <div key={idx} className="rounded-2xl overflow-hidden h-60 sm:h-72 relative border border-gray-100 shadow-sm bg-slate-100">
                    <Image
                      src={imgUrl}
                      alt={`Gallery ${idx + 1}`}
                      fill
                      className="object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-5">
            <h2 className="text-3xl font-black text-slate-950">Conclusion</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-gray-700 text-sm sm:text-base leading-relaxed">
              <p>
                The basic idea was to find a balance between the thin, wispy sans-serif used to indicate a ‘futuristic’ tone, and a bold, masculine font synonymous with ‘construction’.
              </p>
              <p>
                We came up with something in the middle, leaning towards lighter-weighted fonts, but still with a hint of that blocky ‘construction’ vibe.
              </p>
            </div>
          </div>

          <div className="pt-12 flex items-center justify-start border-t border-gray-100">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-8 py-4 bg-[#f1b438] hover:bg-[#e0a227] text-black font-extrabold text-sm rounded-xl transition-all shadow-md active:scale-95"
            >
              Visit Live Site
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>

      </div>
    </motion.div>
  );
}