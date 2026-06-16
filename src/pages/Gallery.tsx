import { useState, useCallback, useEffect } from "react";
import { X, ChevronLeft, ChevronRight, ZoomIn, Play } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ScrollReveal } from "../components/ScrollReveal";
import { useLanguage } from "../i18n/LanguageContext";

const galleryImages = [
  { src: "https://res.cloudinary.com/deagaoa3v/video/upload/q_auto/f_auto/v1778932851/IMG_0469_cwlk7f.mov", alt: "Avadhut Residency - Room Video", type: "video" },
  { src: "https://res.cloudinary.com/deagaoa3v/video/upload/q_auto/f_auto/v1778932837/IMG_0346_mvqi48.mov", alt: "Avadhut Residency - Property Video", type: "video" },
  { src: "https://res.cloudinary.com/deagaoa3v/image/upload/q_auto/f_auto/v1778932337/IMG_0533_ud0riv.jpg", alt: "Avadhut Residency - Details", type: "image" },
  { src: "https://res.cloudinary.com/deagaoa3v/image/upload/q_auto/f_auto/v1778932330/IMG_0535_vazepm.jpg", alt: "Avadhut Residency - View", type: "image" },
  { src: "https://res.cloudinary.com/deagaoa3v/video/upload/q_auto/f_auto/v1778933383/VIDEO-2025-10-14-16-35-02_2_rizema.mp4", alt: "Avadhut Residency - Room Tour 1", type: "video" },
  { src: "https://res.cloudinary.com/deagaoa3v/video/upload/q_auto/f_auto/v1778933360/VIDEO-2026-04-15-13-26-26_2_tsmn0t.mp4", alt: "Avadhut Residency - Room Tour 2", type: "video" },
  { src: "https://res.cloudinary.com/deagaoa3v/image/upload/q_auto/f_auto/v1777791388/outsideview_gokwd7.jpg", alt: "Avadhut Residency - Outside View", type: "image" },
  { src: "https://res.cloudinary.com/deagaoa3v/image/upload/q_auto/f_auto/v1777791127/IMG_0459_vm8m2f.jpg", alt: "Avadhut Residency - Entrance", type: "image" },
  { src: "https://res.cloudinary.com/deagaoa3v/image/upload/q_auto/f_auto/v1777791352/IMG_0494_vnxwzi.jpg", alt: "Avadhut Residency - Building", type: "image" },
  { src: "https://res.cloudinary.com/deagaoa3v/image/upload/q_auto/f_auto/v1777791116/IMG_0428_cdufpr.jpg", alt: "Avadhut Residency - Property View", type: "image" },
  { src: "https://res.cloudinary.com/deagaoa3v/image/upload/q_auto/f_auto/v1777791154/IMG_0431_bjq9xj.jpg", alt: "Avadhut Residency - AC Room", type: "image" },
  { src: "https://res.cloudinary.com/deagaoa3v/image/upload/q_auto/f_auto/v1777791071/IMG_0437_xda1tr.jpg", alt: "Avadhut Residency - Room Interior", type: "image" },
  { src: "https://res.cloudinary.com/deagaoa3v/image/upload/q_auto/f_auto/v1777791088/IMG_0438_drcxgb.jpg", alt: "Avadhut Residency - Room Setup", type: "image" },
  { src: "https://res.cloudinary.com/deagaoa3v/image/upload/q_auto/f_auto/v1777791093/IMG_0441_odfwsl.jpg", alt: "Avadhut Residency - 1BHK Flat", type: "image" },
  { src: "https://res.cloudinary.com/deagaoa3v/image/upload/q_auto/f_auto/v1777791104/IMG_0442_n1pcrx.jpg", alt: "Avadhut Residency - Living Area", type: "image" },
  { src: "https://res.cloudinary.com/deagaoa3v/image/upload/q_auto/f_auto/v1777791153/IMG_0447_xvgefe.jpg", alt: "Avadhut Residency - Non-AC Room", type: "image" },
  { src: "https://res.cloudinary.com/deagaoa3v/image/upload/q_auto/f_auto/v1777791142/IMG_0449_qn0qdf.jpg", alt: "Avadhut Residency - Interior", type: "image" },
  { src: "https://res.cloudinary.com/deagaoa3v/image/upload/q_auto/f_auto/v1777791160/IMG_0451_qcgt6z.jpg", alt: "Avadhut Residency - Amenities", type: "image" },
  { src: "https://res.cloudinary.com/deagaoa3v/image/upload/q_auto/f_auto/v1777791115/IMG_0453_xjppr6.jpg", alt: "Avadhut Residency - Facility", type: "image" },
  { src: "https://res.cloudinary.com/deagaoa3v/image/upload/q_auto/f_auto/v1777791140/IMG_0478_xeepkz.jpg", alt: "Avadhut Residency - Exterior", type: "image" },
  { src: "https://res.cloudinary.com/deagaoa3v/image/upload/q_auto/f_auto/v1777791159/IMG_0500_k2lazy.jpg", alt: "Avadhut Residency - Lobby", type: "image" },
  { src: "https://res.cloudinary.com/deagaoa3v/image/upload/q_auto/f_auto/v1777791196/IMG_0505_u63hfr.jpg", alt: "Avadhut Residency - Corridor", type: "image" },
  { src: "https://res.cloudinary.com/deagaoa3v/image/upload/q_auto/f_auto/v1777791276/IMG_0509_e4u5iq.jpg", alt: "Avadhut Residency - Common Area", type: "image" },
  { src: "https://res.cloudinary.com/deagaoa3v/image/upload/q_auto/f_auto/v1777791317/IMG_0511_gwh137.jpg", alt: "Avadhut Residency - Room View", type: "image" },
  { src: "https://res.cloudinary.com/deagaoa3v/image/upload/q_auto/f_auto/v1777791260/IMG_0512_ns3w3p.jpg", alt: "Avadhut Residency - Bathroom", type: "image" },
  { src: "https://res.cloudinary.com/deagaoa3v/image/upload/q_auto/f_auto/v1777791218/IMG_0517_pgnjyl.jpg", alt: "Avadhut Residency - Parking", type: "image" },
  { src: "https://res.cloudinary.com/deagaoa3v/image/upload/q_auto/f_auto/v1777791272/IMG_0518_ppdbyo.jpg", alt: "Avadhut Residency - Surroundings", type: "image" },
  { src: "https://res.cloudinary.com/deagaoa3v/image/upload/q_auto/f_auto/v1777791373/IMG_0521_czvtvv.jpg", alt: "Avadhut Residency - Hall", type: "image" },
  { src: "https://res.cloudinary.com/deagaoa3v/image/upload/q_auto/f_auto/v1777791409/IMG_0523_iovmca.jpg", alt: "Avadhut Residency - Hall Interior", type: "image" },
  { src: "https://res.cloudinary.com/deagaoa3v/image/upload/q_auto/f_auto/v1777791413/IMG_0525_tenr1c.jpg", alt: "Avadhut Residency - Overview", type: "image" },
  { src: "https://res.cloudinary.com/deagaoa3v/image/upload/q_auto/f_auto/v1777791471/IMG_0528_vf33gd.jpg", alt: "Avadhut Residency - Front View", type: "image" },
  { src: "https://res.cloudinary.com/deagaoa3v/image/upload/q_auto/f_auto/v1777791426/IMG_0529_ntumhr.jpg", alt: "Avadhut Residency - Night View", type: "image" },
  { src: "https://res.cloudinary.com/deagaoa3v/image/upload/q_auto/f_auto/v1777791370/menu_k6ntsv.jpg", alt: "Avadhut Residency - Menu", type: "image" },
];

