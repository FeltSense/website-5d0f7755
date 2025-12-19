'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-hero-1766161232050.png"
          alt="High-energy fitness class at Velocity Fitness studio"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/60" />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-5xl mx-auto"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-flex items-center bg-primary-500/20 backdrop-blur-sm border border-primary-500/30 rounded-full px-6 py-2 mb-8"
          >
            <div className="w-2 h-2 bg-accent-500 rounded-full mr-2 animate-pulse" />
            <span className="text-sm font-medium text-white">Austin's #1 Boutique Fitness Studio</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6"
          >
            Transform Your{' '}
            <span className="text-primary-500 relative">
              Body
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ delay: 1.2, duration: 0.8 }}
                className="absolute bottom-2 left-0 h-1 bg-accent-500 rounded-full"
              />
            </span>
            <br />
            Build Your{' '}
            <span className="text-accent-500">Community</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-lg sm:text-xl md:text-2xl text-gray-200 mb-4 max-w-3xl mx-auto font-medium"
          >
            Austin's premier boutique HIIT and cycling studio delivering
          </motion.p>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-lg sm:text-xl md:text-2xl text-gray-200 mb-12 max-w-3xl mx-auto font-medium"
          >
            high-energy workouts that ignite your potential
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center"
          >
            <Link
              href="#pricing"
              className="group relative bg-primary-500 hover:bg-primary-600 text-white font-bold py-4 px-8 sm:px-12 rounded-full text-lg sm:text-xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl shadow-lg w-full sm:w-auto"
            >
              <span className="relative z-10">Book Your Free Class</span>
              <div className="absolute inset-0 bg-gradient-to-r from-primary-400 to-primary-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </Link>

            <Link
              href="#features"
              className="group relative bg-transparent border-2 border-white/30 hover:border-accent-500 text-white hover:text-accent-500 font-bold py-4 px-8 sm:px-12 rounded-full text-lg sm:text-xl transition-all duration-300 transform hover:scale-105 backdrop-blur-sm w-full sm:w-auto"
            >
              <span className="relative z-10">Learn More</span>
              <div className="absolute inset-0 bg-accent-500/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="mt-16 grid grid-cols-3 gap-8 sm:gap-12 max-w-2xl mx-auto"
          >
            <div className="text-center">
              <div className="text-2xl sm:text-3xl md:text-4xl font-black text-primary-500 mb-2">500+</div>
              <div className="text-sm sm:text-base text-gray-300 font-medium">Members</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl md:text-4xl font-black text-accent-500 mb-2">50+</div>
              <div className="text-sm sm:text-base text-gray-300 font-medium">Classes/Week</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl md:text-4xl font-black text-primary-500 mb-2">5⭐</div>
              <div className="text-sm sm:text-base text-gray-300 font-medium">Rating</div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Animated Elements */}
      <motion.div
        animate={{
          y: [0, -20, 0],
          rotate: [0, 5, 0]
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          repeatType: "reverse"
        }}
        className="absolute top-20 right-10 w-20 h-20 bg-primary-500/20 rounded-full blur-xl"
      />

      <motion.div
        animate={{
          y: [0, 30, 0],
          rotate: [0, -5, 0]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          repeatType: "reverse"
        }}
        className="absolute bottom-20 left-10 w-32 h-32 bg-accent-500/20 rounded-full blur-xl"
      />
    </section>
  )
}