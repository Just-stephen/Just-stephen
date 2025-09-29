
const galleryImages = [
  { src: require('../assets/img/gym-02.png'), alt: 'Gym facility' },
  { src: require('../assets/img/extended.png'), alt: 'Workout area' },
  { src: require('../assets/img/lunges.png'), alt: 'Lunges class' },
  { src: require('../assets/img/yoga-pose.png'), alt: 'Yoga session' },
  { src: require('../assets/img/dumble.png'), alt: 'Dumbbell training' },
  { src: require('../assets/img/trainer.png'), alt: 'Personal trainer' },
];

const Gallery = ({ openModal }) => (
  <section id="gallery" className="gallery-section">
    <h2>Gallery</h2>
    <div className="gallery-list">
      {galleryImages.map((img, idx) => (
        <img
          key={idx}
          src={img.src}
          alt={img.alt}
          style={{cursor:'pointer'}}
          onClick={() => openModal(
            <div style={{textAlign:'center'}}>
              <img src={img.src} alt={img.alt} style={{maxWidth:'90vw',maxHeight:'70vh',borderRadius:'12px'}} />
              <p style={{marginTop:'1rem'}}>{img.alt}</p>
            </div>
          )}
        />
      ))}
    </div>
  </section>
);

export default Gallery;
