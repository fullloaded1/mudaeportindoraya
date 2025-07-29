'use client'

import { languageData, Language } from '@/lib/languageData'

interface HeroSectionProps {
  currentLanguage: Language
}

export default function HeroSection({ currentLanguage }: HeroSectionProps) {
  return (
    <section id="home" className="relative w-full flex items-center justify-center h-[500px] bg-black overflow-hidden">
      <div className="absolute inset-0">
        <div className="w-full h-full bg-gradient-to-br from-blue-900 to-blue-600"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/80"></div>
      </div>
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 py-10 w-full max-w-6xl">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 text-white drop-shadow-lg tracking-tight">
          {languageData[currentLanguage].hero.title}
        </h1>
        <p className="text-lg md:text-xl text-gray-200 mb-8 drop-shadow-md font-medium leading-relaxed">
          {languageData[currentLanguage].hero.subtitle}
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <a href="#products" className="inline-block px-8 py-4 bg-[#2563EB] text-white font-bold rounded-lg shadow-lg hover:bg-blue-700 transition-colors text-lg md:text-xl">
            {languageData[currentLanguage].hero.exploreBtn}
          </a>
          <a href="#contact" className="inline-block px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-lg hover:bg-white hover:text-blue-900 transition-colors text-lg md:text-xl">
            {languageData[currentLanguage].hero.contactBtn}
          </a>
        </div>
      </div>
    </section>
  )
} 