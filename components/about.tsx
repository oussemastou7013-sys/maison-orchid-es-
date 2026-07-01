'use client'

import { Check } from 'lucide-react'

const benefits = [
  'Expert therapists and beauticians with years of experience',
  'Premium products from renowned international brands',
  'Personalized treatments tailored to your needs',
  'Tranquil and luxurious ambiance for ultimate relaxation',
  'State-of-the-art facilities and equipment',
  'Competitive pricing with exceptional value',
  'Flexible scheduling to accommodate your lifestyle',
]

export function About() {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Image */}
          <div className="relative h-96 lg:h-full rounded-lg overflow-hidden shadow-lg">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: 'url(https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1782913730523-OkuOdNONZJuhifheggZUYka6zhslal.jpg)',
              }}
            />
          </div>

          {/* Right: Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl sm:text-5xl font-serif font-light text-foreground mb-6">
                Why Choose Us
              </h2>
              <p className="text-lg text-foreground/70 leading-relaxed mb-4">
                At Maison Orchidée, we believe that true beauty comes from within. Our mission is to provide you with world-class beauty and wellness services in a serene, luxurious environment.
              </p>
              <p className="text-lg text-foreground/70 leading-relaxed">
                With a team of passionate professionals and a commitment to excellence, we deliver results that exceed expectations.
              </p>
            </div>

            {/* Benefits List */}
            <div className="space-y-3">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground/80">{benefit}</span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <a
              href="https://wa.me/971506000000"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-3 bg-primary text-primary-foreground rounded-md font-medium hover:bg-primary/90 transition-all hover:shadow-lg"
            >
              Get Started Today
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
