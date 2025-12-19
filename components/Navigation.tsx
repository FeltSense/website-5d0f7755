'use client'

import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { href: '#features', label: 'Features' },
    { href: '#pricing', label: 'Pricing' },
    { href: '#testimonials', label: 'Testimonials' },
    { href: '#contact', label: 'Contact' }
  ]

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/95 backdrop-blur-lg shadow-xl border-b border-gray-100' 
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 lg:h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a 
              href="#" 
              className="text-2xl lg:text-3xl font-black tracking-tight text-primary-500 hover:text-primary-600 transition-colors duration-200"
            >
              VELOCITY
              <span className={`ml-1 ${isScrolled ? 'text-gray-900' : 'text-white'} transition-colors duration-300`}>
                FITNESS
              </span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`font-semibold text-sm uppercase tracking-wider transition-all duration-200 hover:text-primary-500 relative group ${
                  isScrolled ? 'text-gray-700' : 'text-white'
                }`}
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary-500 transition-all duration-200 group-hover:w-full"></span>
              </a>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <a
              href="#pricing"
              className="bg-primary-500 text-white px-6 py-3 rounded-lg font-bold text-sm uppercase tracking-wider hover:bg-primary-600 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              Book Your Free Class
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-lg transition-all duration-200 ${
                isScrolled 
                  ? 'text-gray-700 hover:bg-gray-100' 
                  : 'text-white hover:bg-white/10'
              }`}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden transition-all duration-300 ease-in-out ${
        isOpen 
          ? 'max-h-screen opacity-100 visible' 
          : 'max-h-0 opacity-0 invisible'
      } overflow-hidden bg-white border-t border-gray-100 shadow-xl`}>
        <div className="px-4 py-6 space-y-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block py-3 px-4 text-gray-700 font-semibold text-lg hover:text-primary-500 hover:bg-gray-50 rounded-lg transition-all duration-200"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-4 border-t border-gray-200">
            <a
              href="#pricing"
              onClick={() => setIsOpen(false)}
              className="block w-full bg-primary-500 text-white text-center py-4 px-6 rounded-lg font-bold text-lg uppercase tracking-wider hover:bg-primary-600 transform hover:scale-[0.98] transition-all duration-200 shadow-lg"
            >
              Book Your Free Class
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}