import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Globe, Phone } from "lucide-react";
import { WhatsAppIcon } from "../components/icons/WhatsAppIcon";
import { motion, AnimatePresence, useScroll } from "motion/react";
import { useLanguage } from "../i18n/LanguageContext";

export function Navbar() {
  const { t, lang, setLang } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Rooms", path: "/rooms" },
    { name: "Gallery", path: "/gallery" },
    { name: "Amenities", path: "/amenities" },
    { name: "Location", path: "/location" },
    { name: "Contact", path: "/contact" },
  ];

  const isTransparent = isHome && !isScrolled;

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${
        isTransparent
          ? "bg-transparent text-bg-primary"
          : "bg-bg-primary/80 backdrop-blur-xl text-text-primary border-b border-gold/10 shadow-[0_8px_32px_rgba(140,45,25,0.08)]"
      }`}>
        {/* Animated gradient bar on top */}
        <motion.div
          initial={false}
          animate={{ opacity: isScrolled ? 1 : 0.6 }}
          className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-gold via-accent-secondary to-gold bg-[length:200%_100%] animate-gradient"
          style={{ backgroundSize: "200% 100%" }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="flex justify-between items-center h-20 md:h-24">
            {/* Logo + Brand */}
            <Link to="/" className="flex items-center gap-3 group relative" aria-label="Avadhut Residency Bhakta Niwas – Home">
              {/* Glow ring behind logo */}
              <motion.div
                animate={{ scale: [1, 1.08, 1], opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -inset-3 rounded-full bg-gold/20 blur-xl"
              />
              <img
                src="/images/logo.png"
                alt="Avadhut Residency Logo"
                className={`h-12 sm:h-14 md:h-16 w-auto object-contain transition-all duration-500 relative z-10 group-hover:scale-105 rounded-full ${
                  isTransparent
                    ? "ring-2 ring-gold/40 ring-offset-2 ring-offset-accent-primary/50 shadow-[0_0_20px_rgba(212,175,55,0.4)]"
                    : "ring-1 ring-gold/20 shadow-[0_0_15px_rgba(212,175,55,0.15)]"
                }`}
              />
              <span className={`font-serif text-xs sm:text-sm md:text-xl font-semibold tracking-wide relative z-10 transition-all duration-500 ${
                isTransparent
                  ? "text-bg-primary drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]"
                  : "bg-gradient-to-r from-accent-primary to-gold bg-clip-text text-transparent"
              }`}>
                <span className="sm:hidden">{t("Avadhut Residency")}</span>
                <span className="hidden sm:inline">{t("Avadhut Residency Bhakta Niwas")}</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-1 lg:gap-2">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`relative px-3 lg:px-4 py-2 text-sm font-medium tracking-wide rounded-xl transition-all duration-300 group ${
                      isTransparent
                        ? "text-bg-primary/90 hover:text-gold hover:bg-bg-primary/10"
                        : "text-text-primary/80 hover:text-gold hover:bg-gold/5"
                    } ${isActive ? "text-gold" : ""}`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        className={`absolute inset-0 rounded-xl border ${
                          isTransparent ? "border-gold/40 bg-gold/10" : "border-gold/30 bg-gold/5"
                        }`}
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{t(link.name)}</span>
                  </Link>
                );
              })}

              <div className="w-px h-6 bg-gold/20 mx-2" />

              <button
                onClick={() => setLang(lang === 'en' ? 'mr' : 'en')}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl transition-all duration-300 ${
                  isTransparent
                    ? "text-bg-primary/80 hover:text-gold hover:bg-bg-primary/10"
                    : "text-text-primary/70 hover:text-gold hover:bg-gold/5"
                }`}
                title="Toggle Language"
              >
                <Globe className="w-4 h-4" />
                <span className="text-xs font-semibold uppercase">{lang === 'en' ? 'मराठी' : 'EN'}</span>
              </button>

              <div className="flex items-center gap-2 ml-2">
                <a
                  href="tel:9418589888"
                  className="relative bg-gold text-accent-primary px-4 py-2.5 rounded-full font-bold shadow-[0_4px_20px_rgba(212,175,55,0.4)] hover:shadow-[0_8px_30px_rgba(212,175,55,0.6)] transition-all duration-300 hover:scale-105 active:scale-95 group flex items-center gap-1.5 text-sm"
                >
                  <Phone className="w-3.5 h-3.5" />
                  {t("Call")}
                </a>
                <a
                  href="https://wa.me/919418589888?text=Namaste%20%F0%9F%99%8F%20I%20would%20like%20to%20book%20a%20room%20at%20Avadhut%20Residency%20Akkalkot."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative bg-[#25D366] text-white px-4 py-2.5 rounded-full font-bold shadow-[0_4px_20px_rgba(37,211,102,0.4)] hover:shadow-[0_8px_30px_rgba(37,211,102,0.6)] transition-all duration-300 hover:scale-105 active:scale-95 group flex items-center gap-1.5 text-sm"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5" />
                  {t("WhatsApp")}
                </a>
              </div>
            </div>

            {/* Mobile hamburger */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMobileMenuOpen(true)}
                className={`p-2 rounded-xl focus:outline-none transition-all duration-300 ${
                  isTransparent ? "text-bg-primary hover:bg-bg-primary/10" : "text-text-primary hover:bg-gold/5"
                }`}
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>

        {/* Scroll progress bar */}
        <motion.div
          style={{ scaleX: scrollYProgress }}
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-accent-primary via-gold to-accent-secondary origin-left"
        />
      </nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ clipPath: "circle(0% at 100% 0)" }}
            animate={{ clipPath: "circle(150% at 100% 0)" }}
            exit={{ clipPath: "circle(0% at 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
            className="fixed inset-0 z-[60] bg-accent-primary text-bg-primary flex flex-col overflow-hidden"
          >
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none" aria-hidden="true">
              <span className="text-[20rem] text-gold opacity-[0.08] font-serif select-none font-bold">श्री स्वामी समर्थ</span>
            </div>

            {/* Mobile header */}
            <div className="flex justify-between items-center p-6 h-20 relative z-10">
              <span className="font-serif text-xl font-semibold text-gold">{t("Avadhut Residency")}</span>
              <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 rounded-full hover:bg-bg-primary/10 transition-colors">
                <X className="w-7 h-7 text-bg-primary" />
              </button>
            </div>

            {/* Mobile links */}
            <div className="flex flex-col items-center justify-center flex-grow gap-6 px-6 relative z-10">
              <button
                onClick={() => { setLang(lang === 'en' ? 'mr' : 'en'); setIsMobileMenuOpen(false); }}
                className="flex items-center gap-2 text-xl font-medium tracking-wide mb-2 text-gold hover:text-bg-primary transition-colors"
              >
                <Globe className="w-5 h-5" />
                <span>{lang === 'en' ? 'मराठी मध्ये वाचा' : 'Read in English'}</span>
              </button>

              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08, ease: "easeOut" }}
                >
                  <Link
                    to={link.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`text-3xl md:text-4xl font-serif font-medium tracking-wide transition-all duration-300 hover:text-gold block text-center ${
                      location.pathname === link.path ? "text-gold" : "text-bg-primary/90"
                    }`}
                  >
                    {t(link.name)}
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, ease: "easeOut" }}
                className="mt-6 flex gap-4 w-full max-w-xs"
              >
                <a
                  href="tel:9418589888"
                  className="flex-1 bg-gold text-accent-primary px-4 py-4 rounded-full font-bold shadow-lg text-center text-lg flex justify-center items-center gap-2 group hover:scale-105 active:scale-95 transition-transform"
                >
                  <Phone className="w-5 h-5" />
                  {t("Call")}
                </a>
                <a
                  href="https://wa.me/919418589888?text=Namaste%20%F0%9F%99%8F%20I%20would%20like%20to%20book%20a%20room%20at%20Avadhut%20Residency%20Akkalkot."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-[#25D366] text-white px-4 py-4 rounded-full font-bold shadow-lg text-center text-lg flex justify-center items-center gap-2 group hover:scale-105 active:scale-95 transition-transform"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                  {t("WhatsApp")}
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
