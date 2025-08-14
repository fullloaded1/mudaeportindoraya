// Simple Language Toggle System - Clean Version
let currentLanguage = localStorage.getItem('language') || 'id';

// Language data
const translations = {
    id: {
        // Navigation
        'nav-home': 'Beranda',
        'nav-about': 'Tentang Kami', 
        'nav-products': 'Produk',
        'nav-gallery': 'Galeri',
        'nav-contact': 'Kontak',
        
        // Hero Section
        'hero-title': 'Nusa Brikket',
        'hero-subtitle': 'Mitra Ekspor Terpercaya dari Indonesia',
        'hero-description': 'Kami adalah produsen dan eksportir arang brikket premium berkualitas tinggi dari Indonesia. Dengan pengalaman lebih dari 10 tahun, kami telah melayani pasar global dengan produk terbaik.',
        'hero-explore-btn': 'Jelajahi Produk',
        'hero-contact-btn': 'Hubungi Kami',
        
        // About Section
        'about-title': 'Tentang Nusa Brikket',
        'about-description': 'Nusa Brikket adalah produsen dan eksportir arang brikket premium berkualitas tinggi yang berkomitmen untuk menyediakan produk terbaik bagi pelanggan kami di seluruh dunia. Dengan pengalaman ekspor ke lebih dari 20 negara, kami telah membangun reputasi sebagai mitra terpercaya dalam industri arang brikket.',
        'about-description-2': 'Produk unggulan kami mencakup berbagai jenis arang brikket seperti brikket kelapa, brikket tempurung kelapa, dan brikket kayu yang semuanya diproduksi dengan standar kualitas tertinggi. Kami menawarkan berbagai pilihan produk yang dirancang untuk memenuhi kebutuhan pelanggan, mulai dari rumah tangga hingga industri besar.',
        
        // Products Section
        'products-title': 'Produk Unggulan Kami',
        'products-subtitle': 'Arang Brikket Premium Berkualitas Tinggi',
        'product-1-title': 'Brikket Kelapa Premium',
        'product-1-desc': 'Brikket kelapa berkualitas tinggi dengan daya bakar optimal dan asap minimal',
        'product-2-title': 'Brikket Tempurung Kelapa',
        'product-2-desc': 'Brikket dari tempurung kelapa dengan pembakaran lama dan panas stabil',
        'product-3-title': 'Brikket Kayu Hardwood',
        'product-3-desc': 'Brikket kayu keras dengan daya tahan bakar tinggi dan ramah lingkungan',
        'product-4-title': 'Brikket Kelapa Umum',
        'product-4-desc': 'Brikket kelapa serbaguna dengan kualitas standar untuk berbagai kebutuhan',
        
        // Gallery Section
        'gallery-title': 'Galeri Produk',
        'gallery-subtitle': 'Lihat Kualitas Produk Kami',
        
        // Contact Section
        'contact-title': 'Hubungi Kami',
        'contact-subtitle': 'Siap Melayani Kebutuhan Anda',
        'contact-form-title': 'Kirim Pesan',
        'contact-name': 'Nama Lengkap',
        'contact-email': 'Email',
        'contact-phone': 'Telepon',
        'contact-company': 'Perusahaan',
        'contact-message': 'Pesan',
        'contact-submit': 'Kirim Pesan via WhatsApp',
        
        // Feature Cards
        'feature-1': 'Produk berkualitas tinggi dengan standar internasional, memastikan performa optimal dan rasa yang konsisten untuk setiap pengiriman.',
        'feature-2': 'Dukungan dan kolaborasi dengan mitra terpercaya, memastikan setiap tahap produksi hingga pengiriman dikelola secara profesional.',
        'feature-3': 'Pengalaman luas dengan transaksi di lebih dari 20 negara, memberikan kami wawasan global dalam memenuhi kebutuhan pelanggan internasional.',
        'feature-4': 'Beragam pilihan produk udang vanamei yang dirancang untuk berbagai keperluan, dari restoran premium hingga kebutuhan industri pengolahan.',
        'feature-5': 'Fokus pada keberlanjutan dengan praktik budidaya yang ramah lingkungan, mendukung upaya pelestarian ekosistem laut.',
        'feature-6': 'Proses produksi yang diawasi secara ketat dengan kontrol kualitas (QC) yang terjamin, memberikan kepercayaan dan kepuasan bagi pelanggan.'
    },
    en: {
        // Navigation
        'nav-home': 'Home',
        'nav-about': 'About Us',
        'nav-products': 'Products',
        'nav-gallery': 'Gallery',
        'nav-contact': 'Contact',
        
        // Hero Section
        'hero-title': 'Nusa Brikket',
        'hero-subtitle': 'Your Trusted Export Partner from Indonesia',
        'hero-description': 'We are premium quality charcoal briquette producers and exporters from Indonesia. With over 10 years of experience, we have been serving the global market with the best products.',
        'hero-explore-btn': 'Explore Products',
        'hero-contact-btn': 'Contact Us',
        
        // About Section
        'about-title': 'About Nusa Brikket',
        'about-description': 'Nusa Brikket is a premium quality charcoal briquette producer and exporter committed to providing the best products for our customers worldwide. With export experience to more than 20 countries, we have built a reputation as a trusted partner in the charcoal briquette industry.',
        'about-description-2': 'Our superior products include various types of charcoal briquettes such as coconut briquettes, coconut shell briquettes, and wood briquettes, all produced with the highest quality standards. We offer a variety of product choices designed to meet customer needs, from household to large industrial use.',
        
        // Products Section
        'products-title': 'Our Premium Products',
        'products-subtitle': 'High-Quality Premium Charcoal Briquettes',
        'product-1-title': 'Premium Coconut Briquettes',
        'product-1-desc': 'High-quality coconut briquettes with optimal burning power and minimal smoke',
        'product-2-title': 'Coconut Shell Briquettes',
        'product-2-desc': 'Briquettes from coconut shells with long burning time and stable heat',
        'product-3-title': 'Hardwood Briquettes',
        'product-3-desc': 'Hardwood briquettes with high burning resistance and environmentally friendly',
        'product-4-title': 'General Coconut Briquettes',
        'product-4-desc': 'Versatile coconut briquettes with standard quality for various needs',
        
        // Gallery Section
        'gallery-title': 'Product Gallery',
        'gallery-subtitle': 'See Our Product Quality',
        
        // Contact Section
        'contact-title': 'Contact Us',
        'contact-subtitle': 'Ready to Serve Your Needs',
        'contact-form-title': 'Send Message',
        'contact-name': 'Full Name',
        'contact-email': 'Email',
        'contact-phone': 'Phone',
        'contact-company': 'Company',
        'contact-message': 'Message',
        'contact-submit': 'Send Message via WhatsApp',
        
        // Feature Cards
        'feature-1': 'High-quality products with international standards, ensuring optimal performance and consistent taste for every shipment.',
        'feature-2': 'Support and collaboration with trusted partners, ensuring every stage from production to delivery is managed professionally.',
        'feature-3': 'Extensive experience with transactions in more than 20 countries, providing us with global insight in meeting international customer needs.',
        'feature-4': 'Diverse selection of vanamei shrimp products designed for various purposes, from premium restaurants to processing industry needs.',
        'feature-5': 'Focus on sustainability with environmentally friendly cultivation practices, supporting efforts to preserve marine ecosystems.',
        'feature-6': 'Production process strictly supervised with guaranteed quality control (QC), providing trust and satisfaction to customers.'
    }
};

