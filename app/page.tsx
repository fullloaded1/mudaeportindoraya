'use client'

import { useState, useEffect } from 'react'
import Navbar from '@/components/Navbar'
import HeroSection from '@/components/HeroSection'
import AboutSection from '@/components/AboutSection'
import ProductsSection from '@/components/ProductsSection'
import GallerySection from '@/components/GallerySection'
import ContactSection from '@/components/ContactSection'
import Footer from '@/components/Footer'
import { Language } from '@/lib/languageData'

export default function Home() {
  const [currentLanguage, setCurrentLanguage] = useState<Language>('id')

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') as Language
    if (savedLanguage && (savedLanguage === 'id' || savedLanguage === 'en')) {
      setCurrentLanguage(savedLanguage)
    }
  }, [])

  const toggleLanguage = () => {
    const newLanguage: Language = currentLanguage === 'id' ? 'en' : 'id'
    setCurrentLanguage(newLanguage)
    localStorage.setItem('language', newLanguage)
  }

  return (
    <main className="min-h-screen">
      <Navbar currentLanguage={currentLanguage} onLanguageToggle={toggleLanguage} />
      <HeroSection currentLanguage={currentLanguage} />
      <AboutSection currentLanguage={currentLanguage} />
      <ProductsSection currentLanguage={currentLanguage} />
      <GallerySection currentLanguage={currentLanguage} />
      <ContactSection currentLanguage={currentLanguage} />
      <Footer currentLanguage={currentLanguage} />
    </main>
  )
} 