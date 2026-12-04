import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Maximize2, X, ChevronLeft, ChevronRight, Play, Film } from 'lucide-react';
import { triggerHaptic } from '../../../utils/haptics';
import { useGsapParallax } from '../../../utils/useGsapParallax';
import './GalleryGridSection.css';

const MEDIA_TYPES = ['All Media', 'Pictures', 'Videos'];

const YEARS = [
  'All Years',
  '2026 Edition',
  '2025 Edition',
  '2024 Edition',
];

const CATEGORIES = [
  'All Moments',
  'STEAMSCAPE',
  'Prototype Quest',
  'Photography Exhibition',
  'Pure Bazaar',
];

/**
 * Shared Gallery Video Reels (2 Official 9:16 Reels)
 */
const GALLERY_VIDEOS = [
  {
    id: 'vid-odyssey-2026-winners',
    year: '2026',
    category: 'ODYSSEY 2026',
    title: 'Odyssey 2026 Winners',
    subtitle: 'This win belongs to our students who dared to create, innovate, and push beyond.',
    duration: 'REEL • 9:16',
    posterUrl:
      'https://res.cloudinary.com/poxpgjmw/video/upload/so_1,f_auto,q_auto/v1796391333/Odyssey_Winners_This_win_belongs_to_our_students_who_dared_to_create_innovate_and_push_be_2_hdoe5c.jpg',
    videoUrl:
      'https://res.cloudinary.com/poxpgjmw/video/upload/q_auto/v1796391333/Odyssey_Winners_This_win_belongs_to_our_students_who_dared_to_create_innovate_and_push_be_2_hdoe5c.mp4',
  },
  {
    id: 'vid-odyssey-2026',
    year: '2026',
    category: 'ODYSSEY 2026',
    title: 'Odyssey 2026',
    subtitle: 'Looking back at the mind-blowing mysteries and breakthroughs unveiled at Odyssey.',
    duration: 'REEL • 9:16',
    posterUrl:
      'https://res.cloudinary.com/poxpgjmw/video/upload/so_1,f_auto,q_auto/v1796391330/As_Odyssey_2026_sits_around_the_corner_let_us_think_back_to_what_mind_blowing_mysteries_were_un_efdf71.jpg',
    videoUrl:
      'https://res.cloudinary.com/poxpgjmw/video/upload/q_auto/v1796391330/As_Odyssey_2026_sits_around_the_corner_let_us_think_back_to_what_mind_blowing_mysteries_were_un_efdf71.mp4',
  },
];

