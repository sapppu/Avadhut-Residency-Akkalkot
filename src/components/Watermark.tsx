import { motion } from "motion/react";
import { Phone } from "lucide-react";

export function Watermark() {
  return (
    <div className="w-full bg-bg-primary pt-12 pb-12 flex justify-center items-center overflow-hidden relative border-t border-border/40">
      {/* Decorative background accents */}
      <motion.div 
        animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.1, 1] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-accent-primary/20 via-transparent to-transparent pointer-events-none" 
      />
      
      <div className="relative z-10 flex flex-col items-center w-full px-4">
        <motion.div
          animate={{ y: [0, -3, 0], boxShadow: ["0px 10px 30px rgba(212,175,55,0.15)", "0px 20px 40px rgba(212,175,55,0.3)", "0px 10px 30px rgba(212,175,55,0.15)"] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col md:flex-row items-center gap-6 px-6 sm:px-10 py-5 rounded-3xl sm:rounded-full bg-gradient-to-r from-gold via-[#FFF2CD] to-gold transition-all duration-700 shadow-xl group max-w-full"
        >
          <div className="flex flex-col items-center md:items-end text-center md:text-right">
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-accent-primary font-bold mb-1 opacity-80">
              Engineered & Crafted by
            </span>
            <span className="font-serif text-2xl sm:text-3xl font-bold tracking-widest text-accent-primary drop-shadow-[0_1px_1px_rgba(255,255,255,0.5)] whitespace-nowrap">
              MR.Samarth Birajdar
            </span>
          </div>
          
          <div className="hidden md:block w-[2px] h-14 bg-accent-primary/20 mx-2" />
          <div className="md:hidden w-24 h-[2px] bg-accent-primary/20 my-1" />
          
          <div className="flex items-center gap-5">
            {/* Instagram Button */}
            <motion.a 
              href="https://www.instagram.com/samarth.b20/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.15, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
              className="relative p-2.5 rounded-full bg-white/40 backdrop-blur-sm border border-white/60 hover:bg-white hover:shadow-[0_0_20px_rgba(255,255,255,0.8)] transition-all duration-300 flex items-center justify-center group/icon"
            >
              <img 
                src="/images/Instagram_logo_2016.svg.webp" 
                alt="Instagram" 
                className="w-7 h-7 sm:w-8 sm:h-8 object-contain transition-transform duration-300 group-hover/icon:scale-110"
                loading="lazy"
              />
            </motion.a>

            {/* Gmail Button (Real Logo) */}
            <motion.a 
              href="mailto:samsmak02@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.15, rotate: -5 }}
              whileTap={{ scale: 0.95 }}
              className="relative p-2.5 rounded-full bg-white/40 backdrop-blur-sm border border-white/60 hover:bg-white hover:shadow-[0_0_20px_rgba(255,255,255,0.8)] transition-all duration-300 flex items-center justify-center group/icon"
            >
              <img 
                src="/images/gmail-logo.svg" 
                alt="Gmail" 
                className="w-7 h-7 sm:w-8 sm:h-8 object-contain transition-transform duration-300 group-hover/icon:scale-110"
                loading="lazy"
              />
            </motion.a>

            {/* Phone Button */}
            <motion.a 
              href="tel:8329908607"
              whileHover={{ scale: 1.15, rotate: 10 }}
              whileTap={{ scale: 0.95 }}
              className="relative p-2.5 rounded-full bg-white/40 backdrop-blur-sm border border-white/60 hover:bg-white hover:shadow-[0_0_20px_rgba(255,255,255,0.8)] transition-all duration-300 flex items-center justify-center group/icon text-gold hover:text-accent-primary"
              title="Call us: 8329908607"
            >
              <Phone className="w-7 h-7 sm:w-8 sm:h-8 transition-transform duration-300 group-hover/icon:scale-110 p-1" />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
