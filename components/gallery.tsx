'use client'

import Image from 'next/image'

const galleryImages = [
  {
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1782913714236-zjtAGy6QMr3DavBp7GC2eixZSjX4Hj.jpg',
    alt: 'Reception area',
    span: 'md:col-span-2 md:row-span-2',
  },
  {
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1782913801130-WaZf83hV16Jzgn4eaZEhyYlF8ZD3Ve.jpg',
    alt: 'Lounge seating',
    span: 'md:col-span-2',
  },
  {
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1782913730523-OkuOdNONZJuhifheggZUYka6zhslal.jpg',
    alt: 'Treatment room',
    span: 'md:col-span-1 md:row-span-2',
  },
  {
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1782913505692-jpoYTHkV4qQRoGvJ1yuasQUFbj9iBn.jpg',
    alt: 'Hair salon section',
    span: 'md:col-span-2',
  },
  {
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1782913751473-vrlYHB9qLfogJB3BvslRqe88GuOBwC.jpg',
    alt: 'Storefront',
    span: 'md:col-span-1',
  },
]

export function Gallery() {
  return (
    <section id="gallery" className="py-20 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-serif font-light text-foreground mb-4">
            Our Sanctuary
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Step into our luxurious spaces designed for your comfort and well-being
          </p>
        </div>

        {/* Masonry Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[250px] md:auto-rows-[300px]">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className={`relative overflow-hidden rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 group cursor-pointer ${image.span}`}
            >
              <img
                src={image.url}
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <p className="text-white font-medium">{image.alt}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Instagram CTA */}
        <div className="mt-16 text-center">
          <p className="text-foreground/70 mb-4">Follow us for more inspiration</p>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 px-8 py-3 bg-primary text-primary-foreground rounded-md font-medium hover:bg-primary/90 transition-all hover:shadow-lg"
          >
            <span>Follow on Instagram</span>
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.07 1.645.07 4.849 0 3.205-.012 3.584-.07 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1 1 12.324 0 6.162 6.162 0 0 1-12.324 0zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm4.965-10.322a1.44 1.44 0 1 1 2.881.001 1.44 1.44 0 0 1-2.881-.001z" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
