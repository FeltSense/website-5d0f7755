import Link from 'next/link'
import { Check, Zap, Users, Clock, Trophy } from 'lucide-react'

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 bg-gradient-to-br from-gray-50 via-white to-orange-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary-500/5 to-accent-500/5"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-primary-500/10 to-transparent rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-accent-500/10 to-transparent rounded-full blur-3xl"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary-500/10 text-primary-500 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <Zap className="w-4 h-4" />
            Limited Early Access
          </div>
          <h2 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Reserve Your{' '}
            <span className="bg-gradient-to-r from-primary-500 to-accent-500 bg-clip-text text-transparent">
              Spot
            </span>
          </h2>
          <p className="text-xl text-secondary-500 max-w-2xl mx-auto leading-relaxed">
            Become a founding member of Austin's most exclusive boutique fitness experience
          </p>
        </div>

        {/* Pricing Card */}
        <div className="max-w-lg mx-auto">
          <div className="relative bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden transform hover:scale-105 transition-all duration-300">
            {/* Premium Badge */}
            <div className="absolute top-6 right-6 bg-gradient-to-r from-primary-500 to-accent-500 text-white px-3 py-1 rounded-full text-sm font-bold">
              Founding Member
            </div>
            
            {/* Card Content */}
            <div className="p-8 sm:p-10">
              {/* Price */}
              <div className="text-center mb-8">
                <div className="flex items-baseline justify-center gap-1 mb-2">
                  <span className="text-5xl font-bold text-gray-900">$29</span>
                  <span className="text-lg text-secondary-500">one-time</span>
                </div>
                <p className="text-secondary-500 font-medium">Pre-order today, train when we open</p>
              </div>

              {/* Features */}
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-accent-500 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3.5 h-3.5 text-white" />
                  </div>
                  <span className="text-gray-700 font-medium">2 complimentary HIIT classes</span>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-accent-500 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3.5 h-3.5 text-white" />
                  </div>
                  <span className="text-gray-700 font-medium">1 premium cycling session</span>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-accent-500 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3.5 h-3.5 text-white" />
                  </div>
                  <span className="text-gray-700 font-medium">VIP studio tour & consultation</span>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-accent-500 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3.5 h-3.5 text-white" />
                  </div>
                  <span className="text-gray-700 font-medium">Priority class booking access</span>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-accent-500 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3.5 h-3.5 text-white" />
                  </div>
                  <span className="text-gray-700 font-medium">Exclusive founding member perks</span>
                </div>
              </div>

              {/* CTA Button */}
              <Link 
                href="https://buy.stripe.com/prod_TJtceEOGnyYvh1"
                className="w-full bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white font-bold py-4 px-8 rounded-xl text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl flex items-center justify-center gap-2 group"
              >
                <Trophy className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
                Pre-Order for $29
              </Link>
            </div>
          </div>
        </div>

        {/* Social Proof & Urgency */}
        <div className="text-center mt-12">
          <div className="flex items-center justify-center gap-6 flex-wrap">
            <div className="flex items-center gap-2 text-secondary-500">
              <Users className="w-5 h-5" />
              <span className="font-semibold">247+ founding members</span>
            </div>
            <div className="flex items-center gap-2 text-secondary-500">
              <Clock className="w-5 h-5" />
              <span className="font-semibold">Limited spots available</span>
            </div>
          </div>
          <p className="text-sm text-secondary-400 mt-4 max-w-md mx-auto">
            Join Austin's most exclusive fitness community. Pre-order secures your spot before we open.
          </p>
        </div>
      </div>
    </section>
  )
}