const GALLERY_ITEMS = [
  // ================= 2026 EDITION (7 Unique Cloudinary Items) =================
  {
    id: '2026-steam-01',
    year: '2026',
    category: 'STEAMSCAPE',
    title: 'Autonomous Robotics & Circuit Systems',
    subtitle: 'STEAM Flagship Exhibition 2026',
    src: 'https://res.cloudinary.com/poxpgjmw/image/upload/f_auto,q_auto/v1794748938/487758518_1107127648101867_6285843284761430893_n_a7m2xf.jpg',
    aspect: 'panoramic',
    parallaxSpeed: 16,
  },

  {
    id: '2026-photo-01',
    year: '2026',
    category: 'Photography Exhibition',
    title: 'Urban Architecture & Human Ecology',
    subtitle: 'What Would You Fix? 2026',
    src: 'https://res.cloudinary.com/poxpgjmw/image/upload/f_auto,q_auto/v1794748937/487503107_1107128514768447_5391591643732871101_n_mh4scp.jpg',
    aspect: 'landscape',
    parallaxSpeed: 18,
  },
  {
    id: '2026-bazaar-01',
    year: '2026',
    category: 'Pure Bazaar',
    title: 'Student Enterprise, Branding & Creative Marketplace',
    subtitle: 'Youth Innovation Enterprise 2026',
    src: 'https://res.cloudinary.com/poxpgjmw/image/upload/f_auto,q_auto/v1794748940/487972573_1107128478101784_8987735808553623852_n_cmhzx4.jpg',
    aspect: 'panoramic',
    parallaxSpeed: 17,
  },
  {
    id: '2026-proto-02',
    year: '2026',
    category: 'Prototype Quest',
    title: 'Collaborative Design Sprint & Kinematic Testing',
    subtitle: 'Special Award Competition 2026',
    src: 'https://res.cloudinary.com/poxpgjmw/image/upload/f_auto,q_auto/v1794748939/487992761_1107128524768446_5769045422144442640_n_np13cb.jpg',
    aspect: 'landscape',
    parallaxSpeed: 18,
  },
  {
    id: '2026-steam-02',
    year: '2026',
    category: 'STEAMSCAPE',
    title: 'Interactive Engineering Models & Environmental Solutions',
    subtitle: 'Applied Science Floor 2026',
    src: 'https://res.cloudinary.com/poxpgjmw/image/upload/f_auto,q_auto/v1794748940/488173370_1107127908101841_1757327759223927140_n_rsfmk6.jpg',
    aspect: 'landscape',
    parallaxSpeed: 15,
  },

  // ================= 2025 EDITION (6 Unique Cloudinary Items) =================
  {
    id: '2025-steam-01',
    year: '2025',
    category: 'STEAMSCAPE',
    title: 'Microcontroller Architecture & Sensor Integration',
    subtitle: 'Applied Technical Science 2025',
    src: 'https://res.cloudinary.com/poxpgjmw/image/upload/f_auto,q_auto/v1794748939/487816189_1107128631435102_4492415690303577643_n_djyybo.jpg',
    aspect: 'panoramic',
    parallaxSpeed: 15,
  },
  {
    id: '2025-proto-01',
    year: '2025',
    category: 'Prototype Quest',
    title: 'Clean Energy Aerodynamics & Kinetic Modelling',
    subtitle: 'Sustainable Engineering Sprint 2025',
    src: 'https://res.cloudinary.com/poxpgjmw/image/upload/f_auto,q_auto/v1794748939/487819211_1107128541435111_2233194279909302705_n_pqnwn5.jpg',
    aspect: 'portrait',
    parallaxSpeed: 16,
  },
  {
    id: '2025-photo-01',
    year: '2025',
    category: 'Photography Exhibition',
    title: 'Environmental Balance & Perspective Study',
    subtitle: 'What Would You Fix? 2025',
    src: 'https://res.cloudinary.com/poxpgjmw/image/upload/f_auto,q_auto/v1794748939/487842957_1107127981435167_847503644542749790_n_p8z476.jpg',
    aspect: 'landscape',
    parallaxSpeed: 16,
  },

  {
    id: '2025-bazaar-01',
    year: '2025',
    category: 'Pure Bazaar',
    title: 'Sustainable Merchandising & Prototype Showcase',
    subtitle: 'Student Entrepreneurship Floor 2025',
    src: 'https://res.cloudinary.com/poxpgjmw/image/upload/f_auto,q_auto/v1794748939/487754320_1107128488101783_3125534135546658295_n_ielike.jpg',
    aspect: 'panoramic',
    parallaxSpeed: 14,
  },
  {
    id: '2025-steam-02',
    year: '2025',
    category: 'STEAMSCAPE',
    title: 'Hands-on Scientific Inquiry & Discovery Labs',
    subtitle: 'Interactive Science Exhibition 2025',
    src: 'https://res.cloudinary.com/poxpgjmw/image/upload/f_auto,q_auto/v1794748939/487780101_1107128528101779_2906303652694438331_n_jxn4ea.jpg',
    aspect: 'landscape',
    parallaxSpeed: 17,
  },

  // ================= 2024 EDITION (6 Unique Cloudinary Items) =================
  {
    id: '2024-steam-01',
    year: '2024',
    category: 'STEAMSCAPE',
    title: 'Inaugural Robotics Arena & Robotic Manipulators',
    subtitle: 'Odyssey STEAM Launch 2024',
    src: 'https://res.cloudinary.com/poxpgjmw/image/upload/f_auto,q_auto/v1794748938/487477285_1107128548101777_4029155040605109558_n_k9pjov.jpg',
    aspect: 'panoramic',
    parallaxSpeed: 15,
  },

  {
    id: '2024-photo-01',
    year: '2024',
    category: 'Photography Exhibition',
    title: 'Portraits of Everyday Community Solutions',
    subtitle: 'What Would You Fix? Debut 2024',
    src: 'https://res.cloudinary.com/poxpgjmw/image/upload/f_auto,q_auto/v1794748937/487553805_1107127638101868_4048418912339009535_n_vcup6l.jpg',
    aspect: 'landscape',
    parallaxSpeed: 18,
  },

  {
    id: '2024-bazaar-01',
    year: '2024',
    category: 'Pure Bazaar',
    title: 'Inaugural Pure Bazaar Student Commercial Hub',
    subtitle: 'Creative Enterprise Floor 2024',
    src: 'https://res.cloudinary.com/poxpgjmw/image/upload/f_auto,q_auto/v1794748937/487523506_1107128581435107_4186050829488252878_n_efbvkz.jpg',
    aspect: 'panoramic',
    parallaxSpeed: 16,
  },
  {
    id: '2024-steam-02',
    year: '2024',
    category: 'STEAMSCAPE',
    title: 'Circuit Boards, Soldering & Electronic Synthesis',
    subtitle: 'Hardware Prototyping Lab 2024',
    src: 'https://res.cloudinary.com/poxpgjmw/image/upload/f_auto,q_auto/v1794748937/487749145_1107128441435121_5239530494688517532_n_crkhgn.jpg',
    aspect: 'landscape',
    parallaxSpeed: 15,
  },
];

