'use client'

import { Scissors, Sparkles, Droplet, Heart, Wind, Flower2, Lightbulb } from 'lucide-react'

const services = [
  {
    icon: Scissors,
    title: 'Hair Services',
    description: 'Expert cuts, coloring, styling, and treatments for all hair types',
  },
  {
    icon: Sparkles,
    title: 'Nails & Manicure',
    description: 'Premium nail care, gel manicures, pedicures, and nail art',
  },
  {
    icon: Droplet,
    title: 'Facials & Skincare',
    description: 'Advanced facial treatments and personalized skincare solutions',
  },
  {
    icon: Heart,
    title: 'Massage Therapy',
    description: 'Relaxing and therapeutic massage treatments for muscle relief',
  },
  {
    icon: Wind,
    title: 'Body Treatments',
    description: 'Full body scrubs, wraps, and rejuvenating spa treatments',
  },
  {
    icon: Flower2,
    title: 'Waxing & Hair Removal',
    description: 'Professional waxing and advanced hair removal solutions',
  },
  {
    icon: Lightbulb,
    title: 'Wellness Consultations',
    description: 'Personalized beauty and wellness plans tailored to your needs',
  },
]

export function Services() {
  return (
    <section id="services" className="py-20 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-serif font-light text-foreground mb-4">
            Our Services
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Discover our comprehensive range of luxury beauty and wellness services
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={index}
                className="group bg-white p-8 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <div className="mb-4">
                  <Icon className="w-8 h-8 text-primary group-hover:text-accent transition-colors" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-foreground/70 leading-relaxed">
                  {service.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
