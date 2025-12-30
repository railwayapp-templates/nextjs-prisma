import React, { useEffect, useState } from 'react';

export default function GalerieFineArt() {
  const [photos, setPhotos] = useState([]);

  useEffect(() => {
    // Connexion à ton moteur Strapi Railway
    fetch('https://strapi-production-3927.up.railway.app/api/upload/files')
      .then(res => res.json())
      .then(data => setPhotos(data))
      .catch(err => console.error("Erreur de chargement", err));
  }, []);

  return (
    <div style={{ backgroundColor: '#000', color: '#fff', minHeight: '100vh', padding: '40px', fontFamily: 'serif' }}>
      <header style={{ textAlign: 'center', marginBottom: '80px' }}>
        <h1 style={{ fontSize: '3rem', letterSpacing: '5px', textTransform: 'uppercase' }}>Fine Art Gallery</h1>
        <p style={{ fontStyle: 'italic', opacity: 0.7 }}>L'art de la capture, l'essence de l'instant.</p>
      </header>

      <main style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '30px' }}>
        {photos.map(photo => (
          <div key={photo.id} style={{ overflow: 'hidden', border: '1px solid #222', padding: '10px' }}>
            <img 
              src={`https://strapi-production-3927.up.railway.app${photo.url}`} 
              alt={photo.name}
              style={{ width: '100%', height: 'auto', display: 'block', transition: 'transform 0.5s ease' }}
              onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'}
              onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
            />
            <p style={{ marginTop: '15px', textAlign: 'center', letterSpacing: '2px' }}>{photo.name.split('.')[0]}</p>
          </div>
        ))}
      </main>
    </div>
  );
}
