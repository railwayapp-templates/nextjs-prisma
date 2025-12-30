import React, { useEffect, useState } from 'react';
import Head from 'next/head';

export default function GalerieFineArt() {
  const [photos, setPhotos] = useState([]);

  useEffect(() => {
    // Connexion directe à ton Strapi Railway
    fetch('https://strapi-production-3927.up.railway.app/api/upload/files')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) setPhotos(data);
      })
      .catch(err => console.error("Erreur Maestro :", err));
  }, []);

  return (
    <div style={{ backgroundColor: '#050505', color: '#fff', minHeight: '100vh', padding: '60px 20px', fontFamily: 'serif' }}>
      <Head>
        <title>Fine Art Photography | Maestro Gallery</title>
      </Head>

      <header style={{ textAlign: 'center', marginBottom: '100px' }}>
        <h1 style={{ fontSize: '3.5rem', letterSpacing: '8px', textTransform: 'uppercase', fontWeight: '300' }}>
          Fine Art Gallery
        </h1>
        <div style={{ width: '60px', height: '1px', background: '#fff', margin: '20px auto', opacity: 0.5 }}></div>
        <p style={{ fontStyle: 'italic', opacity: 0.6, fontSize: '1.2rem' }}>L'excellence visuelle capturée.</p>
      </header>

      <main style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))', 
        gap: '40px',
        maxWidth: '1400px',
        margin: '0 auto' 
      }}>
        {photos.map(photo => (
          <div key={photo.id} style={{ marginBottom: '40px', group: 'hover' }}>
            <div style={{ overflow: 'hidden', backgroundColor: '#111', transition: 'all 0.8s ease' }}>
              <img 
                src={`https://strapi-production-3927.up.railway.app${photo.url}`} 
                alt={photo.name}
                style={{ 
                  width: '100%', 
                  height: 'auto', 
                  display: 'block', 
                  filter: 'grayscale(20%)',
                  transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)' 
                }}
                onMouseOver={e => {
                  e.currentTarget.style.transform = 'scale(1.03)';
                  e.currentTarget.style.filter = 'grayscale(0%)';
                }}
                onMouseOut={e => {
                  e.currentTarget.style.transform = 'scale(1)';
                  e.currentTarget.style.filter = 'grayscale(20%)';
                }}
              />
            </div>
            <h3 style={{ 
              marginTop: '20px', 
              fontSize: '1rem', 
              letterSpacing: '3px', 
              textTransform: 'uppercase', 
              textAlign: 'center',
              fontWeight: '400',
              opacity: 0.8
            }}>
              {photo.name.split('.')[0].replace(/-/g, ' ')}
            </h3>
          </div>
        ))}
      </main>

      <footer style={{ textAlign: 'center', marginTop: '100px', opacity: 0.3, fontSize: '0.8rem', letterSpacing: '2px' }}>
        © 2025 FINE ART PHOTOGRAPHY SITE ULTIME
      </footer>
    </div>
  );
}
