'use client';

import React from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import Link from 'next/link';

const pricingPlans = [
  {
    id: '1',
    name: 'Landing Page',
    price: '৳2,000',
    unit: 'starting at',
    subText: 'Single Page',
    description: 'Conversion-focused single-page website for product sales, events, or service promotions.',
    features: [
      'High-Converting & Clean UI',
      'Mobile & Desktop Responsive',
      'Fast Loading Speed',
      'Contact Form Integration',
      'Social Media & WhatsApp Integration',
    ],
    highlighted: false,
    buttonText: 'Order Landing Page',
  },
  {
    id: '2',
    name: 'Portfolio Website',
    price: '৳8,000',
    unit: 'starting at',
    subText: 'Personal / Business',
    description: 'The best solution to showcase your skills, projects, and personal brand professionally.',
    features: [
      'Next.js & Modern UI Architecture',
      'SEO Friendly Structure',
      'Project Showcase & Resume Download',
      'Smooth Animations & Ultra-Fast Speed',
      'Custom Contact Form',
    ],
    highlighted: false,
    buttonText: 'Order Portfolio',
  },
  {
    id: '3',
    name: 'E-commerce Website',
    price: '৳15,000',
    unit: 'starting at',
    badge: 'Most Popular',
    subText: 'Full Online Store',
    description: 'Full-stack online store built with MERN Stack or Next.js, including payment gateways & admin dashboard.',
    features: [
      'Full-Stack MERN / Next.js Setup',
      'Product & Inventory Management',
      'Shopping Cart & Checkout System',
      'Payment Gateway Integration',
      'Powerful Dynamic Admin Panel',
    ],
    highlighted: true,
    buttonText: 'Order E-commerce Shop',
  },
  {
    id: '4',
    name: 'Blog Website',
    price: '৳10,000',
    unit: 'starting at',
    subText: 'Content / News Portal',
    description: 'High-performance, AdSense-friendly website for content writers, news portals, and bloggers.',
    features: [
      'Dynamic Blog Posts & Categories',
      'SEO & Google Indexing Friendly',
      'Easy Admin Panel for Content',
      'Social Sharing & Newsletter Integration',
      'Ultra-Fast Page Loading (Next.js)',
    ],
    highlighted: false,
    buttonText: 'Order Blog Website',
  },
  {
    id: '5',
    name: 'Restaurant Website',
    price: '৳12,000',
    unit: 'starting at',
    subText: 'Food & Booking',
    description: 'Digital menu showcase, online identity, and table reservation system for modern restaurants.',
    features: [
      'Interactive Food Menu Showcase',
      'Table Booking / Reservation System',
      'Google Map & Hours Integration',
      'Mobile-Friendly Order Requests',
      'Attractive Food Gallery UI',
    ],
    highlighted: false,
    buttonText: 'Order Restaurant Website',
  },
];

export default function PricingSection() {
  return (
    <section className="bg-[#FAF0E6]/50 text-slate-900 py-24 px-6 lg:px-16 font-sans relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <div className="max-w-2xl">
            <span className="inline-block px-3.5 py-1 text-xs font-extrabold text-black bg-[#f1b438] rounded-full uppercase tracking-wider mb-4 shadow-sm">
              Pricing & Packages
            </span>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-950 tracking-tight leading-[1.15]">
              Stay chill and <br />
              pick your{' '}
              <span className="relative inline-block z-10">
                plan
                <span className="absolute -left-2 top-2 w-10 h-10 sm:w-12 sm:h-12 bg-[#f1b438] rounded-full -z-10 opacity-90" />
              </span>
            </h2>
          </div>

          <div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-slate-950 hover:bg-slate-800 text-white text-sm font-bold px-7 py-4 rounded-xl transition-all duration-300 shadow-md hover:shadow-xl active:scale-95 group"
            >
              Contact for Custom Project
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {pricingPlans.map((plan) => (
            <div
              key={plan.id}
              className={`rounded-3xl p-8 sm:p-10 flex flex-col justify-between transition-all duration-300 relative ${
                plan.highlighted
                  ? 'bg-slate-950 text-white shadow-2xl ring-2 ring-[#f1b438] scale-100 lg:-translate-y-3'
                  : 'bg-white text-slate-900 shadow-lg hover:shadow-xl border border-slate-200/80 hover:border-[#f1b438]/50'
              }`}
            >
              {/* Badge for Popular Plan */}
              {plan.badge && (
                <span className="absolute -top-4 right-8 bg-[#f1b438] text-black text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-wider shadow-md">
                  {plan.badge}
                </span>
              )}

              <div>
                {/* Header: Name & Type */}
                <div className="flex items-center justify-between mb-4">
                  <h3 className={`text-xl font-bold ${plan.highlighted ? 'text-white' : 'text-slate-900'}`}>
                    {plan.name}
                  </h3>
                  <span className={`text-xs font-extrabold px-3 py-1 rounded-md ${
                    plan.highlighted ? 'bg-slate-800 text-[#f1b438]' : 'bg-amber-100 text-amber-900'
                  }`}>
                    {plan.subText}
                  </span>
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-2 my-6">
                  <span className={`text-2xl sm:text-2xl font-black tracking-tight ${plan.highlighted ? 'text-[#f1b438]' : 'text-slate-950'}`}>
                    {plan.price}
                  </span>
                  <span className={`text-sm font-semibold ${plan.highlighted ? 'text-slate-400' : 'text-slate-500'}`}>
                    {plan.unit}
                  </span>
                </div>

                <p className={`text-sm leading-relaxed mb-8 ${plan.highlighted ? 'text-slate-300' : 'text-gray-600'}`}>
                  {plan.description}
                </p>

                {/* Divider */}
                <div className={`h-px w-full mb-8 ${plan.highlighted ? 'bg-slate-800' : 'bg-slate-100'}`} />

                {/* Feature List */}
                <ul className="space-y-4 mb-10">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm font-medium">
                      <span className={`p-1 rounded-full text-xs mt-0.5 shrink-0 ${
                        plan.highlighted ? 'bg-[#f1b438] text-black' : 'bg-amber-100 text-amber-800'
                      }`}>
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </span>
                      <span className={plan.highlighted ? 'text-slate-200' : 'text-slate-700'}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <Link
                href="/contact"
                className={`w-full text-center text-sm font-black py-4 rounded-xl transition-all duration-200 shadow-md active:scale-95 block ${
                  plan.highlighted
                    ? 'bg-[#f1b438] hover:bg-[#e0a227] text-black'
                    : 'bg-slate-950 hover:bg-slate-800 text-white'
                }`}
              >
                {plan.buttonText}
              </Link>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}