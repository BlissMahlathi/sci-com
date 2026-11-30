import { useState, useEffect, useMemo, useCallback } from 'react';
import PageHero from '../components/shared/PageHero';
import {
  RiZoomInLine,
  RiCloseLine,
  RiArrowLeftSLine,
  RiArrowRightSLine,
  RiFilter3Line,
} from 'react-icons/ri';

// Import all 20 gallery photographs from src/assets
import img1 from '../assets/galary_1.jpeg';
import img2 from '../assets/galary_2.jpeg';
import img3 from '../assets/galary_3.jpeg';
import img4 from '../assets/galary_4.jpeg';
import img5 from '../assets/galary_5.jpeg';
import img6 from '../assets/galary_.jpeg';
import img7 from '../assets/galary_6.jpeg';
import img8 from '../assets/galary_7.jpeg';
import img9 from '../assets/galary_8.jpeg';
import img10 from '../assets/galary_9.jpeg';
import img11 from '../assets/galary_10.jpeg';
import img12 from '../assets/galary_11.jpeg';
import img13 from '../assets/galary_12.jpeg';
import img14 from '../assets/galary_13.jpeg';
import img15 from '../assets/WhatsApp Image 2026-11-25 at 08.39.49 (2).jpeg';
import img16 from '../assets/WhatsApp Image 2026-11-25 at 08.39.50.jpeg';
import img17 from '../assets/WhatsApp Image 2026-11-25 at 08.39.52 (1).jpeg';
import img18 from '../assets/WhatsApp Image 2026-11-25 at 08.39.53 (2).jpeg';
import img19 from '../assets/WhatsApp Image 2026-11-25 at 08.39.53.jpeg';
import img20 from '../assets/WhatsApp Image 2026-11-25 at 08.39.54.jpeg';

const GALLERY_ITEMS = [
  {
    id: 1,
    src: img1,
    title: "In-stope illumination & temporary support",
    category: "Underground",
    aspect: "portrait",
  },
  {
    id: 2,
    src: img2,
    title: "Secondary waiting place in the panel",
    category: "Underground",
    aspect: "portrait",
  },
  {
    id: 3,
    src: img3,
    title: "Uderground tunnel",
    category: "Underground",
    aspect: "portrait",
  },
  {
    id: 4,
    src: img4,
    title: "Haulage and crosscut breakaway",
    category: "Underground",
    aspect: "portrait",
  },
  {
    id: 5,
    src: img5,
    title: "Underground Environment",
    category: "Underground",
    aspect: "portrait",
  },
  {
    id: 6,
    src: img6,
    title: "On Site Underground",
    category: "Underground",
    aspect: "portrait",
  },
  {
    id: 7,
    src: img7,
    title: "Face parallel ramp structures",
    category: "Underground",
    aspect: "portrait",
  },
  {
    id: 8,
    src: img8,
    title: "Changed face",
    category: "Underground",
    aspect: "portrait",
  },
  {
    id: 9,
    src: img9,
    title: "Mine Workings",
    category: "Underground",
    aspect: "portrait",
  },
  {
    id: 10,
    src: img10,
    title: "Underground Exposure",
    category: "Underground",
    aspect: "portrait",
  },
  {
    id: 11,
    src: img11,
    title: "Areal coverage support",
    category: "Underground",
    aspect: "portrait",
  },
  {
    id: 12,
    src: img12,
    title: "Low angled ramp structur",
    category: "Underground",
    aspect: "portrait",
  },
  {
    id: 13,
    src: img13,
    title: "Tunnel steel sets",
    category: "Underground",
    aspect: "portrait",
  },
  {
    id: 14,
    src: img14,
    title: "Damaged support",
    category: "Underground",
    aspect: "portrait",
  },
  {
    id: 15,
    src: img15,
    title: "Meet Our Tutors",
    category: "Tutors",
    aspect: "portrait",
  },
  {
    id: 16,
    src: img16,
    title: "Our Tutoring Team",
    category: "Tutors",
    aspect: "portrait",
  },
  {
    id: 17,
    src: img17,
    title: "Deteriorating steel sets",
    category: "Underground",
    aspect: "portrait",
  },
  {
    id: 18,
    src: img18,
    title: "Underground Mining Scene",
    category: "Underground",
    aspect: "portrait",
  },
  {
    id: 19,
    src: img19,
    title: "Installed closure logger",
    category: "Underground",
    aspect: "portrait",
  },
  {
    id: 20,
    src: img20,
    title: "Our Office",
    category: "Office",
    aspect: "portrait",
  },
];

