import React, { useEffect, useState } from 'react';
import Head from 'next/head';

export default function GalerieFineArt() {
  const [photos, setPhotos] = useState([]);

  useEffect(() => {
    fetch('https://strapi-production-3927.up.railway.app/api/upload/files')
      .then(res => res.json())
      .then(data => { if (Array.isArray(data)) setPhotos(data); })
      .catch(err => console.error("Erreur :", err));
  }, []);

  return (
    <div style={{ backgroundColor: '#050505', color: '#fff', minHeight: '100vh', padding: '60px 20px', fontFamily: 'serif' }}>
      <Head><title>Fine Art Gallery | Maestro</title></Head>
      <header style={{ textAlign: 'center', marginBottom: '100px' }}>
        <h1 style={{ fontSize: '3.5rem', letterSpacing: '8px', textTransform: 'uppercase', fontWeight: '300' }}>Fine Art Gallery</h1>
        <div style={{ width: '60px', height: '1px', background: '#fff', margin: '20px auto', opacity: 0.5 }}></div>
      </header>
      <main style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))', gap: '40px', maxWidth: '1400px', margin: '0 auto' }}>
        {photos.map(photo => (
          <div key={photo.id}>
            <img 
              src={`https://strapi-production-3927.up.railway.app${photo.url}`} 
              alt={photo.name}
              style={{ width: '100%', height: 'auto', filter: 'grayscale(20%)', transition: '0.8s' }}
            />
            <h3 style={{ marginTop: '20px', fontSize: '0.9rem', letterSpacing: '3px', textTransform: 'uppercase', textAlign: 'center', opacity: 0.8 }}>
              {photo.name.split('.')[0].replace(/-/g, ' ')}
            </h3>
          </div>
        ))}
      </main>
    </div>
  );
}
