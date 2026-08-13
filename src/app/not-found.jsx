'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, Home, RefreshCw } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#FAF0E6] flex items-center justify-center px-6 py-12 overflow-hidden relative">
      {/* Background Decorative Gradients */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-[#f1b438]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-slate-900/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container max-w-3xl mx-auto text-center relative z-10">
        
        {/* 404 Big Animated Text */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="relative inline-block mb-6"
        >
          <span className="text-8xl sm:text-9xl font-black text-slate-950 tracking-tighter opacity-10 select-none block">
            404
          </span>
          <span className="absolute inset-0 flex items-center justify-center text-6xl sm:text-8xl font-black text-slate-950 tracking-tight">
            4<span className="text-[#f1b438]">0</span>4
          </span>
        </motion.div>

        {/* Header Badges & Titles */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
          className="space-y-4"
        >
          <span className="text-[#f1b438] font-bold text-xs sm:text-sm tracking-widest uppercase block bg-[#f1b438]/10 py-1 px-4 rounded-full w-fit mx-auto border border-[#f1b438]/20">
            Page Not Found
          </span>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 tracking-tight">
            Oops! Look like you&apos;re lost.
          </h1>

          <p className="text-slate-600 text-sm sm:text-base max-w-lg mx-auto leading-relaxed">
            The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
          </p>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' }}
          className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-slate-950 hover:bg-slate-800 text-white font-semibold rounded-xl transition-all shadow-lg hover:shadow-slate-950/20 active:scale-95 text-sm sm:text-base"
          >
            <Home className="w-4 h-4" />
            Back to Home
          </Link>

          <button
            onClick={() => window.location.reload()}
            className="w-full cursor-pointer sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white hover:bg-slate-50 text-slate-800 font-semibold rounded-xl border border-slate-300 transition-all shadow-sm active:scale-95 text-sm sm:text-base"
          >
            <RefreshCw className="w-4 h-4" />
            Try Refreshing
          </button>
        </motion.div>

        {/* Quick Link/Help Text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 text-xs text-slate-500"
        >
          Need assistance? Feel free to{' '}
          <Link href="/contact" className="text-[#f1b438] font-bold cursor-pointer underline hover:text-slate-900 transition-colors">
            contact support
          </Link>
          .
        </motion.p>

      </div>
    </main>
  );
}