const CATEGORIES = ['All', 'Classroom', 'Workshops', 'Mentorship', 'Practical'];

const GalleryPage = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const activeLightboxItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  const openLightbox = (index) => {
    setLightboxIndex(index);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    document.body.style.overflow = '';
  }, []);

  const showNext = useCallback(() => {
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev + 1) % filteredItems.length);
    }
  }, [lightboxIndex, filteredItems.length]);

  const showPrev = useCallback(() => {
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
    }
  }, [lightboxIndex, filteredItems.length]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') showNext();
      if (e.key === 'ArrowLeft') showPrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, closeLightbox, showNext, showPrev]);

  return (
    <main className="gallery-page-main">
      <PageHero
        eyebrow="Academy Gallery"
        title={
          <span>
            Learning &amp; Community in <span className="highlight">Action</span>
          </span>
        }
        subtitle="Explore our candidate training sessions, interactive masterclasses, mentorship discussions, and real-world rock engineering experiences."
      />

      <section className="section gallery-section">
        <div className="container">
          {/* Filter Bar */}
          <div className="gallery-filter-bar" role="toolbar" aria-label="Gallery category filters">
            <span className="gallery-filter-label" aria-hidden="true">
              <RiFilter3Line style={{ verticalAlign: 'middle', marginRight: '6px' }} />
              Filter by:
            </span>
            <div className="gallery-filter-buttons">
              {CATEGORIES.map((cat) => {
                const count =
                  cat === 'All'
                    ? GALLERY_ITEMS.length
                    : GALLERY_ITEMS.filter((item) => item.category === cat).length;
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`gallery-filter-btn ${isActive ? 'active' : ''}`}
                    aria-pressed={isActive}
                  >
                    <span>{cat}</span>
                    <span className="gallery-filter-count">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Gallery Grid */}
          <div className="gallery-grid" role="region" aria-label="Gallery photo grid">
            {filteredItems.map((item, index) => (
              <div
                key={item.id}
                className={`gallery-card ${item.aspect}`}
                onClick={() => openLightbox(index)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openLightbox(index);
                  }
                }}
                aria-label={`View ${item.title}`}
              >
                <div className="gallery-image-wrapper">
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    className="gallery-thumbnail"
                  />
                  <div className="gallery-overlay">
                    <span className="gallery-overlay-badge">{item.category}</span>
                    <h3 className="gallery-overlay-title">{item.title}</h3>
                    <div className="gallery-zoom-icon" aria-hidden="true">
                      <RiZoomInLine />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeLightboxItem && (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          onClick={closeLightbox}
        >
          {/* Close Button */}
          <button
            type="button"
            className="gallery-lightbox-close"
            onClick={closeLightbox}
            aria-label="Close image viewer"
          >
            <RiCloseLine />
          </button>

          {/* Prev Button */}
          <button
            type="button"
            className="gallery-lightbox-nav prev"
            onClick={(e) => {
              e.stopPropagation();
              showPrev();
            }}
            aria-label="Previous photograph"
          >
            <RiArrowLeftSLine />
          </button>

          {/* Next Button */}
          <button
            type="button"
            className="gallery-lightbox-nav next"
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            aria-label="Next photograph"
          >
            <RiArrowRightSLine />
          </button>

          {/* Main Lightbox Content */}
          <div
            className="gallery-lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="gallery-lightbox-img-wrapper">
              <img
                src={activeLightboxItem.src}
                alt={activeLightboxItem.title}
                className="gallery-lightbox-img"
              />
            </div>
            <div className="gallery-lightbox-caption">
              <div>
                <span className="gallery-lightbox-category">
                  {activeLightboxItem.category}
                </span>
                <h4 className="gallery-lightbox-title">
                  {activeLightboxItem.title}
                </h4>
              </div>
              <span className="gallery-lightbox-counter">
                {lightboxIndex + 1} / {filteredItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default GalleryPage;
