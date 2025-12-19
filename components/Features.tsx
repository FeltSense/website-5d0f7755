'use client'

import { Zap, Users, Calendar, Heart, Gift, Star } from 'lucide-react'
import { useState } from 'react'

const features = [
  {
    icon: Zap,
    title: 'High-Intensity Group Workouts',
    description: 'Maximize your results with our signature HIIT and cycling classes designed to torch calories and build strength in just 45 minutes.',
    color: 'bg-primary-500'
  },
  {
    icon: Star,
    title: 'Expert Certified Instructors',
    description: 'Train with Austin\'s top fitness professionals who bring energy, expertise, and personalized attention to every single class.',
    color: 'bg-accent-500'
  },
  {
    icon: Calendar,
    title: 'Real-Time Class Booking',
    description: 'Book your spot instantly with our live availability system. Never miss your favorite class or instructor again.',
    color: 'bg-secondary-500'
  },
  {
    icon: Heart,
    title: 'Supportive Community',
    description: 'Join a tribe of motivated fitness enthusiasts who celebrate every victory and push each other to new heights.',
    color: 'bg-primary-500'
  },
  {
    icon: Gift,
    title: 'Flexible Membership Options',
    description: 'Choose the plan that fits your lifestyle with unlimited classes, drop-in rates, and your first class absolutely free.',
    color: 'bg-accent-500'
  },
  {
    icon: Users,
    title: 'Small Class Sizes',
    description: 'Get the attention you deserve with our boutique-style classes capped at 20 people for maximum coaching and results.',
    color: 'bg-secondary-500'
  }
]

export default function Features() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)

  return (
    <section id="features" className="py-24 bg-gradient-to-br from-slate-50 via-white to-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-5xl lg:text-6xl font-black text-slate-900 mb-6 tracking-tight">
            Why Choose{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-primary-600">
              Velocity Fitness
            </span>
          </h2>
          <p className="text-xl text-secondary-600 max-w-3xl mx-auto leading-relaxed">
            Experience the difference that premium training, cutting-edge facilities, and an 
            unbeatable community can make in your fitness journey.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            const isHovered = hoveredCard === index
            
            return (
              <div
                key={index}
                className={`
                  group relative overflow-hidden rounded-2xl bg-white p-8 shadow-lg hover:shadow-2xl 
                  transition-all duration-500 cursor-pointer transform hover:-translate-y-2
                  ${isHovered ? 'scale-105' : 'scale-100'}
                `}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                {/* Background Gradient Overlay */}
                <div className={`
                  absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-500
                  bg-gradient-to-br ${feature.color.replace('bg-', 'from-')} to-transparent
                `} />
                
                {/* Icon */}
                <div className={`
                  inline-flex items-center justify-center w-16 h-16 rounded-xl mb-6
                  ${feature.color} text-white transform transition-all duration-500
                  group-hover:scale-110 group-hover:rotate-6
                `}>
                  <Icon className="w-8 h-8" />
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-primary-600 transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-secondary-600 leading-relaxed group-hover:text-secondary-700 transition-colors duration-300">
                  {feature.description}
                </p>

                {/* Hover Arrow */}
                <div className={`
                  absolute bottom-6 right-6 transform transition-all duration-500
                  ${isHovered ? 'translate-x-0 opacity-100' : 'translate-x-4 opacity-0'}
                `}>
                  <div className="w-8 h-8 rounded-full bg-primary-500 flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-20">
          <div className="inline-flex items-center gap-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-primary-600 hover:to-primary-700 transition-all duration-300 transform hover:scale-105 cursor-pointer shadow-lg hover:shadow-xl">
            <Gift className="w-6 h-6" />
            Start Your Free Trial Today
          </div>
        </div>
      </div>
    </section>
  )
}