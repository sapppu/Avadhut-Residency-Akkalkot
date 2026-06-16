import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, Quote } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";

interface Review {
  name: string;
  initial: string;
  rating: number;
  review: string;
}

export function TestimonialCarousel({ reviews }: { reviews: Review[] }) {
  const { t } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % reviews.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [reviews.length]);

  return (
    <div className="relative w-full h-[380px] sm:h-[420px] md:h-[400px]">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
          className="absolute inset-0 bg-surface p-5 sm:p-8 md:p-10 rounded-xl border border-border border-l-4 border-l-accent-primary flex flex-col shadow-sm"
        >
          {/* Google badge */}
          <div className="flex items-center gap-2 mb-3 sm:mb-6 flex-shrink-0">
            <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
            </svg>
            <span className="text-xs font-medium text-text-secondary tracking-wide uppercase">
              {t("Google Review")}
            </span>
          </div>

          {/* Reviewer info */}
          <div className="flex items-center gap-3 sm:gap-5 mb-3 sm:mb-6 flex-shrink-0">
            <div className="w-10 h-10 sm:w-14 sm:h-14 bg-accent-primary/10 rounded-full flex items-center justify-center text-accent-primary font-serif text-lg sm:text-2xl font-bold flex-shrink-0">
              {reviews[currentIndex].initial}
            </div>
            <div>
              <h6 className="font-bold text-base mb-1">
                {t(reviews[currentIndex].name)}
              </h6>
              <div className="flex text-accent-primary">
                {[...Array(reviews[currentIndex].rating)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-current" />
                ))}
              </div>
            </div>
          </div>

          {/* Quote */}
          <div className="relative flex-grow overflow-y-auto pr-2 custom-scrollbar">
            <Quote className="w-8 h-8 text-accent-primary/15 absolute -top-1 -left-1" />
            <p className="text-text-secondary italic leading-relaxed pl-4 sm:pl-6 text-sm sm:text-lg">
              "{t(reviews[currentIndex].review)}"
            </p>
          </div>
        </motion.div>
      </AnimatePresence>
      
      {/* Pagination indicators */}
      <div className="absolute -bottom-8 left-0 right-0 flex justify-center gap-2">
        {reviews.map((_, idx) => (
          <div 
            key={idx} 
            className={`h-1.5 rounded-full transition-all duration-300 ${idx === currentIndex ? "w-6 bg-accent-primary" : "w-2 bg-text-secondary/30"}`}
          />
        ))}
      </div>
    </div>
  );
}
