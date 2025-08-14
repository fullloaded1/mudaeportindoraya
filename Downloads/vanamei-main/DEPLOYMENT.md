# 🚀 Panduan Deployment ke Vercel

## Masalah yang Sudah Diperbaiki

### ❌ Masalah Sebelumnya:
1. **Konflik antara Static HTML dan React**: File `index.html` berisi HTML statis lengkap, tetapi juga mencoba memuat React app
2. **Entry Point Tidak Jelas**: Vercel tidak tahu mana yang harus digunakan
3. **Struktur Proyek Campuran**: File statis dan React dalam satu proyek
4. **Path Asset Tidak Benar**: Gambar dan logo tidak ditemukan saat build

### ✅ Solusi yang Diterapkan:
1. **Konversi ke React App Murni**: Mengubah `index.html` menjadi entry point React yang bersih
2. **Struktur Proyek yang Jelas**: Semua konten website sekarang ada di dalam React component
3. **Asset Management yang Benar**: Semua gambar dipindahkan ke folder `public/`
4. **Konfigurasi Vercel**: File `vercel.json` untuk routing SPA

## 📋 Langkah-langkah Deployment

### 1. Persiapan Repository
```bash
# Pastikan semua file sudah di-commit
git add .
git commit -m "Fix Vercel deployment configuration"
git push origin main
```

### 2. Deploy ke Vercel

#### Opsi A: Via Vercel Dashboard (Recommended)
1. Buka [vercel.com](https://vercel.com)
2. Login dengan GitHub/GitLab/Bitbucket
3. Klik "New Project"
4. Import repository `vanamei-main`
5. Vercel akan otomatis mendeteksi:
   - **Framework**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
6. Klik "Deploy"

#### Opsi B: Via Vercel CLI
```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Follow prompts:
# - Set up and deploy? Y
# - Which scope? [your-account]
# - Link to existing project? N
# - What's your project's name? nusa-brikket
# - In which directory is your code located? ./
# - Want to override the settings? N
```

### 3. Verifikasi Deployment

Setelah deploy berhasil, cek:
- ✅ Website dapat diakses
- ✅ Gambar produk tampil dengan benar
- ✅ Navigasi berfungsi
- ✅ Responsive design
- ✅ Language toggle berfungsi

## 🔧 Konfigurasi File

### vercel.json
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ],
  "headers": [
    {
      "source": "/assets/(.*)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=31536000, immutable"
        }
      ]
    }
  ]
}
```

### package.json
```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "engines": {
    "node": ">=16.0.0"
  }
}
```

### vite.config.js
```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          mui: ['@mui/material', '@mui/icons-material', '@emotion/react', '@emotion/styled']
        }
      }
    }
  },
  base: '/',
  publicDir: 'public'
})
```

## 🐛 Troubleshooting

### Error: Build Failed
```bash
# Cek log build di Vercel dashboard
# Pastikan semua dependencies terinstall
npm install

# Test build lokal
npm run build
```

### Error: Images Not Found
```bash
# Pastikan gambar ada di folder public/
ls public/image/
ls public/logo.jpg

# Cek path di kode
# Harus: /image/filename.jpg
# Bukan: /public/image/filename.jpg
```

### Error: Routing Not Working
```bash
# Pastikan vercel.json ada dan benar
# Rewrites harus mengarah ke index.html
```

### Error: Node Version
```bash
# Pastikan Node.js >= 16
node --version

# Atau set di package.json
{
  "engines": {
    "node": ">=16.0.0"
  }
}
```

## 📊 Performance Optimization

### Bundle Size
- ✅ Code splitting dengan manual chunks
- ✅ Vendor dan MUI terpisah
- ✅ Source maps disabled untuk production

### Assets
- ✅ Images di folder public/ untuk CDN
- ✅ Cache headers untuk static assets
- ✅ Gzip compression otomatis

### Loading
- ✅ Lazy loading untuk images
- ✅ Optimized fonts loading
- ✅ Critical CSS inlined

## 🔄 Update Deployment

Untuk update website:
```bash
# Edit kode
# Commit changes
git add .
git commit -m "Update website content"
git push origin main

# Vercel akan otomatis redeploy
```

## 📞 Support

Jika masih ada masalah:
1. Cek [Vercel Documentation](https://vercel.com/docs)
2. Cek build logs di Vercel dashboard
3. Test build lokal dengan `npm run build`
4. Hubungi support: mudaekportindoraya@gmail.com

## ✅ Checklist Deployment

- [ ] Repository di-push ke Git
- [ ] `npm run build` berhasil di lokal
- [ ] Semua gambar ada di folder `public/`
- [ ] File `vercel.json` ada dan benar
- [ ] Deploy ke Vercel berhasil
- [ ] Website dapat diakses
- [ ] Semua fitur berfungsi
- [ ] Responsive design OK
- [ ] Performance test passed
