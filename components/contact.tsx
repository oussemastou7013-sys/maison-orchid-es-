'use client'

import { useState } from 'react'
import { Mail, Phone, MapPin, Clock } from 'lucide-react'

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Create WhatsApp message
    const message = `Hello! I'm interested in booking an appointment. Name: ${formData.name}, Email: ${formData.email}, Phone: ${formData.phone}, Service: ${formData.service}, Message: ${formData.message}`
    const whatsappUrl = `https://wa.me/21629022771?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
    setFormData({ name: '', email: '', phone: '', service: '', message: '' })
  }

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-serif font-light text-foreground mb-4">
            Get in Touch
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Ready to experience luxury? Contact us to book your appointment
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div className="bg-secondary/30 p-8 rounded-lg">
              <h3 className="text-2xl font-serif font-light text-foreground mb-8">
                Contact Information
              </h3>

              <div className="space-y-6">
                {/* Phone */}
                <a
                  href="tel:+21629022771"
                  className="flex items-start space-x-4 group"
                >
                  <Phone className="w-6 h-6 text-primary mt-1 group-hover:text-accent transition-colors" />
                  <div>
                    <p className="font-semibold text-foreground">Call Us</p>
                    <p className="text-foreground/70">+216 29 022 771</p>
                  </div>
                </a>

                {/* Email */}
                <a
                  href="mailto:info@maisonorchidee.com"
                  className="flex items-start space-x-4 group"
                >
                  <Mail className="w-6 h-6 text-primary mt-1 group-hover:text-accent transition-colors" />
                  <div>
                    <p className="font-semibold text-foreground">Email Us</p>
                    <p className="text-foreground/70">info@maisonorchidee.com</p>
                  </div>
                </a>

                {/* Location */}
                <div className="flex items-start space-x-4">
                  <MapPin className="w-6 h-6 text-primary mt-1" />
                  <div>
                    <p className="font-semibold text-foreground">Visit Us</p>
                    <p className="text-foreground/70">La Corniche, Bizerte 7000, Tunisia</p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start space-x-4">
                  <Clock className="w-6 h-6 text-primary mt-1" />
                  <div>
                    <p className="font-semibold text-foreground">Business Hours</p>
                    <p className="text-foreground/70">Daily</p>
                    <p className="text-foreground/70">9:00 AM - 6:00 PM</p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-8 pt-8 border-t border-border">
                <p className="font-semibold text-foreground mb-4">Follow Us</p>
                <div className="flex space-x-4">
                  <a
                    href="https://www.instagram.com/maison.orchidee.by.foussoun?igsh=bWNtNWhpZmVrZHU1"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:text-accent transition-colors"
                  >
                    <span className="sr-only">Instagram</span>
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.07 1.645.07 4.849 0 3.205-.012 3.584-.07 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073z" />
                    </svg>
                  </a>
                  <a
                    href="https://wa.me/21629022771"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:text-accent transition-colors"
                  >
                    <span className="sr-only">WhatsApp</span>
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-4.773 1.149c-.97.485-1.827 1.151-2.54 1.966-.715.814-1.289 1.778-1.698 2.77-.41.99-.614 2.02-.614 3.035 0 .97.157 1.95.463 2.873a10.04 10.04 0 001.335 2.626c.458.68.97 1.32 1.545 1.906.574.59 1.203 1.137 1.87 1.635.668.499 1.39.94 2.16 1.32a10.05 10.05 0 003.25 1.152c.96.227 1.95.348 2.94.269 2.822-.222 5.368-1.409 7.326-3.36 1.958-1.953 3.177-4.429 3.43-7.276.08-1.036.091-2.088.03-3.128C21.888 8.27 20.609 5.61 18.6 3.607c-1.914-1.91-4.395-3.087-7.035-3.35A10.02 10.02 0 0012 2c-1.066 0-2.11.146-3.12.426z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="space-y-6 bg-secondary/30 p-8 rounded-lg">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                Full Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 bg-background border border-border rounded-md text-foreground placeholder-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                placeholder="Your name"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 bg-background border border-border rounded-md text-foreground placeholder-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 bg-background border border-border rounded-md text-foreground placeholder-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                placeholder="+971 50 XXX XXXX"
              />
            </div>

            <div>
              <label htmlFor="service" className="block text-sm font-medium text-foreground mb-2">
                Service of Interest
              </label>
              <select
                id="service"
                name="service"
                value={formData.service}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 bg-background border border-border rounded-md text-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-all"
              >
                <option value="">Select a service</option>
                <option value="Hair Services">Hair Services</option>
                <option value="Nails & Manicure">Nails & Manicure</option>
                <option value="Facials & Skincare">Facials & Skincare</option>
                <option value="Massage Therapy">Massage Therapy</option>
                <option value="Body Treatments">Body Treatments</option>
                <option value="Waxing & Hair Removal">Waxing & Hair Removal</option>
                <option value="Wellness Consultations">Wellness Consultations</option>
              </select>
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-2 bg-background border border-border rounded-md text-foreground placeholder-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary transition-all resize-none"
                placeholder="Tell us about your preferences..."
              />
            </div>

            <button
              type="submit"
              className="w-full px-6 py-3 bg-primary text-primary-foreground rounded-md font-medium hover:bg-primary/90 transition-all hover:shadow-lg"
            >
              Send via WhatsApp
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
