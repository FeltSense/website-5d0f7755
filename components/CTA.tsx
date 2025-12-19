'use client'

import Link from 'next/link'
import { ArrowRight, Zap } from 'lucide-react'

export default function CTA() {
  return (
    <section id="cta" className="relative py-20 lg:py-32 overflow-hidden">
      {/* Background with gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-500 via-primary-600 to-primary-700"></div>
      <div className="absolute inset-0 bg-black/20"></div>
      
      {/* Animated background elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-accent-500/20 rounded-full blur-xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-white/10 rounded-full blur-xl animate-pulse delay-1000"></div>
      
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          {/* Icon */}
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white/10 backdrop-blur-sm rounded-full mb-8 transform hover:scale-110 transition-transform duration-300">
            <Zap className="w-8 h-8 text-white" />
          </div>
          
          {/* Headline */}
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight">
            Ready to{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-400 to-accent-300">
              Transform
            </span>{' '}
            Your Body?
          </h2>
          
          {/* Subtext */}
          <p className="text-xl sm:text-2xl text-white/90 mb-4 max-w-3xl mx-auto leading-relaxed">
            Join Austin's most energizing fitness community and experience the power of HIIT training
          </p>
          
          <p className="text-lg text-white/80 mb-12 max-w-2xl mx-auto">
            Your first class is completely FREE – no commitment, just pure high-energy transformation
          </p>
          
          {/* CTA Button */}
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
            <Link 
              href="#pricing"
              className="group relative inline-flex items-center justify-center px-8 py-4 sm:px-12 sm:py-5 text-lg sm:text-xl font-bold text-primary-600 bg-white rounded-full shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300 overflow-hidden"
            >
              <span className="relative z-10 flex items-center">
                Book Your Free Class
                <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-1 transition-transform duration-300" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-accent-400 to-accent-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute inset-0 bg-white group-hover:bg-transparent transition-colors duration-300"></div>
            </Link>
          </div>
          
          {/* Trust indicators */}
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 mt-12 text-white/70 text-sm">
            <div className="flex items-center">
              <div className="w-2 h-2 bg-accent-400 rounded-full mr-2"></div>
              No contracts required
            </div>
            <div className="flex items-center">
              <div className="w-2 h-2 bg-accent-400 rounded-full mr-2"></div>
              All fitness levels welcome
            </div>
            <div className="flex items-center">
              <div className="w-2 h-2 bg-accent-400 rounded-full mr-2"></div>
              Expert instructors
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-accent-400 via-accent-500 to-accent-400"></div>
    </section>
  )
}