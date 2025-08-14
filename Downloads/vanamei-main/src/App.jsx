import React, { useState, useEffect } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { CssBaseline, Box, Typography, Button, Card, CardContent, Grid, Container, AppBar, Toolbar, IconButton, Drawer, List, ListItem, ListItemText, useMediaQuery } from '@mui/material';
import { Menu as MenuIcon, Phone, Email, LocationOn, WhatsApp } from '@mui/icons-material';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1e293b',
    },
    secondary: {
      main: '#3b82f6',
    },
    accent: {
      main: '#f59e0b',
    },
  },
  typography: {
    fontFamily: 'Montserrat, sans-serif',
  },
});

function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState('id');
  const isMobile = useMediaQuery('(max-width:768px)');

  const languageData = {
    id: {
      nav: {
        home: 'Beranda',
        about: 'Tentang Kami',
        products: 'Produk',
        gallery: 'Galeri',
        contact: 'Kontak'
      },
      hero: {
        title: 'Nusa Brikket',
        subtitle: 'Mitra Ekspor Terpercaya dari Indonesia',
        description: 'Kami adalah produsen dan eksportir arang brikket premium berkualitas tinggi dari Indonesia. Dengan pengalaman lebih dari 10 tahun, kami telah melayani pasar global dengan produk terbaik.',
        exploreBtn: 'Jelajahi Produk',
        contactBtn: 'Hubungi Kami'
      },
      about: {
        title: 'Tentang Nusa Brikket',
        description: 'Nusa Brikket adalah produsen dan eksportir arang brikket premium berkualitas tinggi yang berkomitmen untuk menyediakan produk terbaik bagi pelanggan kami di seluruh dunia.',
        description2: 'Produk unggulan kami mencakup berbagai jenis arang brikket seperti brikket kelapa, brikket tempurung kelapa, dan brikket kayu yang semuanya diproduksi dengan standar kualitas tertinggi.'
      },
      products: {
        title: 'Produk Unggulan Kami',
        subtitle: 'Arang Brikket Premium Berkualitas Tinggi'
      },
      gallery: {
        title: 'Galeri Produk',
        subtitle: 'Lihat Kualitas Produk Kami'
      },
      contact: {
        title: 'Hubungi Kami',
        subtitle: 'Siap Melayani Kebutuhan Anda',
        formTitle: 'Kirim Pesan',
        name: 'Nama Lengkap',
        email: 'Email',
        phone: 'Telepon',
        company: 'Perusahaan',
        message: 'Pesan',
        submit: 'Kirim Pesan via WhatsApp'
      }
    },
    en: {
      nav: {
        home: 'Home',
        about: 'About',
        products: 'Products',
        gallery: 'Gallery',
        contact: 'Contact'
      },
      hero: {
        title: 'Nusa Brikket',
        subtitle: 'Trusted Export Partner from Indonesia',
        description: 'We are a premium quality charcoal briquette producer and exporter from Indonesia. With over 10 years of experience, we have served the global market with the best products.',
        exploreBtn: 'Explore Products',
        contactBtn: 'Contact Us'
      },
      about: {
        title: 'About Nusa Brikket',
        description: 'Nusa Brikket is a premium quality charcoal briquette producer and exporter committed to providing the best products for our customers worldwide.',
        description2: 'Our flagship products include various types of charcoal briquettes such as coconut briquettes, coconut shell briquettes, and wood briquettes, all produced with the highest quality standards.'
      },
      products: {
        title: 'Our Featured Products',
        subtitle: 'Premium Quality Charcoal Briquettes'
      },
      gallery: {
        title: 'Product Gallery',
        subtitle: 'See Our Product Quality'
      },
      contact: {
        title: 'Contact Us',
        subtitle: 'Ready to Serve Your Needs',
        formTitle: 'Send Message',
        name: 'Full Name',
        email: 'Email',
        phone: 'Phone',
        company: 'Company',
        message: 'Message',
        submit: 'Send Message via WhatsApp'
      }
    }
  };

  const t = languageData[currentLanguage];

  const toggleLanguage = () => {
    setCurrentLanguage(currentLanguage === 'id' ? 'en' : 'id');
  };

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileOpen(false);
  };

  const navItems = [
    { id: 'home', label: t.nav.home },
    { id: 'about', label: t.nav.about },
    { id: 'products', label: t.nav.products },
    { id: 'gallery', label: t.nav.gallery },
    { id: 'contact', label: t.nav.contact }
  ];

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      
      {/* Navigation */}
      <AppBar position="fixed" sx={{ backgroundColor: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(10px)', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}>
        <Toolbar>
          <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
                         <img src="/logo.jpg" alt="Nusa Brikket" style={{ height: 56, width: 56, borderRadius: '50%', marginRight: 16 }} />
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700, background: 'linear-gradient(45deg, #1e293b, #3b82f6)', backgroundClip: 'text', WebkitBackgroundClip: 'text', color: 'transparent' }}>
                Nusa Brikket
              </Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 500 }}>
                Premium Charcoal
              </Typography>
            </Box>
          </Box>

          {/* Desktop Navigation */}
          <Box sx={{ display: { xs: 'none', lg: 'flex' }, alignItems: 'center', gap: 1 }}>
            {navItems.map((item) => (
              <Button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                sx={{
                  color: 'primary.main',
                  '&:hover': {
                    backgroundColor: 'primary.main',
                    color: 'white'
                  }
                }}
              >
                {item.label}
              </Button>
            ))}
            
            {/* Language Toggle */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, ml: 3, px: 2, py: 1, bgcolor: 'grey.50', borderRadius: 2, border: '1px solid', borderColor: 'grey.200' }}>
              <Typography
                onClick={toggleLanguage}
                sx={{
                  cursor: 'pointer',
                  fontSize: '1.5rem',
                  opacity: currentLanguage === 'id' ? 1 : 0.5,
                  filter: currentLanguage === 'id' ? 'none' : 'grayscale(50%)',
                  '&:hover': { transform: 'scale(1.1)' }
                }}
              >
                🇮🇩
              </Typography>
              <Box sx={{ width: 1, height: 16, bgcolor: 'grey.300' }} />
              <Typography
                onClick={toggleLanguage}
                sx={{
                  cursor: 'pointer',
                  fontSize: '1.5rem',
                  opacity: currentLanguage === 'en' ? 1 : 0.5,
                  filter: currentLanguage === 'en' ? 'none' : 'grayscale(50%)',
                  '&:hover': { transform: 'scale(1.1)' }
                }}
              >
                🇺🇸
              </Typography>
            </Box>

            <Button
              variant="contained"
              startIcon={<Phone />}
              sx={{
                ml: 2,
                background: 'linear-gradient(45deg, #1e293b, #3b82f6)',
                '&:hover': {
                  background: 'linear-gradient(45deg, #334155, #2563eb)'
                }
              }}
            >
              {t.nav.contact}
            </Button>
          </Box>

          {/* Mobile Menu Button */}
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ display: { lg: 'none' } }}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', lg: 'none' },
          '& .MuiDrawer-paper': { boxSizing: 'border-box', width: 280 }
        }}
      >
        <Box sx={{ p: 2 }}>
          <List>
            {navItems.map((item) => (
              <ListItem key={item.id} onClick={() => scrollToSection(item.id)}>
                <ListItemText primary={item.label} />
              </ListItem>
            ))}
          </List>
          
          {/* Mobile Language Toggle */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 2, px: 2, py: 1, bgcolor: 'grey.50', borderRadius: 2 }}>
            <Typography
              onClick={toggleLanguage}
              sx={{
                cursor: 'pointer',
                fontSize: '1.25rem',
                opacity: currentLanguage === 'id' ? 1 : 0.5
              }}
            >
              🇮🇩
            </Typography>
            <Typography
              onClick={toggleLanguage}
              sx={{
                cursor: 'pointer',
                fontSize: '1.25rem',
                opacity: currentLanguage === 'en' ? 1 : 0.5
              }}
            >
              🇺🇸
            </Typography>
          </Box>
        </Box>
      </Drawer>

      {/* Main Content */}
      <Box sx={{ pt: 8 }}>
        {/* Hero Section */}
        <Box
          id="home"
          sx={{
            minHeight: '75vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
                         background: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url("/image/pexels-shayne-spencer-105105-14887417.jpg")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            color: 'white',
            textAlign: 'center',
            px: 2
          }}
        >
          <Container maxWidth="md">
            <Typography variant="h2" sx={{ fontWeight: 700, mb: 2, textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>
              {t.hero.title}
            </Typography>
            <Typography variant="h5" sx={{ mb: 2, textShadow: '1px 1px 2px rgba(0,0,0,0.5)' }}>
              {t.hero.subtitle}
            </Typography>
            <Typography variant="body1" sx={{ mb: 4, maxWidth: 600, mx: 'auto', textShadow: '1px 1px 2px rgba(0,0,0,0.5)' }}>
              {t.hero.description}
            </Typography>
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Button
                variant="contained"
                size="large"
                sx={{
                  bgcolor: 'primary.main',
                  '&:hover': { bgcolor: 'primary.dark' }
                }}
              >
                {t.hero.exploreBtn}
              </Button>
              <Button
                variant="outlined"
                size="large"
                sx={{
                  color: 'white',
                  borderColor: 'white',
                  '&:hover': {
                    bgcolor: 'white',
                    color: 'primary.main'
                  }
                }}
              >
                {t.hero.contactBtn}
              </Button>
            </Box>
          </Container>
        </Box>

        {/* About Section */}
        <Box id="about" sx={{ py: 10, bgcolor: 'primary.main', color: 'white' }}>
          <Container maxWidth="lg">
            <Typography variant="h3" sx={{ textAlign: 'center', fontWeight: 700, mb: 4 }}>
              {t.about.title}
            </Typography>
            <Typography variant="body1" sx={{ textAlign: 'center', mb: 6, maxWidth: 800, mx: 'auto' }}>
              {t.about.description}
            </Typography>
            <Typography variant="body1" sx={{ textAlign: 'center', mb: 8, maxWidth: 800, mx: 'auto' }}>
              {t.about.description2}
            </Typography>
            
            <Grid container spacing={3}>
              {[
                { icon: '✓', text: 'Produk berkualitas tinggi dengan standar internasional' },
                { icon: '👥', text: 'Dukungan dan kolaborasi dengan mitra terpercaya' },
                { icon: '🌍', text: 'Pengalaman luas dengan transaksi di lebih dari 20 negara' },
                { icon: '📦', text: 'Beragam pilihan produk yang dirancang untuk berbagai keperluan' },
                { icon: '🌱', text: 'Fokus pada keberlanjutan dengan praktik yang ramah lingkungan' },
                { icon: '🛡️', text: 'Proses produksi yang diawasi secara ketat dengan kontrol kualitas' }
              ].map((feature, index) => (
                <Grid item xs={12} md={6} key={index}>
                  <Card sx={{ p: 3, height: '100%' }}>
                    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                      <Box sx={{ fontSize: '2rem' }}>{feature.icon}</Box>
                      <Typography variant="body1" sx={{ color: 'text.primary' }}>
                        {feature.text}
                      </Typography>
                    </Box>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Container>
        </Box>

        {/* Products Section */}
        <Box id="products" sx={{ py: 10 }}>
          <Container maxWidth="lg">
            <Typography variant="h3" sx={{ textAlign: 'center', fontWeight: 700, mb: 2, color: 'primary.main' }}>
              {t.products.title}
            </Typography>
            <Typography variant="h6" sx={{ textAlign: 'center', mb: 6, color: 'text.secondary' }}>
              {t.products.subtitle}
            </Typography>
            
            <Grid container spacing={4}>
              {[
                                 {
                   name: 'Brikket Kelapa Premium',
                   image: '/image/hexagonal.jpeg',
                   description: 'Brikket kelapa berkualitas tinggi dengan daya bakar optimal dan asap minimal',
                   specs: ['Kalori: 7000-7500 kcal/kg', 'Kemasan: 10kg, 20kg, 25kg', 'Sertifikasi: FSC, ISO 9001']
                 },
                 {
                   name: 'Brikket Tempurung Kelapa',
                   image: '/image/pillow.jpeg',
                   description: 'Brikket dari tempurung kelapa dengan pembakaran lama dan panas stabil',
                   specs: ['Kalori: 6500-7000 kcal/kg', 'Kemasan: 10kg, 20kg, 25kg', 'Sertifikasi: FSC, ISO 9001']
                 },
                 {
                   name: 'Brikket Kayu Hardwood',
                   image: '/image/finger.jpg',
                   description: 'Brikket kayu keras dengan daya tahan bakar tinggi dan ramah lingkungan',
                   specs: ['Kalori: 4500-5000 kcal/kg', 'Kemasan: 10kg, 20kg, 25kg', 'Sertifikasi: FSC, ISO 9001']
                 },
                 {
                   name: 'Brikket Kelapa Umum',
                   image: '/image/smn-coco-charcoal-briquettes.jpeg',
                   description: 'Brikket kelapa serbaguna dengan kualitas standar untuk berbagai kebutuhan',
                   specs: ['Kalori: 6000-6500 kcal/kg', 'Kemasan: 5kg, 10kg, 20kg', 'Sertifikasi: FSC, ISO 9001']
                 }
              ].map((product, index) => (
                <Grid item xs={12} sm={6} lg={3} key={index}>
                  <Card sx={{ p: 3, height: '100%', textAlign: 'center', '&:hover': { transform: 'translateY(-8px)', boxShadow: 4 } }}>
                    <img
                      src={product.image}
                      alt={product.name}
                      style={{ width: 128, height: 128, objectFit: 'cover', borderRadius: 8, marginBottom: 16 }}
                    />
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, color: 'primary.main' }}>
                      {product.name}
                    </Typography>
                    <Typography variant="body2" sx={{ mb: 3, color: 'text.secondary' }}>
                      {product.description}
                    </Typography>
                                       <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                     {product.specs.map((spec, specIndex) => (
                       <Box key={specIndex} sx={{ bgcolor: 'grey.100', p: 1, borderRadius: 1, fontSize: '0.875rem' }}>
                         {spec}
                       </Box>
                     ))}
                   </Box>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Container>
        </Box>

        {/* Gallery Section */}
        <Box id="gallery" sx={{ py: 10, bgcolor: 'grey.50' }}>
          <Container maxWidth="lg">
            <Typography variant="h3" sx={{ textAlign: 'center', fontWeight: 700, mb: 2, color: 'primary.main' }}>
              {t.gallery.title}
            </Typography>
            <Typography variant="h6" sx={{ textAlign: 'center', mb: 6, color: 'text.secondary' }}>
              {t.gallery.subtitle}
            </Typography>
            
            <Grid container spacing={3}>
              {[
                '/image/Arang-Briket.png',
                '/image/briket-arang-aktif-1.jpg',
                '/image/finger.jpg',
                '/image/hexagonal.jpeg',
                '/image/pillow.jpeg',
                '/image/smn-coco-charcoal-briquettes.jpeg'
              ].map((image, index) => (
                <Grid item xs={12} md={6} lg={4} key={index}>
                  <Card sx={{ overflow: 'hidden', '&:hover': { boxShadow: 4 } }}>
                    <img
                      src={image}
                      alt={`Gallery ${index + 1}`}
                      style={{ width: '100%', height: 256, objectFit: 'cover' }}
                    />
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Container>
        </Box>

        {/* Contact Section */}
        <Box id="contact" sx={{ py: 10 }}>
          <Container maxWidth="lg">
            <Typography variant="h3" sx={{ textAlign: 'center', fontWeight: 700, mb: 2, color: 'primary.main' }}>
              {t.contact.title}
            </Typography>
            <Typography variant="h6" sx={{ textAlign: 'center', mb: 6, color: 'text.secondary' }}>
              {t.contact.subtitle}
            </Typography>
            
            <Grid container spacing={6}>
              <Grid item xs={12} lg={6}>
                <Card sx={{ p: 4 }}>
                  <Typography variant="h5" sx={{ fontWeight: 600, mb: 4, color: 'primary.main' }}>
                    {t.contact.formTitle}
                  </Typography>
                                     <Box component="form" sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                     <Grid container spacing={2}>
                      <Grid item xs={12} md={6}>
                        <input
                          type="text"
                          placeholder={t.contact.name}
                          style={{
                            width: '100%',
                            padding: '12px 16px',
                            border: '1px solid #d1d5db',
                            borderRadius: 8,
                            fontSize: '1rem'
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <input
                          type="email"
                          placeholder={t.contact.email}
                          style={{
                            width: '100%',
                            padding: '12px 16px',
                            border: '1px solid #d1d5db',
                            borderRadius: 8,
                            fontSize: '1rem'
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <input
                          type="tel"
                          placeholder={t.contact.phone}
                          style={{
                            width: '100%',
                            padding: '12px 16px',
                            border: '1px solid #d1d5db',
                            borderRadius: 8,
                            fontSize: '1rem'
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <input
                          type="text"
                          placeholder={t.contact.company}
                          style={{
                            width: '100%',
                            padding: '12px 16px',
                            border: '1px solid #d1d5db',
                            borderRadius: 8,
                            fontSize: '1rem'
                          }}
                        />
                      </Grid>
                      <Grid item xs={12}>
                        <textarea
                          rows={4}
                          placeholder={t.contact.message}
                          style={{
                            width: '100%',
                            padding: '12px 16px',
                            border: '1px solid #d1d5db',
                            borderRadius: 8,
                            fontSize: '1rem',
                            resize: 'vertical'
                          }}
                        />
                      </Grid>
                      <Grid item xs={12}>
                        <Button
                          variant="contained"
                          fullWidth
                          size="large"
                          startIcon={<WhatsApp />}
                          sx={{
                            bgcolor: 'secondary.main',
                            '&:hover': { bgcolor: 'secondary.dark' }
                          }}
                        >
                          {t.contact.submit}
                        </Button>
                      </Grid>
                    </Grid>
                  </Box>
                </Card>
              </Grid>
              
              <Grid item xs={12} lg={6}>
                                 <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                   {[
                     { icon: <LocationOn />, title: 'Alamat', content: 'Jalan Keadilan Ujung Nomor 78' },
                     { icon: <Phone />, title: 'Telepon', content: '+62 858 1199 2995' },
                     { icon: <Email />, title: 'Email', content: 'mudaekportindoraya@gmail.com' }
                   ].map((info, index) => (
                     <Card key={index} sx={{ p: 3 }}>
                       <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                         <Box sx={{ color: 'secondary.main', mr: 2 }}>{info.icon}</Box>
                         <Typography variant="h6" sx={{ fontWeight: 600, color: 'primary.main' }}>
                           {info.title}
                         </Typography>
                       </Box>
                       <Typography variant="body1" sx={{ color: 'text.secondary' }}>
                         {info.content}
                       </Typography>
                     </Card>
                   ))}
                  
                  <Card sx={{ p: 3, bgcolor: 'success.main', color: 'white' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <WhatsApp sx={{ mr: 2 }} />
                      <Typography variant="h6" sx={{ fontWeight: 600 }}>
                        WhatsApp
                      </Typography>
                    </Box>
                    <Typography variant="body1" sx={{ mb: 2 }}>
                      +62 858 1199 2995
                    </Typography>
                    <Button
                      variant="contained"
                      sx={{
                        bgcolor: 'white',
                        color: 'success.main',
                        '&:hover': { bgcolor: 'grey.100' }
                      }}
                      startIcon={<WhatsApp />}
                    >
                      Chat WhatsApp
                    </Button>
                  </Card>
                </Box>
              </Grid>
            </Grid>
          </Container>
        </Box>

        {/* Footer */}
        <Box sx={{ bgcolor: 'primary.main', color: 'white', py: 4 }}>
          <Container maxWidth="lg">
            <Grid container spacing={4}>
              <Grid item xs={12} md={4}>
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                  Nusa Brikket
                </Typography>
                <Typography variant="body2" sx={{ mb: 2, color: 'grey.300' }}>
                  Produsen dan eksportir arang brikket premium berkualitas tinggi dari Indonesia.
                </Typography>
              </Grid>
              <Grid item xs={12} md={4}>
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                  Quick Links
                </Typography>
                                 <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                   {navItems.map((item) => (
                     <Typography
                       key={item.id}
                       variant="body2"
                       sx={{ color: 'grey.300', cursor: 'pointer', '&:hover': { color: 'white' } }}
                       onClick={() => scrollToSection(item.id)}
                     >
                       {item.label}
                     </Typography>
                   ))}
                 </Box>
              </Grid>
              <Grid item xs={12} md={4}>
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                  Contact Info
                </Typography>
                                 <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, color: 'grey.300' }}>
                   <Typography variant="body2">Jalan Keadilan Ujung Nomor 78</Typography>
                   <Typography variant="body2">Phone: +62 858 1199 2995</Typography>
                   <Typography variant="body2">Email: mudaekportindoraya@gmail.com</Typography>
                   <Typography variant="body2">WhatsApp: +62 858 1199 2995</Typography>
                 </Box>
              </Grid>
            </Grid>
            
            <Box sx={{ borderTop: 1, borderColor: 'grey.700', mt: 4, pt: 4, textAlign: 'center' }}>
              <Typography variant="body2" sx={{ color: 'grey.300' }}>
                © 2024 Nusa Brikket. All rights reserved. | Premium Charcoal Briquette Export from Indonesia
              </Typography>
            </Box>
          </Container>
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default App; 