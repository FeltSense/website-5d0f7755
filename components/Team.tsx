'use client'

import Image from 'next/image'
import { useState } from 'react'
import { Instagram, Dumbbell, Heart, Award } from 'lucide-react'

interface TeamMember {
  id: number
  name: string
  role: string
  specialty: string
  experience: string
  bio: string
  certifications: string[]
  instagram?: string
}

const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: "Sarah Martinez",
    role: "Head HIIT Instructor",
    specialty: "Metabolic Conditioning",
    experience: "8+ years",
    bio: "Sarah's explosive energy and scientific approach to HIIT have transformed thousands of lives. Her classes blend military-inspired training with dance cardio for the ultimate calorie burn.",
    certifications: ["NASM-CPT", "HIIT Specialist", "TRX Certified"],
    instagram: "@sarahfit_velocity"
  },
  {
    id: 2,
    name: "Marcus Thompson",
    role: "Lead Cycling Coach",
    specialty: "Endurance & Power",
    experience: "6+ years",
    bio: "Former competitive cyclist turned indoor cycling guru. Marcus brings race-day intensity to every ride, pushing you to discover strength you never knew you had.",
    certifications: ["Spinning Certified", "Power Training", "CPR/AED"],
    instagram: "@marcusrides"
  },
  {
    id: 3,
    name: "Jessica Chen",
    role: "HIIT & Recovery Specialist",
    specialty: "Functional Movement",
    experience: "5+ years",
    bio: "Jessica combines high-intensity training with mobility work for complete fitness. Her classes focus on building real-world strength while preventing injury.",
    certifications: ["ACSM-CPT", "FMS Level 2", "Yoga Alliance"],
    instagram: "@jessfitness"
  },
  {
    id: 4,
    name: "Tyler Rodriguez",
    role: "Strength & Conditioning",
    specialty: "Athletic Performance",
    experience: "7+ years",
    bio: "Tyler trains athletes and everyday warriors alike. His background in collegiate sports brings elite-level training techniques to help you perform at your peak.",
    certifications: ["NSCA-CSCS", "Olympic Lifting", "Nutrition Coach"],
    instagram: "@tylerstrength"
  }
]

export default function Team() {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null)

  return (
    <section id="team" className="py-24 bg-gradient-to-br from-slate-50 via-white to-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-primary-100 text-primary-600 px-4 py-2 rounded-full text-sm font-semibold mb-6">
            <Award className="w-4 h-4" />
            Elite Fitness Professionals
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6">
            Meet Your
            <span className="block text-primary-500">Power Squad</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Our world-class instructors bring passion, expertise, and relentless energy to every workout. 
            They're not just trainers—they're your transformation partners.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {teamMembers.map((member, index) => (
            <div
              key={member.id}
              className={`group relative bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer transform hover:-translate-y-2 ${
                index % 2 === 0 ? 'animate-fade-in-up' : 'animate-fade-in-up-delay'
              }`}
              onClick={() => setSelectedMember(member)}
            >
              <div className="relative aspect-[4/5] bg-gradient-to-br from-primary-400 to-primary-600">
                <Image
                  src="/images/instructors-team-1766161242172.png"
                  alt={member.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="flex items-center gap-2 mb-2">
                    <Dumbbell className="w-4 h-4 text-accent-400" />
                    <span className="text-sm font-medium">{member.experience}</span>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-1">{member.name}</h3>
                <p className="text-primary-600 font-semibold mb-2">{member.role}</p>
                <p className="text-slate-600 text-sm mb-4">{member.specialty}</p>
                
                <div className="flex items-center justify-between">
                  <div className="flex gap-1">
                    {member.certifications.slice(0, 2).map((cert, i) => (
                      <span
                        key={i}
                        className="inline-block bg-slate-100 text-slate-700 text-xs px-2 py-1 rounded-full"
                      >
                        {cert}
                      </span>
                    ))}
                  </div>
                  {member.instagram && (
                    <div className="p-2 bg-primary-50 rounded-full group-hover:bg-primary-100 transition-colors">
                      <Instagram className="w-4 h-4 text-primary-600" />
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-r from-primary-600 to-primary-500 rounded-3xl p-12 text-white">
          <Heart className="w-12 h-12 mx-auto mb-6 text-accent-300" />
          <h3 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Train with the Best?
          </h3>
          <p className="text-xl mb-8 text-primary-100 max-w-2xl mx-auto">
            Our instructors are here to push your limits, celebrate your wins, and help you become the strongest version of yourself.
          </p>
          <button className="bg-white text-primary-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-slate-50 transition-colors duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
            Book Your First Class
          </button>
        </div>

        {/* Member Modal */}
        {selectedMember && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="relative aspect-[16/9] bg-gradient-to-br from-primary-400 to-primary-600">
                <Image
                  src="/images/instructors-team-1766161242172.png"
                  alt={selectedMember.name}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <button
                  onClick={() => setSelectedMember(null)}
                  className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
                >
                  ✕
                </button>
                <div className="absolute bottom-6 left-6">
                  <h3 className="text-3xl font-bold text-white mb-2">{selectedMember.name}</h3>
                  <p className="text-primary-200 text-lg font-semibold">{selectedMember.role}</p>
                </div>
              </div>
              
              <div className="p-8">
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-2">Specialty</h4>
                    <p className="text-slate-600">{selectedMember.specialty}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-2">Experience</h4>
                    <p className="text-slate-600">{selectedMember.experience}</p>
                  </div>
                </div>
                
                <div className="mb-6">
                  <h4 className="font-semibold text-slate-900 mb-3">About {selectedMember.name.split(' ')[0]}</h4>
                  <p className="text-slate-600 leading-relaxed">{selectedMember.bio}</p>
                </div>
                
                <div className="mb-6">
                  <h4 className="font-semibold text-slate-900 mb-3">Certifications</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedMember.certifications.map((cert, i) => (
                      <span
                        key={i}
                        className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm font-medium"
                      >
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>
                
                {selectedMember.instagram && (
                  <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl">
                    <Instagram className="w-5 h-5 text-primary-600" />
                    <span className="text-slate-700 font-medium">Follow on Instagram: {selectedMember.instagram}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}