// Function to update text content
function updateText(key, element) {
    if (element && translations[currentLanguage][key]) {
        element.textContent = translations[currentLanguage][key];
        return true;
    }
    return false;
}

// Function to update placeholder
function updatePlaceholder(key, element) {
    if (element && translations[currentLanguage][key]) {
        element.placeholder = translations[currentLanguage][key];
        return true;
    }
    return false;
}

// Function to update innerHTML
function updateInnerHTML(key, element) {
    if (element && translations[currentLanguage][key]) {
        element.innerHTML = `<i class="ri-whatsapp-line text-lg"></i> ${translations[currentLanguage][key]}`;
        return true;
    }
    return false;
}

// Main function to update all content
function updateAllContent() {
    let updateCount = 0;
    
    // Navigation
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === '#home' && updateText('nav-home', link)) updateCount++;
        if (href === '#about' && updateText('nav-about', link)) updateCount++;
        if (href === '#products' && updateText('nav-products', link)) updateCount++;
        if (href === '#gallery' && updateText('nav-gallery', link)) updateCount++;
        if (href === '#contact' && updateText('nav-contact', link)) updateCount++;
    });
    
    // Hero Section
    const heroTitle = document.querySelector('#home h1');
    const heroSubtitle = document.querySelector('#home h2');
    const heroDescription = document.querySelector('#home .max-w-2xl p');
    
    if (updateText('hero-title', heroTitle)) updateCount++;
    if (updateText('hero-subtitle', heroSubtitle)) updateCount++;
    if (updateText('hero-description', heroDescription)) updateCount++;
    
    // Hero buttons
    const exploreBtn = document.querySelector('#home .flex.flex-col button:first-of-type');
    const contactBtn = document.querySelector('#home .flex.flex-col button:last-of-type');
    
    if (exploreBtn) {
        exploreBtn.innerHTML = `<i class="ri-shopping-bag-3-line text-lg"></i> ${translations[currentLanguage]['hero-explore-btn']}`;
        updateCount++;
    }
    if (contactBtn) {
        contactBtn.innerHTML = `<i class="ri-contacts-line text-lg"></i> ${translations[currentLanguage]['hero-contact-btn']}`;
        updateCount++;
    }
    
    // About Section
    const aboutTitle = document.querySelector('#about-title');
    const aboutDescription = document.querySelector('#about-description');
    const aboutDescription2 = document.querySelector('#about-description-2');
    
    if (updateText('about-title', aboutTitle)) updateCount++;
    if (updateText('about-description', aboutDescription)) updateCount++;
    if (updateText('about-description-2', aboutDescription2)) updateCount++;
    
    // Products Section
    const productsTitle = document.querySelector('#products-title');
    const productsSubtitle = document.querySelector('#products-subtitle');
    
    if (updateText('products-title', productsTitle)) updateCount++;
    if (updateText('products-subtitle', productsSubtitle)) updateCount++;
    
    // Product items
    const productItems = document.querySelectorAll('#products .bg-white');
    for (let i = 0; i < Math.min(productItems.length, 4); i++) {
        const title = productItems[i].querySelector('h3');
        const desc = productItems[i].querySelector('p');
        
        if (title) {
            const icon = title.querySelector('i');
            const iconHTML = icon ? icon.outerHTML : '';
            title.innerHTML = `${iconHTML}${translations[currentLanguage][`product-${i+1}-title`]}`;
            updateCount++;
        }
        
        if (desc) {
            desc.textContent = translations[currentLanguage][`product-${i+1}-desc`];
            updateCount++;
        }
    }
    
    // Gallery Section
    const galleryTitle = document.querySelector('#gallery-title');
    const gallerySubtitle = document.querySelector('#gallery-subtitle');
    
    if (updateText('gallery-title', galleryTitle)) updateCount++;
    if (updateText('gallery-subtitle', gallerySubtitle)) updateCount++;
    
    // Contact Section
    const contactTitle = document.querySelector('#contact-title');
    const contactSubtitle = document.querySelector('#contact-subtitle');
    const contactFormTitle = document.querySelector('#contact-form-title');
    
    if (updateText('contact-title', contactTitle)) updateCount++;
    if (updateText('contact-subtitle', contactSubtitle)) updateCount++;
    if (updateText('contact-form-title', contactFormTitle)) updateCount++;
    
    // Contact form
    if (updatePlaceholder('contact-name', document.querySelector('#contact-name'))) updateCount++;
    if (updatePlaceholder('contact-email', document.querySelector('#contact-email'))) updateCount++;
    if (updatePlaceholder('contact-phone', document.querySelector('#contact-phone'))) updateCount++;
    if (updatePlaceholder('contact-company', document.querySelector('#contact-company'))) updateCount++;
    if (updatePlaceholder('contact-message', document.querySelector('#contact-message'))) updateCount++;
    if (updateInnerHTML('contact-submit', document.querySelector('#contact-submit'))) updateCount++;
    
    // Feature cards
    for (let i = 1; i <= 6; i++) {
        if (updateText(`feature-${i}`, document.querySelector(`#feature-${i}-desc`))) updateCount++;
    }
    
    return updateCount;
}

