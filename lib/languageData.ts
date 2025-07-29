export type Language = 'id' | 'en'

export const languageData = {
  // Indonesian translations
  id: {
    nav: {
      home: 'Beranda',
      about: 'Tentang Kami',
      products: 'Produk Kami',
      gallery: 'Galeri',
      contact: 'Kontak'
    },
    hero: {
      title: 'Premium Vanamei Shrimp',
      subtitle: 'High-quality, sustainably farmed vanamei shrimp from Indonesia. Fresh, clean, and perfect for global markets. Premium taste, international standards.',
      exploreBtn: 'Jelajahi Produk Kami',
      contactBtn: 'Hubungi Kami'
    },
    about: {
      title: 'Tentang Muda Eksportindo Raya',
      description: 'Muda Eksportindo Raya adalah perusahaan ekspor terkemuka yang menghubungkan produk berkualitas Indonesia ke pasar global. Kami mengkhususkan diri dalam ekspor udang vanamei premium dengan standar internasional yang ketat dan kualitas terbaik.',
      description2: 'Produk unggulan kami mencakup udang vanamei segar dan olahan dengan berbagai ukuran dan grade, yang semuanya diproduksi dengan standar kualitas tertinggi. Kami menawarkan berbagai pilihan produk udang yang dirancang untuk memenuhi kebutuhan pelanggan, mulai dari rumah tangga hingga industri.',
      features: {
        feature1: {
          desc: 'Udang vanamei berkualitas premium dengan standar internasional, memastikan rasa optimal dan keamanan pangan.'
        },
        feature2: {
          desc: 'Dukungan dan kolaborasi dengan Platinum Pro, memastikan setiap tahap produksi hingga pengiriman dikelola secara profesional.'
        },
        feature3: {
          desc: 'Pengalaman luas dengan transaksi di 14 negara, memberikan kami wawasan global dalam memenuhi kebutuhan pelanggan.'
        },
        feature4: {
          desc: 'Beragam pilihan produk udang yang dirancang untuk berbagai keperluan, dari penggunaan rumah tangga hingga kebutuhan industri.'
        },
        feature5: {
          desc: 'Fokus pada keberlanjutan dengan praktik budidaya yang ramah lingkungan, mendukung upaya pelestarian alam.'
        },
        feature6: {
          desc: 'Proses produksi yang diawasi secara ketat dengan kontrol kualitas (QC) yang terjamin, memberikan kepercayaan dan kepuasan bagi pelanggan.'
        }
      }
    },
    products: {
      title: 'Produk Udang Vanamei',
      subtitle: 'Udang vanamei premium yang dibuat untuk pasar internasional'
    },
    gallery: {
      title: 'Galeri',
      subtitle: 'Proses budidaya, pengolahan, dan operasi ekspor udang kami'
    },
    contact: {
      title: 'Hubungi Kami',
      subtitle: 'Siap untuk ekspor? Mari diskusikan kebutuhan ekspor Anda',
      form: {
        name: 'Nama Lengkap',
        email: 'Email',
        phone: 'Nomor Telepon',
        message: 'Pesan',
        send: 'Kirim Pesan'
      }
    }
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About Us',
      products: 'Our Products',
      gallery: 'Gallery',
      contact: 'Contact'
    },
    hero: {
      title: 'Premium Vanamei Shrimp',
      subtitle: 'High-quality, sustainably farmed vannamei shrimp from Indonesia. Fresh, clean, and perfect for global markets. Premium taste, international standards.',
      exploreBtn: 'Explore Our Products',
      contactBtn: 'Get In Touch'
    },
    about: {
      title: 'About Muda Eksportindo Raya',
      description: 'Muda Eksportindo Raya is a leading export company that connects quality Indonesian products to global markets. We specialize in premium vannamei shrimp exports with strict international standards and best quality.',
      description2: 'Our flagship products include fresh and processed vannamei shrimp with various sizes and grades, all produced to the highest quality standards. We offer a variety of shrimp products designed to meet customer needs, from household to industrial use.',
      features: {
        feature1: {
          desc: 'Premium quality vannamei shrimp with international standards, ensuring optimal taste and food safety.'
        },
        feature2: {
          desc: 'Support and collaboration with Platinum Pro, ensuring every stage from production to delivery is managed professionally.'
        },
        feature3: {
          desc: 'Extensive experience with transactions in 14 countries, providing us with global insight in meeting customer needs.'
        },
        feature4: {
          desc: 'Diverse shrimp product options designed for various purposes, from household use to industrial needs.'
        },
        feature5: {
          desc: 'Focus on sustainability with environmentally friendly farming practices, supporting nature conservation efforts.'
        },
        feature6: {
          desc: 'Production process strictly supervised with guaranteed quality control (QC), providing trust and satisfaction to customers.'
        }
      }
    },
    products: {
      title: 'Vanamei Shrimp Products',
      subtitle: 'Premium vannamei shrimp crafted for international markets'
    },
    gallery: {
      title: 'Gallery',
      subtitle: 'Our production process, packaging, and export operations'
    },
    contact: {
      title: 'Contact Us',
      subtitle: 'Ready to export? Let\'s discuss your export needs',
      form: {
        name: 'Full Name',
        email: 'Email',
        phone: 'Phone Number',
        message: 'Message',
        send: 'Send Message'
      }
    }
  }
} as const 