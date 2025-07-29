'use client'

import { Check } from 'lucide-react'
import { languageData, Language } from '@/lib/languageData'

interface AboutSectionProps {
  currentLanguage: Language
}

export default function AboutSection({ currentLanguage }: AboutSectionProps) {
  const features = [
    languageData[currentLanguage].about.features.feature1.desc,
    languageData[currentLanguage].about.features.feature2.desc,
    languageData[currentLanguage].about.features.feature3.desc,
    languageData[currentLanguage].about.features.feature4.desc,
    languageData[currentLanguage].about.features.feature5.desc,
    languageData[currentLanguage].about.features.feature6.desc,
  ]

  return (
    <section id="about" className="py-16 bg-[#2196F3] text-white">
      <div className="px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-left mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-6 leading-tight tracking-tight">
            {languageData[currentLanguage].about.title}
          </h2>
          <p className="text-lg md:text-xl max-w-6xl leading-relaxed text-white font-medium mb-6">
            {languageData[currentLanguage].about.description}
          </p>
          <p className="text-lg md:text-xl max-w-6xl leading-relaxed text-white font-medium">
            {languageData[currentLanguage].about.description2}
          </p>
        </div>

        {/* Features Grid Section */}
        <div className="w-full max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <Check className="w-5 h-5 text-[#2196F3]" />
                </div>
                <div>
                  <p className="text-white text-lg leading-relaxed font-medium">
                    {feature}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
} 