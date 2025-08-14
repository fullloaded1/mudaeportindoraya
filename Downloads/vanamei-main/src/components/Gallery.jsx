import React from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardMedia,
  Divider
} from '@mui/material';

const Gallery = ({ languageData }) => {
  const galleryItems = [
    {
      image: "/image/Arang-Briket.png",
      alt: "Arang Briket"
    },
    {
      image: "/image/briket-arang-aktif-1.jpg", 
      alt: "Briket Arang Aktif"
    },
    {
      image: "/image/finger.jpg",
      alt: "Finger Briket"
    },
    {
      image: "/image/hexagonal.jpeg",
      alt: "Briket Hexagonal"
    },
    {
      image: "/image/pillow.jpeg",
      alt: "Briket Pillow"
    },
    {
      image: "/image/smn-coco-charcoal-briquettes.jpeg",
      alt: "Coco Charcoal Briquettes"
    }
  ];

  return (
    <Box component="section" sx={{ py: 8, backgroundColor: 'grey.50' }}>
      <Container maxWidth="xl">
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography
            variant="h2"
            component="h2"
            sx={{
              fontWeight: 700,
              mb: 2,
              color: 'primary.main'
            }}
          >
            {languageData.gallery.title}
          </Typography>
          <Divider sx={{ width: 100, mx: 'auto', mb: 3 }} />
        </Box>

        <Grid container spacing={3}>
          {galleryItems.map((item, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card sx={{ 
                height: 300,
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-5px)',
                  boxShadow: '0 10px 25px rgba(0,0,0,0.15)'
                }
              }}>
                <CardMedia
                  component="img"
                  height="100%"
                  image={item.image}
                  alt={item.alt}
                  sx={{
                    objectFit: 'cover',
                    width: '100%'
                  }}
                />
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Gallery; 