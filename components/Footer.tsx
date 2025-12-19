import Link from 'next/link'
import { Facebook, Instagram, Twitter, Youtube, MapPin, Phone, Mail } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 bg-gradient-to-r from-primary-500 to-accent-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">V</span>
              </div>
              <h3 className="text-2xl font-bold text-white">Velocity Fitness</h3>
            </div>
            <p className="text-slate-300 text-lg leading-relaxed mb-6 max-w-md">
              Austin's premier boutique HIIT and cycling studio delivering high-energy workouts that transform bodies and build community.
            </p>
            <div className="flex items-center space-x-2 text-slate-400 mb-3">
              <MapPin className="w-5 h-5 text-primary-500" />
              <span>Downtown Austin, TX</span>
            </div>
            <div className="flex items-center space-x-2 text-slate-400 mb-3">
              <Phone className="w-5 h-5 text-primary-500" />
              <span>(512) 555-VELOCITY</span>
            </div>
            <div className="flex items-center space-x-2 text-slate-400">
              <Mail className="w-5 h-5 text-primary-500" />
              <span>hello@velocityfitness.com</span>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Classes</h4>
            <ul className="space-y-4">
              {['HIIT Training', 'Cycling', 'Strength', 'Yoga Flow', 'Personal Training'].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-slate-400 hover:text-primary-500 transition-colors duration-300">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Company</h4>
            <ul className="space-y-4">
              {['About Us', 'Instructors', 'Memberships', 'Community', 'Careers'].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-slate-400 hover:text-primary-500 transition-colors duration-300">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Support</h4>
            <ul className="space-y-4">
              {['Help Center', 'Contact', 'Class Schedule', 'Mobile App', 'FAQ'].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-slate-400 hover:text-primary-500 transition-colors duration-300">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Social Media & Newsletter */}
        <div className="border-t border-slate-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
            <div className="flex items-center space-x-6">
              <span className="text-slate-400 font-medium">Follow Your Journey</span>
              <div className="flex space-x-4">
                {[
                  { Icon: Instagram, href: '#' },
                  { Icon: Facebook, href: '#' },
                  { Icon: Twitter, href: '#' },
                  { Icon: Youtube, href: '#' }
                ].map(({ Icon, href }, index) => (
                  <Link
                    key={index}
                    href={href}
                    className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center text-slate-400 hover:bg-primary-500 hover:text-white transition-all duration-300 transform hover:scale-110"
                  >
                    <Icon className="w-5 h-5" />
                  </Link>
                ))}
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <span className="text-slate-400">Ready to transform?</span>
              <Link
                href="#"
                className="bg-gradient-to-r from-primary-500 to-accent-500 text-white px-6 py-2 rounded-full font-semibold hover:shadow-lg hover:shadow-primary-500/25 transition-all duration-300 transform hover:scale-105"
              >
                Start Free Trial
              </Link>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-slate-800 mt-8 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <p className="text-slate-400 text-sm">
              © {currentYear} Velocity Fitness. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <Link href="#" className="text-slate-400 hover:text-primary-500 transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="text-slate-400 hover:text-primary-500 transition-colors">
                Terms of Service
              </Link>
              <Link href="#" className="text-slate-400 hover:text-primary-500 transition-colors">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}