// Masonry-style height assignments for visual variety
const heightClasses = [
  "h-64",
  "h-80",
  "h-72",
  "h-96",
  "h-64",
  "h-80",
  "h-72",
  "h-64",
  "h-96",
  "h-80",
  "h-72",
  "h-64",
  "h-80",
  "h-72",
  "h-96",
  "h-64",
  "h-80",
  "h-72",
  "h-64",
  "h-96",
  "h-80",
  "h-72",
  "h-64",
  "h-80",
  "h-96",
];

export function Gallery() {
  const { t } = useLanguage();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const goNext = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % galleryImages.length);
  }, [lightboxIndex]);

  const goPrev = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex(
      (lightboxIndex - 1 + galleryImages.length) % galleryImages.length
    );
  }, [lightboxIndex]);

  // Keyboard navigation
  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxIndex, goNext, goPrev]);

  // Prevent body scroll when lightbox is open
  useEffect(() => {
    if (lightboxIndex !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [lightboxIndex]);

  return (
    <div className="bg-bg-primary min-h-screen pt-20 sm:pt-24">
      {/* Hero */}
      <section className="relative h-[50vh] flex items-center justify-center text-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://res.cloudinary.com/deagaoa3v/image/upload/q_auto/f_auto/v1777791426/IMG_0529_ntumhr.jpg"
            alt="Avadhut Residency Gallery"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-text-primary/40 to-text-primary/90"></div>
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-4">
          <h1 className="text-surface mb-6">{t("Gallery")}</h1>
          <h4 className="text-surface/90 font-medium max-w-2xl mx-auto">
            {t("Take a look at our property, rooms, and the peaceful atmosphere awaiting you.")}
          </h4>
        </div>
      </section>

      {/* Gallery stats bar */}
      <section className="py-8 bg-bg-secondary border-b border-border">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-text-secondary text-lg">
            <span className="font-semibold text-gold">
              {galleryImages.length}
            </span>
            {t(" photos · Rooms, Facilities, and Surroundings")}
          </p>
        </div>
      </section>

      {/* Masonry Gallery Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
              {galleryImages.map((img, index) => (
                <motion.div
                  key={img.src}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.04,
                    ease: [0.25, 1, 0.5, 1],
                  }}
                  className="break-inside-avoid group cursor-pointer relative rounded-xl overflow-hidden border border-border hover:border-gold/40 transition-colors duration-500"
                  onClick={() => openLightbox(index)}
                >
                  {img.type === "video" ? (
                    <video
                      src={img.src}
                      className={`w-full ${heightClasses[index % heightClasses.length]} object-cover transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105`}
                      autoPlay
                      loop
                      muted
                      playsInline
                    />
                  ) : (
                    <img
                      src={img.src}
                      alt={img.alt}
                      className={`w-full ${heightClasses[index % heightClasses.length]} object-cover transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105`}
                      loading="lazy"
                    />
                  )}
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-text-primary/0 group-hover:bg-text-primary/30 transition-all duration-500 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-surface/90 backdrop-blur-sm p-3 rounded-full">
                      {img.type === "video" ? <Play className="w-6 h-6 text-text-primary" /> : <ZoomIn className="w-6 h-6 text-text-primary" />}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] bg-text-primary/95 backdrop-blur-xl flex items-center justify-center"
            onClick={closeLightbox}
          >
            {/* Close button */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 z-10 bg-surface/10 hover:bg-surface/20 backdrop-blur-sm text-surface p-3 rounded-full transition-colors duration-300"
              aria-label="Close lightbox"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Counter */}
            <div className="absolute top-6 left-6 z-10 bg-surface/10 backdrop-blur-sm text-surface px-4 py-2 rounded-full text-sm font-medium">
              {lightboxIndex + 1} / {galleryImages.length}
            </div>

            {/* Previous button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                goPrev();
              }}
              className="absolute left-4 md:left-8 z-10 bg-surface/10 hover:bg-surface/20 backdrop-blur-sm text-surface p-3 md:p-4 rounded-full transition-all duration-300 hover:scale-110"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6 md:w-8 md:h-8" />
            </button>

            {/* Next button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                goNext();
              }}
              className="absolute right-4 md:right-8 z-10 bg-surface/10 hover:bg-surface/20 backdrop-blur-sm text-surface p-3 md:p-4 rounded-full transition-all duration-300 hover:scale-110"
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6 md:w-8 md:h-8" />
            </button>

            {/* Image / Video */}
            <motion.div
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3, ease: [0.25, 1, 0.5, 1] }}
              className="max-w-[90vw] max-h-[85vh] flex items-center justify-center outline-none"
              onClick={(e) => e.stopPropagation()}
            >
              {galleryImages[lightboxIndex].type === "video" ? (
                <video
                  src={galleryImages[lightboxIndex].src}
                  className="max-w-[90vw] max-h-[85vh] object-contain rounded-lg shadow-2xl"
                  controls
                  autoPlay
                  playsInline
                />
              ) : (
                <img
                  src={galleryImages[lightboxIndex].src}
                  alt={galleryImages[lightboxIndex].alt}
                  className="max-w-[90vw] max-h-[85vh] object-contain rounded-lg shadow-2xl"
                />
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
