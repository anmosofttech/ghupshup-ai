'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { LogIn, UserPlus, Sparkles } from 'lucide-react';
import AuthBackground from '@/components/AuthBackground';

export default function AuthDemoPage() {
  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center p-4">
      <AuthBackground />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 w-full max-w-4xl"
      >
        <div className="backdrop-blur-2xl bg-white/10 rounded-[32px] p-12 shadow-2xl border border-white/20">
          <div className="absolute inset-0 rounded-[32px] bg-gradient-to-br from-white/10 via-transparent to-transparent pointer-events-none" />
          
          <div className="relative z-10">
            {/* Header */}
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 mb-6 shadow-lg">
                <Sparkles className="w-10 h-10 text-white" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent mb-4">
                Authentication Pages
              </h1>
              <p className="text-white/60 text-lg">
                iOS Tahoe 26-inspired glassmorphism design
              </p>
            </div>

            {/* Cards Grid */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {/* Login Card */}
              <Link href="/login">
                <motion.div
                  whileHover={{ scale: 1.02, y: -5 }}
                  whileTap={{ scale: 0.98 }}
                  className="group relative backdrop-blur-xl bg-white/5 rounded-3xl p-8 border border-white/10 hover:border-purple-500/50 transition-all cursor-pointer"
                >
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-purple-500/0 to-purple-500/0 group-hover:from-purple-500/10 group-hover:to-pink-500/10 transition-all" />
                  
                  <div className="relative z-10">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-purple-600 mb-4 shadow-lg">
                      <LogIn className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">
                      Login Page
                    </h3>
                    <p className="text-white/60 mb-4">
                      Beautiful glassmorphic login interface with animated background
                    </p>
                    <ul className="space-y-2 text-sm text-white/50">
                      <li>• Email & password fields</li>
                      <li>• Password visibility toggle</li>
                      <li>• Social login options</li>
                      <li>• Smooth animations</li>
                    </ul>
                    <div className="mt-6 inline-flex items-center text-purple-300 font-semibold group-hover:text-purple-200 transition-colors">
                      View Login Page
                      <svg
                        className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17 8l4 4m0 0l-4 4m4-4H3"
                        />
                      </svg>
                    </div>
                  </div>
                </motion.div>
              </Link>

              {/* Signup Card */}
              <Link href="/signup">
                <motion.div
                  whileHover={{ scale: 1.02, y: -5 }}
                  whileTap={{ scale: 0.98 }}
                  className="group relative backdrop-blur-xl bg-white/5 rounded-3xl p-8 border border-white/10 hover:border-pink-500/50 transition-all cursor-pointer"
                >
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-pink-500/0 to-pink-500/0 group-hover:from-pink-500/10 group-hover:to-purple-500/10 transition-all" />
                  
                  <div className="relative z-10">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-pink-500 to-pink-600 mb-4 shadow-lg">
                      <UserPlus className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">
                      Signup Page
                    </h3>
                    <p className="text-white/60 mb-4">
                      Modern signup form with elegant glassmorphism effects
                    </p>
                    <ul className="space-y-2 text-sm text-white/50">
                      <li>• Full name & email fields</li>
                      <li>• Password confirmation</li>
                      <li>• Terms & conditions</li>
                      <li>• Social signup options</li>
                    </ul>
                    <div className="mt-6 inline-flex items-center text-pink-300 font-semibold group-hover:text-pink-200 transition-colors">
                      View Signup Page
                      <svg
                        className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17 8l4 4m0 0l-4 4m4-4H3"
                        />
                      </svg>
                    </div>
                  </div>
                </motion.div>
              </Link>
            </div>

            {/* Features */}
            <div className="backdrop-blur-xl bg-white/5 rounded-3xl p-6 border border-white/10">
              <h4 className="text-lg font-semibold text-white mb-4">
                ✨ Design Features
              </h4>
              <div className="grid md:grid-cols-3 gap-4 text-sm text-white/60">
                <div>
                  <span className="text-purple-300 font-semibold">Glassmorphism</span>
                  <p>Frosted glass with backdrop blur</p>
                </div>
                <div>
                  <span className="text-pink-300 font-semibold">Animations</span>
                  <p>Smooth gradient orb movements</p>
                </div>
                <div>
                  <span className="text-blue-300 font-semibold">iOS Design</span>
                  <p>Inspired by Apple&apos;s design language</p>
                </div>
              </div>
            </div>

            {/* Back to Home */}
            <div className="text-center mt-8">
              <Link
                href="/"
                className="inline-flex items-center text-white/60 hover:text-white/80 transition-colors"
              >
                <svg
                  className="mr-2 w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 19l-7-7m0 0l7-7m-7 7h18"
                  />
                </svg>
                Back to Home
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Glow */}
        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3/4 h-8 bg-purple-500/20 blur-2xl rounded-full" />
      </motion.div>
    </div>
  );
}