/**
 * Individual Gallery Card with Dedicated Skeleton Loader & GSAP Parallax Scrub
 */
const GalleryCard = ({ item, onOpenLightbox }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const parallaxImgRef = useGsapParallax(item.parallaxSpeed || 15, 1);

  return (
    <div className={`gallery-card-item ${item.aspect}`} onClick={() => onOpenLightbox(item)}>
      {/* 1. Rectangular Visual Window (Parallax viewport with Skeleton) */}
      <div className="gallery-card-viewport">
        {/* Shimmering Obsidian Skeleton Loader */}
        {!isLoaded && <div className="gallery-skeleton-shimmer" />}

        {/* Parallax Image element */}
        <img
          ref={parallaxImgRef}
          src={item.src}
          alt={item.title}
          loading="lazy"
          onLoad={() => setIsLoaded(true)}
          className={`gallery-parallax-image ${isLoaded ? 'is-loaded' : 'is-loading'}`}
        />

        {/* Subtle Specular Vignette Scrim */}
        <div className="gallery-card-scrim" />

        {/* Hover Zoom Icon Indicator */}
        <div className="gallery-zoom-pill" aria-hidden="true">
          <Maximize2 size={16} />
        </div>
      </div>

      {/* 2. Structured Editorial Information Block (Clean Spacing, NO overlap) */}
      <div className="gallery-card-details">
        {/* Category Pill Tag */}
        <div className="gallery-meta-row">
          <span className="gallery-cat-badge">{item.category}</span>
        </div>

        {/* Editorial Title */}
        <h3 className="gallery-card-title">{item.title}</h3>

        {/* Subtitle */}
        <p className="gallery-card-subtitle">{item.subtitle}</p>
      </div>
    </div>
  );
};

