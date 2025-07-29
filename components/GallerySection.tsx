'use client'

import { Fish, Package, Ship } from 'lucide-react'
import { languageData, Language } from '@/lib/languageData'

interface GallerySectionProps {
  currentLanguage: Language
}

export default function GallerySection({ currentLanguage }: GallerySectionProps) {
  const galleryItems = [
    {
      icon: Fish,
      title: 'Shrimp Farming',
      description: 'Sustainable aquaculture practices ensuring premium quality shrimp production.'
    },
    {
      icon: Package,
      title: 'Processing & Packaging',
      description: 'State-of-the-art processing facilities maintaining international quality standards.'
    },
    {
      icon: Ship,
      title: 'Export Operations',
      description: 'Efficient logistics and export operations to global markets.'
    }
  ]

  return (
    <section id="gallery" className="py-16 bg-white">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-primary mb-6 tracking-tight">
            {languageData[currentLanguage].gallery.title}
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-6xl mx-auto font-medium">
            {languageData[currentLanguage].gallery.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {galleryItems.map((item, index) => (
            <div key={index} className="text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <item.icon className="w-10 h-10 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{item.title}</h3>
              <p className="text-gray-600 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a href="#contact" className="inline-block px-8 py-4 bg-blue-600 text-white font-bold rounded-lg shadow-lg hover:bg-blue-700 transition-colors text-lg">
            View More
          </a>
        </div>
      </div>
    </section>
  )
} 