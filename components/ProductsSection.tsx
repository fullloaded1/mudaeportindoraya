'use client'

import { Fish, Package, Circle } from 'lucide-react'
import { languageData, Language } from '@/lib/languageData'

interface ProductsSectionProps {
  currentLanguage: Language
}

export default function ProductsSection({ currentLanguage }: ProductsSectionProps) {
  const products = [
    {
      icon: Fish,
      title: 'Fresh Vanamei Shrimp',
      description: 'Premium quality fresh vannamei shrimp, carefully harvested and processed to maintain optimal freshness and taste.',
      features: ['Size: 30/40, 40/50, 50/60, 60/70', 'Grade: A+ Premium', 'Processing: HOSO, HLSO, PTO', 'Packaging: IQF, Block Frozen']
    },
    {
      icon: Package,
      title: 'Processed Shrimp Products',
      description: 'High-quality processed shrimp products including peeled, deveined, and value-added shrimp products for various culinary applications.',
      features: ['Peeled & Deveined', 'Tail-on, Tail-off', 'Butterfly Cut', 'Breaded & Battered']
    },
    {
      icon: Circle,
      title: 'Custom Specifications',
      description: 'Customized shrimp products tailored to meet specific customer requirements and international market standards.',
      features: ['Custom Sizing', 'Special Packaging', 'Private Labeling', 'Quality Certifications']
    }
  ]

  return (
    <section id="products" className="py-16 bg-gray-50">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-primary mb-6 tracking-tight">
            {languageData[currentLanguage].products.title}
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-6xl mx-auto font-medium">
            {languageData[currentLanguage].products.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {products.map((product, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <product.icon className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{product.title}</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">{product.description}</p>
              <ul className="space-y-2">
                {product.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                    <Circle className="w-3 h-3 text-blue-500 mr-2 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a href="#contact" className="inline-block px-8 py-4 bg-blue-600 text-white font-bold rounded-lg shadow-lg hover:bg-blue-700 transition-colors text-lg">
            Get Quote
          </a>
        </div>
      </div>
    </section>
  )
} 