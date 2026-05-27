import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay, EffectFade } from 'swiper/modules';
import { useScrollAnimation, fadeInUp } from '../hooks/useScrollAnimation';
import { GALLERY_IMAGES } from '../utils/constants';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

function Lightbox({ image, onClose }) {
  return (
    <AnimatePresence>
      {image && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="lightbox-overlay"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.85, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl max-h-[85vh] mx-4"
          >
            <img
              src={image.src.replace('w=600', 'w=1200')}
              alt={image.alt}
              className="w-full h-full object-cover rounded-2xl"
              style={{
                boxShadow: '0 32px 80px rgba(0,0,0,0.8), 0 0 0 1px rgba(212,169,106,0.2)',
                maxHeight: '85vh',
              }}
            />
            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center text-white text-xl"
              style={{ background: 'rgba(8,8,26,0.8)', border: '1px solid rgba(212,169,106,0.3)' }}
            >
              ×
            </button>
            <div
              className="absolute bottom-0 left-0 right-0 p-5 rounded-b-2xl"
              style={{ background: 'linear-gradient(0deg, rgba(8,8,26,0.8), transparent)' }}
            >
              <p className="font-body text-sm" style={{ color: 'rgba(232,224,213,0.7)' }}>
                {image.alt}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function MasonryGrid({ onImageClick }) {
  return (
    <div className="columns-2 md:columns-3 gap-3 md:gap-4 space-y-3 md:space-y-4">
      {GALLERY_IMAGES.map((img, i) => (
        <motion.div
          key={img.id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ delay: i * 0.07, duration: 0.6 }}
          whileHover={{ scale: 1.02 }}
          onClick={() => onImageClick(img)}
          className="break-inside-avoid relative overflow-hidden rounded-xl cursor-pointer group"
          style={{ border: '1px solid rgba(212,169,106,0.1)' }}
        >
          <img
            src={img.src}
            alt={img.alt}
            className="w-full h-auto block transition-transform duration-700 group-hover:scale-110"
            loading="lazy"
          />
          {/* Hover overlay */}
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
            style={{ background: 'rgba(8,8,26,0.5)', backdropFilter: 'blur(2px)' }}
          >
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{ border: '1px solid var(--gold)', background: 'rgba(212,169,106,0.15)' }}
            >
              <span className="text-[var(--gold)] text-lg">+</span>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

function GallerySlider({ onImageClick }) {
  return (
    <Swiper
      modules={[Pagination, Autoplay]}
      slidesPerView={1.2}
      centeredSlides
      spaceBetween={20}
      autoplay={{ delay: 3500, disableOnInteraction: false }}
      pagination={{ clickable: true }}
      loop
      breakpoints={{
        640: { slidesPerView: 2.2 },
        1024: { slidesPerView: 3.2 },
      }}
      className="pb-12"
    >
      {GALLERY_IMAGES.map((img) => (
        <SwiperSlide key={img.id}>
          <motion.div
            whileHover={{ scale: 1.03, y: -6 }}
            onClick={() => onImageClick(img)}
            className="relative overflow-hidden rounded-xl cursor-pointer"
            style={{ border: '1px solid rgba(212,169,106,0.1)', aspectRatio: '3/4' }}
          >
            <img
              src={img.src}
              alt={img.alt}
              className="w-full h-full object-cover"
            />
            <div
              className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end p-4"
              style={{ background: 'linear-gradient(0deg, rgba(8,8,26,0.7), transparent)' }}
            >
              <p className="font-body text-xs text-[rgba(232,224,213,0.8)]">{img.alt}</p>
            </div>
          </motion.div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

export default function Gallery() {
  const [lightboxImage, setLightboxImage] = useState(null);
  const { ref: headRef, controls: headControls } = useScrollAnimation();

  return (
    <section
      id="gallery"
      className="relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #08081a 0%, #0a0a18 100%)' }}
    >
      <div
        className="absolute right-0 top-1/3 w-[500px] h-[500px] rounded-full blur-[120px] opacity-5 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #d4a96a, transparent)' }}
      />

      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          ref={headRef}
          initial="hidden"
          animate={headControls}
          variants={fadeInUp}
          className="text-center mb-12"
        >
          <p className="section-eyebrow mb-4">✦ Captured Moments ✦</p>
          <h2 className="section-title text-4xl md:text-6xl mb-4">
            Our <span className="script-heading">Gallery</span>
          </h2>
          <p className="font-body text-sm max-w-md mx-auto"
            style={{ color: 'rgba(232,224,213,0.5)', lineHeight: 1.8 }}>
            Frames from our journey — moments suspended in gold light
          </p>
          <div className="gold-divider mt-6" />
        </motion.div>

        {/* Gallery view */}
        <div className="mt-4">
          <GallerySlider onImageClick={setLightboxImage} />
        </div>

        {/* Hashtag */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <span className="font-script text-3xl" style={{ color: 'var(--gold-light)' }}>
            #PriyaAryanForever
          </span>
          <p className="font-body text-xs mt-2 tracking-widest uppercase"
            style={{ color: 'rgba(212,169,106,0.4)' }}>
            Share your moments with us
          </p>
        </motion.div>
      </div>

      <Lightbox image={lightboxImage} onClose={() => setLightboxImage(null)} />
    </section>
  );
}
