# Nusa Brikket - Premium Charcoal Briquette Website

Website resmi Nusa Brikket, produsen dan eksportir arang brikket premium berkualitas tinggi dari Indonesia.

## 🚀 Tech Stack

- **Frontend**: React 18 + Vite
- **UI Framework**: Material-UI (MUI)
- **Styling**: CSS-in-JS dengan MUI System
- **Deployment**: Vercel

## 📦 Installation

1. Clone repository:
```bash
git clone <repository-url>
cd vanamei-main
```

2. Install dependencies:
```bash
npm install
```

3. Run development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

## 🌐 Deployment ke Vercel

### Cara 1: Deploy via Vercel Dashboard

1. Push kode ke GitHub/GitLab/Bitbucket
2. Buka [Vercel Dashboard](https://vercel.com/dashboard)
3. Klik "New Project"
4. Import repository dari Git
5. Vercel akan otomatis mendeteksi framework Vite
6. Klik "Deploy"

### Cara 2: Deploy via Vercel CLI

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Login ke Vercel:
```bash
vercel login
```

3. Deploy:
```bash
vercel
```

### Konfigurasi Build

Proyek ini sudah dikonfigurasi dengan:
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Framework**: Vite
- **Node Version**: 16+

## 🎨 Fitur

- ✅ Responsive design untuk desktop dan mobile
- ✅ Multi-language support (Indonesia/English)
- ✅ Modern UI dengan Material-UI
- ✅ Smooth scrolling navigation
- ✅ Contact form integration
- ✅ Product gallery
- ✅ SEO optimized

## 📁 Struktur Proyek

```
vanamei-main/
├── public/                 # Static assets
│   ├── image/             # Product images
│   └── logo.jpg           # Company logo
├── src/
│   ├── App.jsx            # Main React component
│   ├── main.jsx           # React entry point
│   └── index.css          # Global styles
├── index.html             # HTML template
├── package.json           # Dependencies
├── vite.config.js         # Vite configuration
├── vercel.json            # Vercel configuration
└── README.md              # This file
```

## 🔧 Konfigurasi

### Vite Config
- Optimized build dengan code splitting
- Manual chunks untuk vendor dan MUI
- Source maps disabled untuk production

### Vercel Config
- SPA routing dengan fallback ke index.html
- Cache headers untuk static assets
- Automatic framework detection

## 🚀 Performance

- Bundle size optimized dengan code splitting
- Lazy loading untuk images
- Compressed assets (gzip)
- CDN delivery via Vercel

## 📞 Support

Untuk pertanyaan atau dukungan teknis, hubungi:
- Email: mudaekportindoraya@gmail.com
- WhatsApp: +62 858 1199 2995

## 📄 License

MIT License - lihat file LICENSE untuk detail.