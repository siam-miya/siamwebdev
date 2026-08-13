'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import image from "../../../public/webdev.jpg"
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaHtml5, 
  FaCss3Alt, 
  FaReact, 
  FaNodeJs, 
  FaBootstrap, 
  FaEye,
  FaTimes 
} from 'react-icons/fa';
import { 
  SiTailwindcss, 
  SiJavascript, 
  SiNextdotjs, 
  SiExpress, 
  SiMongodb 
} from 'react-icons/si';

import certificate_1 from "../../../public/c.jpg";
import certificate_2 from "../../../public/nsda.png";

const tabs = [
  { id: 'about', label: 'About me' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'awards', label: 'Awards' },
];

const ResumeDetails = () => {
  const [activeTab, setActiveTab] = useState('about');
  // Modal State
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  // Personal Info Data
  const aboutInfo = [
    { label: 'Name', value: 'MD Siam Miya' },
    { label: 'Nationality', value: 'Bangladeshi' },
    { label: 'Phone', value: '01925909902' },
    { label: 'Email', value: 'siammiya2024@gmail.com' },
    { label: 'Experience', value: '02+ years' },
    { label: 'Freelance', value: 'Available' },
    { label: 'Language', value: 'Bengali, English' },
  ];

  // Professional Experience
  const experiences = [
    {
      period: '2024 – Present',
      role: 'Full-Stack MERN & Next.js Developer',
      company: 'Website Creator',
      desc: 'Building scalable e-commerce platforms, REST APIs, and modern responsive web apps.',
    },
    {
      period: '2023 – 2024',
      role: 'Frontend Developer',
      company: 'Freelance & Client Projects',
      desc: 'Converted pixel-perfect UI/UX layouts from Figma/PSD using React & Tailwind CSS.',
    },
  ];

  // Education
  const educationList = [
    {
      degree: 'Bachelor of Business Administration (BBA)',
      institution: 'University of Scholars',
      status: 'Final Year Running',
    },
    {
      degree: 'National Skill Certification (Level-4)',
      institution: 'NSDA - Govt. of Bangladesh',
      status: 'Certified Web Developer',
    },
  ];

  // Technical Skills Data
  const skillList = [
    { name: 'HTML5', level: 95, icon: <FaHtml5 className="text-[#E34F26] text-xl" /> },
    { name: 'CSS3', level: 90, icon: <FaCss3Alt className="text-[#1572B6] text-xl" /> },
    { name: 'Tailwind CSS', level: 92, icon: <SiTailwindcss className="text-[#06B6D4] text-xl" /> },
    { name: 'Bootstrap', level: 85, icon: <FaBootstrap className="text-[#7952B3] text-xl" /> },
    { name: 'JavaScript (ES6+)', level: 88, icon: <SiJavascript className="text-[#F7DF1E] bg-black rounded-sm p-0.5 text-xl" /> },
    { name: 'React.js', level: 90, icon: <FaReact className="text-[#61DAFB] text-xl" /> },
    { name: 'Next.js', level: 85, icon: <SiNextdotjs className="text-black text-xl" /> },
    { name: 'Node.js', level: 80, icon: <FaNodeJs className="text-[#339933] text-xl" /> },
    { name: 'Express.js', level: 82, icon: <SiExpress className="text-slate-800 text-xl" /> },
    { name: 'MongoDB', level: 80, icon: <SiMongodb className="text-[#47A248] text-xl" /> },
  ];

  // Certificates Data (Updated with imported local images)
  const certificates = [
    {
      title: 'Professional Frontend Web Development',
      issuer: 'CREATIVE IT INSTITUTE',
      year: '2024',
      badge: 'Certified Developer',
      image: certificate_1,
      tags: ['HTML', 'css', 'Boostrap', 'Tailwind CSS', 'JavaScript', 'React.js', 'Next.js', 'UI/UX', 'Firebase'],
    },
    {
      title: 'National Skill Certification in Web Development',
      issuer: 'NSDA - GOVT. OF BANGLADESH',
      year: '2025',
      badge: 'Govt. Accredited Level-4',
      image: certificate_2,
      tags: ['Web Standards', 'Bootstrap', 'Frontend Logic', 'Accessibility'],
    },
  ];

  return (
    <section className="bg-[#FAF0E6] min-h-screen py-20 px-4 sm:px-8 lg:px-16 flex flex-col justify-center items-center">
      <div className="max-w-6xl mx-auto w-full">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-[#f1b438] font-bold text-sm tracking-wider uppercase block mb-2">
            Resume
          </span>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-950 tracking-tight">
            All over my details find her
            <span className="relative inline-block">
              e
              <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 sm:w-11 sm:h-11 bg-[#f1b438] rounded-full -z-10" />
            </span>
            ...
          </h1>
        </div>

        {/* Dynamic Tab Navigation Buttons */}
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-16">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 rounded-xl text-sm font-bold flex items-center gap-2 transition-all duration-300 border cursor-pointer ${
                  isActive
                    ? 'bg-slate-950 text-white border-slate-950 shadow-lg'
                    : 'bg-white/80 text-slate-800 border-transparent hover:bg-white hover:border-slate-300'
                }`}
              >
                {tab.label}
                <svg
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    isActive ? 'translate-x-0.5 -translate-y-0.5 text-[#f1b438]' : 'text-slate-500'
                  }`}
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
              </button>
            );
          })}
        </div>

        {/* Tab Content Container */}
        <AnimatePresence mode="wait">
          
          {/* TAB 1: ABOUT ME */}
          {activeTab === 'about' && (
            <motion.div
              key="about"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
            >
              <div className="lg:col-span-5 flex justify-center">
                <div className="relative w-full max-w-sm sm:max-w-md h-[380px] sm:h-[460px]">
                  <div 
                    className="w-full h-full bg-slate-300 relative shadow-md overflow-hidden"
                    style={{ borderRadius: '42% 58% 70% 30% / 45% 45% 55% 55%' }}
                  >
                    <Image
                      src={image}
                      alt="MD Siam Miya"
                      fill
                      className="object-cover"
                      priority
                    />
                  </div>
                  <div className="absolute bottom-8 left-10 z-10">
                    <span className="font-serif italic text-3xl sm:text-4xl text-[#f1b438] font-bold tracking-wide block transform -rotate-6 drop-shadow-lg">
                      Siam Miya
                    </span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-6">
                <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                  <strong className="text-slate-950 font-bold">MD Siam Miya</strong>,{' '}
                  <span className="text-slate-950 font-semibold">MERN Stack & Next.js Developer</span>, based in Bangladesh. Building performant, scalable, and modern full-stack web applications tailored to your business needs.
                </p>

                <div className="pt-4 space-y-3 max-w-lg">
                  {aboutInfo.map((info, idx) => (
                    <div key={idx} className="flex items-center text-sm sm:text-base">
                      <span className="w-32 sm:w-36 text-slate-500 font-medium flex-shrink-0">
                        {info.label}
                      </span>
                      <span className="font-bold text-slate-950 break-all">
                        {info.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 2: EXPERIENCE */}
          {activeTab === 'experience' && (
            <motion.div
              key="experience"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="max-w-3xl mx-auto space-y-4"
            >
              {experiences.map((exp, idx) => (
                <div key={idx} className="bg-white/80 p-6 sm:p-8 rounded-2xl border border-slate-200/80 shadow-sm">
                  <span className="text-xs font-bold text-[#f1b438] uppercase tracking-wider">{exp.period}</span>
                  <h3 className="text-xl font-bold text-slate-950 mt-1">{exp.role}</h3>
                  <p className="text-slate-500 text-sm font-semibold">{exp.company}</p>
                  <p className="text-slate-600 text-sm mt-2 leading-relaxed">{exp.desc}</p>
                </div>
              ))}
            </motion.div>
          )}

          {/* TAB 3: EDUCATION */}
          {activeTab === 'education' && (
            <motion.div
              key="education"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="max-w-3xl mx-auto space-y-4"
            >
              {educationList.map((edu, idx) => (
                <div key={idx} className="bg-white/80 p-6 sm:p-8 rounded-2xl border border-slate-200/80 shadow-sm">
                  <span className="text-xs font-bold text-[#f1b438] uppercase tracking-wider">{edu.status}</span>
                  <h3 className="text-xl font-bold text-slate-950 mt-1">{edu.degree}</h3>
                  <p className="text-slate-600 text-sm mt-1">{edu.institution}</p>
                </div>
              ))}
            </motion.div>
          )}

          {/* TAB 4: SKILLS */}
          {activeTab === 'skills' && (
            <motion.div
              key="skills"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl mx-auto"
            >
              {skillList.map((skill, idx) => (
                <div
                  key={idx}
                  className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow duration-300"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="p-1">{skill.icon}</div>
                      <span className="font-extrabold text-slate-900 text-base">
                        {skill.name}
                      </span>
                    </div>
                    <span className="font-black text-[#F59E0B] text-base">
                      {skill.level}%
                    </span>
                  </div>

                  <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                    <motion.div
                      className="bg-[#F59E0B] h-full rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, delay: idx * 0.08, ease: 'easeOut' }}
                    />
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {/* TAB 5: AWARDS / CERTIFICATES */}
          {activeTab === 'awards' && (
            <motion.div
              key="awards"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto"
            >
              {certificates.map((cert, idx) => (
                <div
                  key={idx}
                  className="bg-white/90 rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    {/* Image Preview Container */}
                    <div 
                      onClick={() => setSelectedCertificate(cert)}
                      className="relative w-full h-56 rounded-2xl overflow-hidden mb-6 bg-slate-100 border border-slate-200/60 group cursor-pointer"
                    >
                      <div className="absolute top-3 left-3 z-10 bg-[#292524] text-[#F59E0B] text-xs font-bold px-3 py-1.5 rounded-lg shadow-md">
                        {cert.badge}
                      </div>

                      <Image
                        src={cert.image}
                        alt={cert.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    {/* Meta Header */}
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs font-black text-[#F59E0B] tracking-wider uppercase">
                        {cert.issuer}
                      </span>
                      <span className="text-xs font-medium text-slate-400">
                        {cert.year}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-black text-slate-950 mb-4 leading-snug">
                      {cert.title}
                    </h3>

                    {/* Skill Tags */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {cert.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="bg-slate-100/90 text-slate-700 text-xs font-semibold px-3 py-1.5 rounded-full flex items-center gap-1 border border-slate-200/50"
                        >
                          <span className="text-[#F59E0B]">✓</span> {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* View Certificate Button (Opens Modal) */}
                  <button
                    onClick={() => setSelectedCertificate(cert)}
                    className="w-full bg-[#09090B] hover:bg-slate-800 text-white text-sm font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-colors duration-200 cursor-pointer"
                  >
                    <FaEye className="text-base" />
                    View Certificate
                  </button>
                </div>
              ))}
            </motion.div>
          )}

        </AnimatePresence>

        {/* Certificate Modal */}
        <AnimatePresence>
          {selectedCertificate && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCertificate(null)}
              className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white rounded-3xl p-4 sm:p-6 max-w-3xl w-full max-h-[90vh] overflow-y-auto relative shadow-2xl flex flex-col"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedCertificate(null)}
                  className="absolute top-4 right-4 z-10 bg-slate-100 hover:bg-slate-200 text-slate-800 p-2 rounded-full transition-colors cursor-pointer"
                >
                  <FaTimes className="text-lg" />
                </button>

                <h3 className="text-lg sm:text-2xl font-black text-slate-950 mb-4 pr-10">
                  {selectedCertificate.title}
                </h3>

                {/* Certificate Image Preview */}
                <div className="relative w-full h-[300px] sm:h-[450px] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 mb-4">
                  <Image
                    src={selectedCertificate.image}
                    alt={selectedCertificate.title}
                    fill
                    className="object-contain"
                  />
                </div>

                <div className="flex justify-between items-center text-xs sm:text-sm text-slate-500 font-semibold pt-2">
                  <span>Issued by: {selectedCertificate.issuer}</span>
                  <span>Year: {selectedCertificate.year}</span>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};

export default ResumeDetails;