// Function to update language indicator
function updateLanguageIndicator() {
    const flagIndonesia = document.getElementById('flag-indonesia');
    const flagEnglish = document.getElementById('flag-english');
    const flagIndonesiaMobile = document.getElementById('flag-indonesia-mobile');
    const flagEnglishMobile = document.getElementById('flag-english-mobile');
    
    if (currentLanguage === 'id') {
        // Set Indonesian as active
        if (flagIndonesia) {
            flagIndonesia.className = 'flag-active text-2xl cursor-pointer hover:scale-110 transition-transform duration-200';
            flagIndonesia.title = 'Bahasa Indonesia (Aktif)';
        }
        if (flagEnglish) {
            flagEnglish.className = 'flag-inactive text-2xl cursor-pointer hover:scale-110 transition-transform duration-200';
            flagEnglish.title = 'English (Click to switch)';
        }
        if (flagIndonesiaMobile) {
            flagIndonesiaMobile.className = 'flag-active text-lg cursor-pointer';
        }
        if (flagEnglishMobile) {
            flagEnglishMobile.className = 'flag-inactive text-lg cursor-pointer';
        }
    } else {
        // Set English as active
        if (flagIndonesia) {
            flagIndonesia.className = 'flag-inactive text-2xl cursor-pointer hover:scale-110 transition-transform duration-200';
            flagIndonesia.title = 'Bahasa Indonesia (Click to switch)';
        }
        if (flagEnglish) {
            flagEnglish.className = 'flag-active text-2xl cursor-pointer hover:scale-110 transition-transform duration-200';
            flagEnglish.title = 'English (Active)';
        }
        if (flagIndonesiaMobile) {
            flagIndonesiaMobile.className = 'flag-inactive text-lg cursor-pointer';
        }
        if (flagEnglishMobile) {
            flagEnglishMobile.className = 'flag-active text-lg cursor-pointer';
        }
    }
}

// Main toggle function
function toggleLanguage() {
    // Toggle language
    currentLanguage = currentLanguage === 'id' ? 'en' : 'id';
    localStorage.setItem('language', currentLanguage);
    
    // Update content and indicator
    updateAllContent();
    updateLanguageIndicator();
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Update content and indicator
    updateAllContent();
    updateLanguageIndicator();
    
    // Add click event listeners
    const flagElements = [
        'flag-indonesia',
        'flag-english', 
        'flag-indonesia-mobile',
        'flag-english-mobile'
    ];
    
    flagElements.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.addEventListener('click', toggleLanguage);
        }
    });
}); 