export const GalleryGridSection = () => {
  const [activeMediaType, setActiveMediaType] = useState('All Media');
  const [activeYear, setActiveYear] = useState('All Years');
  const [activeCategory, setActiveCategory] = useState('All Moments');
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedVideo, setSelectedVideo] = useState(null);

  const filteredItems = GALLERY_ITEMS.filter((item) => {
    const matchesYear =
      activeYear === 'All Years' || item.year === activeYear.split(' ')[0];
    const matchesCategory =
      activeCategory === 'All Moments' || item.category === activeCategory;
    return matchesYear && matchesCategory;
  });

  // Close lightbox on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedImage(null);
        setSelectedVideo(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSelectMediaType = (type) => {
    triggerHaptic('selection');
    setActiveMediaType(type);
  };

  const handleSelectYear = (year) => {
    triggerHaptic('selection');
    setActiveYear(year);
  };

  const handleSelectCategory = (category) => {
    triggerHaptic('selection');
    setActiveCategory(category);
  };

  const handleOpenLightbox = (item) => {
    triggerHaptic('pop');
    setSelectedImage(item);
  };

  const handleOpenVideoLightbox = (video) => {
    if (!video.videoUrl) return;
    triggerHaptic('pop');
    setSelectedVideo(video);
  };

  const handleNavigateLightbox = (direction) => {
    if (!selectedImage) return;
    triggerHaptic('selection');
    const currentIndex = filteredItems.findIndex((img) => img.id === selectedImage.id);
    let nextIndex = currentIndex + direction;
    if (nextIndex < 0) nextIndex = filteredItems.length - 1;
    if (nextIndex >= filteredItems.length) nextIndex = 0;
    setSelectedImage(filteredItems[nextIndex]);
  };

  const showPictures = activeMediaType === 'All Media' || activeMediaType === 'Pictures';
  const showVideos = activeMediaType === 'All Media' || activeMediaType === 'Videos';

  return (
    <section className="gallery-grid-section" id="explore">
      <div className="gallery-grid-container">
        {/* Section Header: Section 3 Title */}
        <div className="gallery-section-header">
          <div className="gallery-section-eyebrow">
            <span>IMAGES &amp; VIDEOS VISUAL ARCHIVE</span>
          </div>

          <h2 className="gallery-section-title">
            Explore the <span className="gallery-section-title-accent">Gallery</span>
          </h2>
        </div>

        {/* Media Type Filter Bar (All Media / Pictures / Videos) */}
        <div className="gallery-media-bar" role="tablist" aria-label="Media Type">
          {MEDIA_TYPES.map((mediaType) => {
            const isActive = activeMediaType === mediaType;
            return (
              <button
                key={mediaType}
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelectMediaType(mediaType)}
                className={`gallery-media-pill liquid-glass-dark press ${isActive ? 'active' : ''}`}
              >
                <span>{mediaType}</span>
              </button>
            );
          })}
        </div>

        {/* Year Filter Controls: Past 3 Years Archive */}
        <div className="gallery-year-bar" role="tablist" aria-label="Odyssey Edition Years">
          {YEARS.map((yearOption) => {
            const isActive = activeYear === yearOption;
            return (
              <button
                key={yearOption}
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelectYear(yearOption)}
                className={`gallery-year-pill ${isActive ? 'active' : ''}`}
              >
                <span>{yearOption}</span>
              </button>
            );
          })}
        </div>

        {/* Minimalist Dark Glass Category Filter Bar */}
        <div className="gallery-filter-bar" role="tablist" aria-label="Gallery Categories">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelectCategory(category)}
                className={`gallery-filter-pill ${isActive ? 'active' : ''}`}
              >
                <span>{category}</span>
              </button>
            );
          })}
        </div>

        {/* =========================================================
            SHARED GALLERY PICTURES GRID
            ========================================================= */}
        {showPictures && (
          <div className="gallery-masonry-grid">
            {filteredItems.map((item) => (
              <GalleryCard
                key={item.id}
                item={item}
                onOpenLightbox={handleOpenLightbox}
              />
            ))}
          </div>
        )}

        {/* =========================================================
            SHARED GALLERY VIDEOS SECTION
            ========================================================= */}
        {showVideos && (
          <div id="gallery-videos" className="gallery-videos-block">
            <div className="gallery-videos-header">
              <div className="gallery-section-eyebrow">
                <Film size={14} />
                <span>ODYSSEY MOTION &amp; HIGHLIGHTS</span>
              </div>
              <h3 className="gallery-videos-title">
                Featured <span className="gallery-section-title-accent">Videos</span>
              </h3>
            </div>

            <div className="gallery-videos-grid">
              {GALLERY_VIDEOS.map((video) => (
                <div
                  key={video.id}
                  className="gallery-video-card is-playable"
                  onClick={() => handleOpenVideoLightbox(video)}
                >
                  <div className="gallery-video-viewport">
                    <img
                      src={video.posterUrl}
                      alt={video.title}
                      loading="lazy"
                      className="gallery-video-preview"
                    />
                    <div className="gallery-video-scrim" />
                    <div className="gallery-video-play-btn" aria-hidden="true">
                      <Play size={22} fill="currentColor" />
                    </div>
                    <span className="gallery-video-duration">{video.duration}</span>
                  </div>

                  <div className="gallery-card-details">
                    <div className="gallery-meta-row">
                      <span className="gallery-cat-badge">{video.category}</span>
                    </div>
                    <h4 className="gallery-card-title">{video.title}</h4>
                    <p className="gallery-card-subtitle">{video.subtitle}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* =========================================================
          FULL-SCREEN DARK GLASS IMAGE LIGHTBOX MODAL
          ========================================================= */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="gallery-lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              className="gallery-lightbox-content"
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                className="gallery-lightbox-close"
                onClick={() => setSelectedImage(null)}
                aria-label="Close fullscreen view"
              >
                <X size={20} />
              </button>

              {/* Lightbox Stage with Nav Arrows */}
              <div className="gallery-lightbox-stage">
                <button
                  className="gallery-lightbox-arrow prev"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleNavigateLightbox(-1);
                  }}
                  aria-label="Previous photograph"
                >
                  <ChevronLeft size={24} />
                </button>

                <img
                  src={selectedImage.src}
                  alt={selectedImage.title}
                  className="gallery-lightbox-img"
                />

                <button
                  className="gallery-lightbox-arrow next"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleNavigateLightbox(1);
                  }}
                  aria-label="Next photograph"
                >
                  <ChevronRight size={24} />
                </button>
              </div>

              {/* Lightbox Metadata Bar */}
              <div className="gallery-lightbox-meta">
                <div className="gallery-lightbox-tags">
                  <span className="gallery-lightbox-category">{selectedImage.category}</span>
                </div>
                <h3 className="gallery-lightbox-title">{selectedImage.title}</h3>
                <p className="gallery-lightbox-subtitle">{selectedImage.subtitle}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =========================================================
          FULL-SCREEN DARK GLASS VIDEO LIGHTBOX MODAL
          ========================================================= */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            className="gallery-lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedVideo(null)}
          >
            <motion.div
              className="gallery-lightbox-content"
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="gallery-lightbox-close"
                onClick={() => setSelectedVideo(null)}
                aria-label="Close video player"
              >
                <X size={20} />
              </button>

              <div className="gallery-lightbox-stage">
                <video
                  src={selectedVideo.videoUrl}
                  controls
                  autoPlay
                  playsInline
                  className="gallery-lightbox-video"
                />
              </div>

              <div className="gallery-lightbox-meta">
                <div className="gallery-lightbox-tags">
                  <span className="gallery-lightbox-category">{selectedVideo.category}</span>
                </div>
                <h3 className="gallery-lightbox-title">{selectedVideo.title}</h3>
                <p className="gallery-lightbox-subtitle">{selectedVideo.subtitle}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
