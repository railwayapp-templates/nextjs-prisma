import React, { useEffect, useState } from 'react';

export default function GalerieFineArt() {
  const [photos, setPhotos] = useState([]);

  useEffect(() => {
    fetch('https://strapi-production-3927.up.railway.app/api/upload/files')
      .then(res => res.json())
      .then(data => { if (Array.isArray(data)) setPhotos(data); })
      .catch(err => console.error("Erreur :", err));
  }, []);

  return (
    <div style={{ backgroundColor: '#000', color: '#fff', minHeight: '100vh', padding: '60px 20px', fontFamily: 'serif' }}>
      <header style={{ textAlign: 'center', marginBottom: '80px' }}>
        <h1 style={{ fontSize: '3rem', letterSpacing: '8px', textTransform: 'uppercase' }}>Fine Art Gallery</h1>
        <p style={{ opacity: 0.5 }}>L'excellence visuelle capturée</p>
      </header>
      <main style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '40px', maxWidth: '1200px', margin: '0 auto' }}>
        {photos.map(photo => (
          <div key={photo.id}>
            <img 
              src={`https://strapi-production-3927.up.railway.app${photo.url}`} 
              style={{ width: '100%', border: '1px solid #222' }} 
            />
            <p style={{ textAlign: 'center', marginTop: '10px', fontSize: '0.8rem', letterSpacing: '2px' }}>{photo.name}</p>
          </div>
        ))}
      </main>
    </div>
  );
}
