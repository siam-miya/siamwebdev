'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowUpRight, FiBriefcase, FiBookOpen, FiUser, FiAward, FiCode, FiX, FiCheckCircle, FiEye } from 'react-icons/fi';
import { FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaJs, FaBootstrap } from 'react-icons/fa';
import { SiTailwindcss, SiNextdotjs, SiMongodb, SiExpress } from 'react-icons/si';
import Image from 'next/image';
import certificate_1 from "../../../public/c.jpg";
import certificate_2 from "../../../public/nsda.png";

export default function ResumeSection() {
  const [activeTab, setActiveTab] = useState('about');
  const [selectedCert, setSelectedCert] = useState(null);

  const tabs = [
    { id: 'about', label: 'About me', icon: <FiUser /> },
    { id: 'experience', label: 'Experience', icon: <FiBriefcase /> },
    { id: 'education', label: 'Education', icon: <FiBookOpen /> },
    { id: 'skills', label: 'Skills', icon: <FiCode /> },
    { id: 'certificates', label: 'Certificates', icon: <FiAward /> },
  ];

  // Personal About Data
  const aboutInfo = [
    { label: 'Name', value: 'MD Siam Miya' },
    { label: 'Nationality', value: 'Bangladeshi' },
    { label: 'Phone', value: '01925909902' },
    { label: 'Email', value: 'siammiya2024@gmail.com' },
    { label: 'Experience', value: '2+ Years' },
    { label: 'Freelance', value: 'Available' },
    { label: 'Role', value: 'Full-Stack MERN Developer' },
    { label: 'Language', value: 'Bengali, English' },
  ];

  // Professional Experience Data
  const experiences = [
    {
      date: '2024 – Present',
      company: 'Website Creator',
      role: 'Full-Stack MERN & Next.js Developer',
      description: 'Building high-performance e-commerce platforms, REST APIs, and responsive custom web applications using modern React ecosystems.',
    },
    {
      date: '2023 – 2024',
      company: 'Freelance & Projects',
      role: 'Frontend Developer',
      description: 'Crafted pixel-perfect UI/UX from Figma & Photoshop designs with Tailwind CSS, React.js, and interactive animations.',
    },
  ];

  // Academic Education Data
  const education = [
    {
      date: 'Running (Final Year)',
      institution: 'University of Scholars',
      degree: 'Bachelor of Business Administration (BBA)',
      status: 'Current Major in Business & Management Tech',
    },
  ];

  // Animated Skills Data
  const skills = [
    { name: 'HTML5', level: 95, icon: <FaHtml5 className="text-orange-500" /> },
    { name: 'CSS3', level: 90, icon: <FaCss3Alt className="text-blue-500" /> },
    { name: 'Tailwind CSS', level: 92, icon: <SiTailwindcss className="text-sky-400" /> },
    { name: 'Bootstrap', level: 85, icon: <FaBootstrap className="text-purple-600" /> },
    { name: 'JavaScript (ES6+)', level: 88, icon: <FaJs className="text-yellow-400" /> },
    { name: 'React.js', level: 90, icon: <FaReact className="text-cyan-400" /> },
    { name: 'Next.js', level: 85, icon: <SiNextdotjs className="text-zinc-900" /> },
    { name: 'Node.js', level: 80, icon: <FaNodeJs className="text-green-500" /> },
    { name: 'Express.js', level: 82, icon: <SiExpress className="text-zinc-800" /> },
    { name: 'MongoDB', level: 80, icon: <SiMongodb className="text-green-600" /> },
  ];

  // Web Certificates Data
  const certificates = [
    {
      id: 'cit-web',
      title: 'Professional Frontend Web Development',
      issuer: 'CREATIVE IT INSTITUTE',
      issueDate: '2024',
      badge: 'Certified Developer',
      image: certificate_1,
      description: 'Comprehensive professional training covering modern frontend architecture, JavaScript ES6+, React.js, and responsive web design.',
      skillsLearned: ['React.js', 'JavaScript', 'Tailwind CSS', 'UI/UX'],
    },
    {
      id: 'nsda-gov',
      title: 'National Skill Certification in Web Development',
      issuer: 'NSDA - Govt. of Bangladesh',
      issueDate: '2025',
      badge: 'Govt. Accredited Level-4',
      image: certificate_2,
      description: 'Government-accredited professional skill assessment evaluating web standard compliance and industry readiness.',
      skillsLearned: ['Web Standards', 'Bootstrap', 'Frontend Logic', 'Accessibility'],
    },
  ];

  return (
    <section className="py-20 bg-[#F4F4F6] text-zinc-900 min-h-screen relative overflow-hidden flex items-start lg:items-center">
      <div className="container mx-auto px-4 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Side: Title & Buttons */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="text-amber-600 font-semibold text-sm block mb-2 tracking-wide uppercase">My Resume</span>
              <h2 className="text-4xl md:text-5xl font-black text-zinc-950 leading-tight tracking-tight">
                <span className="relative inline-block mr-2">
                  <span className="absolute -left-1 top-1 w-10 h-10 bg-amber-400 rounded-full -z-0" />
                  <span className="relative z-10">All</span>
                </span>
                about my credentials & skills...
              </h2>
            </div>

            {/* Navigation Tab Buttons */}
            <div className="space-y-3 max-w-sm">
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center justify-between px-6 py-4 rounded-xl font-bold text-sm cursor-pointer transition-all duration-300 ${
                      isActive
                        ? 'bg-zinc-950 text-white shadow-xl scale-[1.02]'
                        : 'bg-white text-zinc-800 hover:bg-zinc-100 hover:shadow-sm'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`text-lg ${isActive ? 'text-amber-400' : 'text-zinc-500'}`}>{tab.icon}</span>
                      <span>{tab.label}</span>
                    </div>
                    <FiArrowUpRight className={`text-lg transition-transform ${isActive ? 'rotate-45 text-amber-400' : 'text-zinc-400'}`} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Side: Tab Contents */}
          <div className="lg:col-span-7 bg-transparent pt-2 lg:pt-4 relative">
            <AnimatePresence mode="wait">
              
              {/* TAB 1: ABOUT ME */}
              {activeTab === 'about' && (
                <motion.div
                  key="about"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <div>
                    <h3 className="text-3xl md:text-4xl font-black text-zinc-950">Full-Stack MERN Developer</h3>
                    <p className="text-amber-600 font-semibold text-sm md:text-base mt-1">Building modern, scalable & aesthetic web applications</p>
                  </div>
                  
                  <div className="space-y-4 text-zinc-600 text-sm md:text-base leading-relaxed max-w-2xl">
                    <p>
                      Hello! I am <span className="font-bold text-zinc-950">MD Siam Miya</span>, a dedicated Full-Stack Web Developer passionate about building high-performance, accessible, and user-friendly web applications. With over 2 years of hands-on experience in the MERN ecosystem (MongoDB, Express.js, React, Node.js) and Next.js, I transform ideas into seamless digital solutions.
                    </p>
                    <p>
                      My core strength lies in bridging the gap between complex backend logic, REST API architectures, and ultra-responsive frontend interface designs. Whether it's crafting scalable e-commerce systems, dashboard applications, or converting detailed Figma/Photoshop layouts into high-performing websites using Tailwind CSS, I focus on clean code structure, performance optimization, and refined UI/UX design details.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8 pt-6 border-t border-zinc-200">
                    {aboutInfo.map((info, idx) => (
                      <div key={idx} className="flex items-center gap-3 text-sm md:text-base">
                        <span className="text-zinc-500 w-28 flex-shrink-0 font-medium">{info.label}</span>
                        <span className="font-bold text-zinc-950 break-all">{info.value}</span>
                      </div>
                    ))}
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
                  className="space-y-6"
                >
                  <h3 className="text-3xl font-black text-zinc-950">Professional Experience</h3>
                  <div className="space-y-4">
                    {experiences.map((exp, idx) => (
                      <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-zinc-200/80 space-y-2 hover:border-amber-400 transition-colors">
                        <div className="flex justify-between items-center">
                          <span className="text-xs font-bold text-amber-600 bg-amber-50 px-3 py-1 rounded-full">{exp.date}</span>
                          <span className="text-xs font-bold text-zinc-500">{exp.company}</span>
                        </div>
                        <h4 className="text-lg font-bold text-zinc-950">{exp.role}</h4>
                        <p className="text-xs text-zinc-600 leading-relaxed">{exp.description}</p>
                      </div>
                    ))}
                  </div>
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
                  className="space-y-6"
                >
                  <h3 className="text-3xl font-black text-zinc-950">Academic Qualification</h3>
                  <div className="space-y-4">
                    {education.map((edu, idx) => (
                      <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-zinc-200/80 space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-xs font-bold text-amber-600 bg-amber-50 px-3 py-1 rounded-full">{edu.date}</span>
                          <span className="text-xs font-semibold text-zinc-400">{edu.status}</span>
                        </div>
                        <div>
                          <h4 className="text-xl font-extrabold text-zinc-950">{edu.degree}</h4>
                          <p className="text-sm font-semibold text-zinc-700 mt-1">{edu.institution}</p>
                        </div>
                      </div>
                    ))}
                  </div>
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
                  className="space-y-6"
                >
                  <h3 className="text-3xl font-black text-zinc-950">Technical Skills</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {skills.map((skill, idx) => (
                      <div key={idx} className="bg-white p-4 rounded-xl border border-zinc-200/80 space-y-2">
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-2">
                            <span className="text-xl">{skill.icon}</span>
                            <span className="font-bold text-zinc-900 text-sm">{skill.name}</span>
                          </div>
                          <span className="text-xs font-extrabold text-amber-600">{skill.level}%</span>
                        </div>
                        
                        <div className="w-full bg-zinc-100 h-2 rounded-full overflow-hidden">
                          <motion.div
                            className="bg-amber-500 h-full rounded-full"
                            initial={{ width: 0 }}
                            animate={{ width: `${skill.level}%` }}
                            transition={{ duration: 0.8, delay: idx * 0.04, ease: 'easeOut' }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* TAB 5: CERTIFICATES */}
              {activeTab === 'certificates' && (
                <motion.div
                  key="certificates"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <div>
                    <h3 className="text-3xl font-black text-zinc-950">Web Certifications</h3>
                  </div>

                  {/* Product Grid Layout */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {certificates.map((cert) => (
                      <div
                        key={cert.id}
                        className="bg-white rounded-2xl border border-zinc-200/90 shadow-sm hover:shadow-xl hover:border-amber-400 transition-all duration-300 group flex flex-col justify-between overflow-hidden"
                      >
                        {/* Certificate Image Banner */}
                        <div className="relative aspect-[4/3] w-full bg-zinc-50 overflow-hidden flex items-center justify-center p-4 border-b border-zinc-100">
                          <Image
                            src={cert.image}
                            alt={cert.title}
                            className="w-full h-full object-contain drop-shadow-sm group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute top-3 left-3">
                            <span className="text-[10px] font-bold text-amber-400 bg-zinc-950/80 border border-amber-500/30 px-2.5 py-1 rounded-full backdrop-blur-md">
                              {cert.badge}
                            </span>
                          </div>
                        </div>

                        {/* Product Card Details */}
                        <div className="p-4 flex flex-col justify-between flex-grow space-y-4">
                          <div className="space-y-1.5">
                            <div className="flex items-center justify-between text-[11px]">
                              <span className="font-extrabold text-amber-600 uppercase tracking-wider">{cert.issuer}</span>
                              <span className="font-semibold text-zinc-400">{cert.issueDate}</span>
                            </div>
                            <h4 className="text-base font-bold text-zinc-950 leading-snug">
                              {cert.title}
                            </h4>
                          </div>

                          {/* Skill Tags */}
                          <div className="flex flex-wrap gap-1.5 pt-2 border-t border-zinc-100">
                            {cert.skillsLearned.map((skill, i) => (
                              <span key={i} className="flex items-center gap-1 text-[10px] font-semibold bg-zinc-100 text-zinc-700 px-2 py-1 rounded-md border border-zinc-200/60">
                                <FiCheckCircle className="text-amber-500 text-[10px]" />
                                {skill}
                              </span>
                            ))}
                          </div>

                          {/* Dedicated View Button */}
                          <button
                            onClick={() => setSelectedCert(cert)}
                            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-zinc-950 hover:bg-amber-500 text-white hover:text-zinc-950 text-xs font-bold rounded-xl transition-all duration-300 shadow-md cursor-pointer"
                          >
                            <FiEye className="text-sm" />
                            <span>View Certificate</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </div>

        </div>
      </div>

      {/* LIGHTBOX MODAL */}
      <AnimatePresence>
        {selectedCert && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/90 backdrop-blur-md cursor-pointer"
            onClick={() => setSelectedCert(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              className="relative max-w-4xl w-full bg-transparent overflow-hidden flex items-center justify-center cursor-default"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedCert(null)}
                className="absolute top-2 right-2 z-10 bg-zinc-900/90 text-white p-2.5 rounded-full hover:bg-amber-500 hover:text-zinc-950 transition-colors shadow-xl border border-zinc-700 cursor-pointer"
                aria-label="Close"
              >
                <FiX className="text-xl" />
              </button>

              {/* High Quality Unstretched Image */}
              <div className="w-full flex items-center justify-center p-2">
                <Image
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  className="w-auto h-auto max-w-full max-h-[85vh] object-contain rounded-xl shadow-2xl border border-zinc-800"
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}