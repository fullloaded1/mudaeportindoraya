# 🏠 Nusa Brikket - Static HTML Website

## 📋 **Overview**
Website statis untuk Nusa Brikket menggunakan **Vanilla JavaScript** dan **Tailwind CSS**. Sistem pergantian bahasa yang robust dengan debugging detail.

## 🚀 **Cara Menjalankan**

### **Opsi 1: Menggunakan Vite Dev Server**
```bash
npm run dev
# Buka http://localhost:8081/
```

### **Opsi 2: Menggunakan Server Sederhana**
```bash
# Python
python -m http.server 8000
# Buka http://localhost:8000/

# Node.js
npx serve .
# Buka http://localhost:3000/
```

### **Opsi 3: Buka Langsung di Browser**
```
Buka file index.html langsung di browser
```

## 📁 **Struktur File**

```
vanamei-main/
├── index.html              ← Halaman utama (Static HTML)
├── language-toggle.js      ← Sistem pergantian bahasa
├── test-static.html        ← Halaman test
├── public/
│   └── image/              ← Gambar produk
├── src/                    ← React components (tidak digunakan)
└── README-STATIC-HTML.md   ← Dokumentasi ini
```

## 🌍 **Sistem Pergantian Bahasa**

### **Fitur Utama:**
- ✅ **Dual Language Support** (Indonesia/English)
- ✅ **LocalStorage Persistence** (mengingat pilihan user)
- ✅ **Detailed Debugging** dengan console logs
- ✅ **Visual Feedback** dengan popup notification
- ✅ **Mobile Responsive** language toggle

### **Cara Kerja:**
1. **Klik flag** 🇮🇩 atau 🇺🇸 di navbar
2. **Sistem otomatis** mengupdate semua elemen
3. **Console logs** menampilkan detail proses
4. **Popup notification** memberikan feedback visual

### **Elemen yang Diupdate:**
- 🧭 **Navigation** (Beranda, Tentang Kami, dll)
- 🏠 **Hero Section** (Judul, deskripsi, tombol)
- ℹ️ **About Section** (Judul, deskripsi, fitur cards)
- 📦 **Products Section** (Judul, produk items)
- 🖼️ **Gallery Section** (Judul, subtitle)
- 📞 **Contact Section** (Judul, form, placeholder)

## 🧪 **Testing**

### **Test Page:**
```
Buka test-static.html untuk test sistem pergantian bahasa
```

### **Cara Test:**
1. **Buka Developer Tools** (F12)
2. **Pilih tab Console**
3. **Klik flag** untuk ganti bahasa
4. **Lihat console logs** dengan emoji
5. **Perhatikan popup notification**

### **Expected Console Output:**
```
🏠 === DOM LOADED - INITIALIZING LANGUAGE SYSTEM ===
💾 Current language from localStorage: id
🔍 Found navigation links: 5
🔍 Hero elements found: {title: "✅ Found", subtitle: "✅ Found", description: "✅ Found"}
✅ Updated nav-home: Beranda
✅ Updated hero-title: Nusa Brikket
🎉 === LANGUAGE UPDATE COMPLETED: 25 elements updated ===
```

## 🎨 **Styling**

### **Framework:**
- **Tailwind CSS** untuk styling
- **Remix Icons** untuk icons
- **Montserrat Font** untuk typography

### **Color Scheme:**
- **Primary:** `#1e293b` (Dark Blue)
- **Secondary:** `#3b82f6` (Blue)
- **Accent:** `#f59e0b` (Orange)

## 📱 **Responsive Design**

### **Breakpoints:**
- **Mobile:** < 768px
- **Tablet:** 768px - 1024px
- **Desktop:** > 1024px

### **Features:**
- ✅ **Mobile Menu** dengan hamburger icon
- ✅ **Responsive Grid** untuk gallery dan products
- ✅ **Touch-friendly** language toggle
- ✅ **Optimized images** untuk mobile

## 🔧 **Customization**

### **Menambah Bahasa Baru:**
1. Edit `language-toggle.js`
2. Tambah translations di object `translations`
3. Update `updateAllContent()` function

### **Menambah Elemen Baru:**
1. Tambah `id` di HTML element
2. Tambah translation di `language-toggle.js`
3. Update `updateAllContent()` function

### **Mengubah Styling:**
1. Edit CSS di `<style>` tag di `index.html`
2. Atau tambah custom CSS file
3. Update Tailwind config jika perlu

## 🐛 **Troubleshooting**

### **Language Toggle Tidak Berfungsi:**
1. **Check Console** untuk error messages
2. **Verify** `language-toggle.js` loaded
3. **Check** element IDs match translations
4. **Clear localStorage** dan refresh

### **Elemen Tidak Berubah:**
1. **Check element ID** di HTML
2. **Verify translation key** di JavaScript
3. **Check console logs** untuk "Element not found"
4. **Ensure** element exists in DOM

### **Mobile Issues:**
1. **Check viewport meta tag**
2. **Verify responsive classes**
3. **Test** di device berbeda
4. **Check** touch events

## 📊 **Performance**

### **Optimizations:**
- ✅ **Minified CSS** (Tailwind CDN)
- ✅ **Optimized images** (WebP format)
- ✅ **Lazy loading** untuk images
- ✅ **Efficient DOM queries**

### **Loading Speed:**
- **First Load:** ~2-3 seconds
- **Language Switch:** ~100ms
- **Image Loading:** Progressive

## 🔒 **Browser Support**

### **Supported:**
- ✅ **Chrome** 80+
- ✅ **Firefox** 75+
- ✅ **Safari** 13+
- ✅ **Edge** 80+

### **Features:**
- ✅ **ES6+ JavaScript**
- ✅ **CSS Grid & Flexbox**
- ✅ **LocalStorage API**
- ✅ **Modern CSS Features**

## 📝 **Maintenance**

### **Regular Tasks:**
1. **Update translations** jika ada konten baru
2. **Check console logs** untuk errors
3. **Test** di browser berbeda
4. **Optimize images** jika perlu

### **Backup:**
- **Version control** dengan Git
- **Backup** file penting
- **Document** perubahan

## 🎯 **Next Steps**

### **Potential Improvements:**
- 🔄 **Add more languages** (Chinese, Arabic)
- 📊 **Analytics integration**
- 🔍 **SEO optimization**
- 🚀 **PWA features**
- 📧 **Contact form backend**

---

## 📞 **Support**

Jika ada masalah atau pertanyaan:
1. **Check console logs** terlebih dahulu
2. **Review** dokumentasi ini
3. **Test** di browser berbeda
4. **Contact** developer jika perlu

---

**🎉 Sistem Static HTML siap digunakan!**

