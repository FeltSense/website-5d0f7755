'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    id: 1,
    quote: "Velocity Fitness completely transformed my relationship with working out. The HIIT classes are intense but so rewarding, and the community here is incredible. I've never felt stronger or more confident!",
    name: "Sarah Martinez",
    role: "Marketing Director",
    rating: 5,
    image: "/images/testimonial-transformations-0-1766161222944.jpg"
  },
  {
    id: 2,
    quote: "The cycling classes at Velocity are pure energy! The instructors push you to your limits while making every session fun. I've lost 30 pounds and gained so much muscle tone in just 6 months.",
    name: "Michael Chen",
    role: "Software Engineer",
    rating: 5,
    image: "/images/testimonial-transformations-1-1766161223239.jpg"
  },
  {
    id: 3,
    quote: "Best decision I made for my health! The variety of classes keeps me motivated, and the results speak for themselves. The trainers genuinely care about your progress and celebrate every victory with you.",
    name: "Jessica Thompson",
    role: "Nurse Practitioner",
    rating: 5,
    image: "/images/testimonial-transformations-2-1766161223834.jpg"
  }
]

export default function Testimonials() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)

  return (
    <section id="testimonials" className="py-24 bg-gradient-to-br from-slate-50 via-white to-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-primary-500/10 text-primary-500 px-4 py-2 rounded-full text-sm font-semibold mb-6">
            <Star className="w-4 h-4 fill-current" />
            SUCCESS STORIES
          </div>
          <h2 className="text-5xl md:text-6xl font-black text-slate-900 mb-6 leading-tight">
            What Our 
            <span className="text-primary-500 ml-4">Clients</span>
            <br />
            Say
          </h2>
          <p className="text-xl text-secondary-500 max-w-2xl mx-auto leading-relaxed">
            Real transformations. Real results. Real community. 
            <span className="text-slate-900 font-semibold"> Join thousands who've already changed their lives.</span>
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className={`group relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 ${
                hoveredCard === testimonial.id ? 'scale-105' : ''
              }`}
              onMouseEnter={() => setHoveredCard(testimonial.id)}
              onMouseLeave={() => setHoveredCard(null)}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Quote Icon */}
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-primary-500 rounded-full flex items-center justify-center shadow-xl group-hover:bg-accent-500 transition-colors duration-300">
                <Quote className="w-6 h-6 text-white fill-current" />
              </div>

              {/* Rating */}
              <div className="flex items-center gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-primary-500 fill-current" />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-slate-700 text-lg leading-relaxed mb-8 italic">
                "{testimonial.quote}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="relative w-14 h-14 rounded-full overflow-hidden ring-4 ring-primary-500/20 group-hover:ring-accent-500/30 transition-all duration-300">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-lg">
                    {testimonial.name}
                  </h4>
                  <p className="text-secondary-500 text-sm">
                    {testimonial.role}
                  </p>
                </div>
              </div>

              {/* Hover Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-accent-500/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-4 bg-slate-900 text-white px-8 py-4 rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 cursor-pointer">
            <div className="flex -space-x-3">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="relative w-10 h-10 rounded-full overflow-hidden ring-2 ring-white">
                  <Image
                    src={testimonial.image}
                    alt={`Client ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
            <div className="text-left">
              <p className="font-bold text-lg">Join 2,000+ Members</p>
              <p className="text-slate-300 text-sm">Start Your Transformation Today</p>
            </div>
            <div className="w-2 h-2 bg-accent-500 rounded-full animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  )
}