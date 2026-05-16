import SectionHeading from '../components/SectionHeading';
import './Gallery.css';

const Gallery = () => {
  const images = [
    { src: "/assets/carton_machinery.png", alt: "Corrugated Box Machinery", type: "featured" },
    { src: "/assets/gum_machinery.png", alt: "Gum Manufacturing Unit", type: "standard" },
    { src: "/assets/plastic_recycling.png", alt: "Plastic Recycling Plant", type: "tall" },
    { src: "/assets/hero_machinery.png", alt: "Production Line", type: "standard" },
    { src: "/assets/about_factory.png", alt: "Factory Interior", type: "wide" },
    { src: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80", alt: "Engineering & Quality Team", type: "standard" }
  ];

  return (
    <div className="container page-container">
      <div className="gallery-header-wrapper">
        <SectionHeading title="Inside Gkar" />
        <p className="gallery-intro">
          Take a visual tour of our state-of-the-art manufacturing facilities. Our infrastructure is equipped with the latest technology to ensure efficiency, quality, and scale across all our product lines.
        </p>
      </div>
      
      <div className="modern-gallery-bento">
        {images.map((img, index) => (
          <div key={index} className={`gallery-bento-item ${img.type}`}>
            <img src={img.src} alt={img.alt} className="bento-img" />
            <div className="bento-overlay">
              <span className="bento-caption">{img.alt}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;
