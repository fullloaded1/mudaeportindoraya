'use client'

import { useState } from 'react'
import { Menu, X, Globe, MessageCircle } from 'lucide-react'
import { languageData, Language } from '@/lib/languageData'

interface NavbarProps {
  currentLanguage: Language
  onLanguageToggle: () => void
}

export default function Navbar({ currentLanguage, onLanguageToggle }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <nav className="bg-white border-gray-200 dark:bg-gray-900 sticky top-0 z-50 shadow-sm">
      <div className="w-full max-w-7xl mx-auto flex flex-wrap items-center justify-between p-4">
        <a href="#home" className="flex items-center space-x-3 rtl:space-x-reverse">
          <div className="w-8 h-8 bg-secondary rounded-lg flex items-center justify-center">
            <Globe className="w-5 h-5 text-white" />
          </div>
          <span className="self-center text-[24px] font-semibold whitespace-nowrap dark:text-white text-primary">
            Muda Eksportindo Raya
          </span>
        </a>
        
        <button
          onClick={toggleMenu}
          className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
        >
          <span className="sr-only">Open main menu</span>
          {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
        
        <div className={`${isMenuOpen ? 'block' : 'hidden'} w-full md:block md:w-auto`}>
          <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 border border-gray-100 rounded-lg bg-gray-50 md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 md:bg-white dark:bg-gray-800 md:dark:bg-gray-900 dark:border-gray-700">
            <li>
              <a href="#home" className="block py-2 px-3 text-white bg-secondary rounded-sm md:bg-transparent md:text-secondary md:p-0 dark:text-white md:dark:text-secondary" aria-current="page">
                {languageData[currentLanguage].nav.home}
              </a>
            </li>
            <li>
              <a href="#about" className="block py-2 px-3 text-gray-900 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-secondary md:p-0 dark:text-white md:dark:hover:text-secondary dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent">
                {languageData[currentLanguage].nav.about}
              </a>
            </li>
            <li>
              <a href="#products" className="block py-2 px-3 text-gray-900 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-secondary md:p-0 dark:text-white md:dark:hover:text-secondary dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent">
                {languageData[currentLanguage].nav.products}
              </a>
            </li>
            <li>
              <a href="#gallery" className="block py-2 px-3 text-gray-900 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-secondary md:p-0 dark:text-white md:dark:hover:text-secondary dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent">
                {languageData[currentLanguage].nav.gallery}
              </a>
            </li>
            <li>
              <a href="#contact" className="block py-2 px-3 text-gray-900 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-secondary md:p-0 dark:text-white md:dark:hover:text-secondary dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent">
                {languageData[currentLanguage].nav.contact}
              </a>
            </li>
            <li>
              <button
                onClick={onLanguageToggle}
                className="block py-2 px-3 text-gray-900 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-secondary md:p-0 dark:text-white md:dark:hover:text-secondary dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent"
              >
                <Globe className="w-4 h-4 inline mr-1" />
                {currentLanguage === 'id' ? 'EN' : 'ID'}
              </button>
            </li>
            <li>
              <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer" className="block py-2 px-3 text-gray-900 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-secondary md:p-0 dark:text-white md:dark:hover:text-secondary dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent">
                <MessageCircle className="w-4 h-4 inline mr-1" />
                WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
} 