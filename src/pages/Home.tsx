import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router-dom";
import {
  MapPin,
  Phone,
  Star,
  Zap,
  Car,
  ArrowUpCircle,
  Clock,
  Quote,
  Navigation,
  ExternalLink,
} from "lucide-react";
import { WhatsAppIcon } from "../components/icons/WhatsAppIcon";
import { ScrollReveal } from "../components/ScrollReveal";
import { ImageReveal } from "../components/ImageReveal";
import { ImageSlider } from "../components/ImageSlider";
import { FAQAccordion } from "../components/FAQAccordion";
import { TestimonialCarousel } from "../components/TestimonialCarousel";
import { useLanguage } from "../i18n/LanguageContext";

const reviews = [
  {
    name: "Dinesh Parab",
    initial: "D",
    rating: 5,
    review:
      "Strategically located at the correct location, this hotel is a must stay place. Safe for a family as they give room only to families. The room itself a 1 bhk, spacious. A family of 7 can be comfortable. The service will give you a cozy family like feeling.",
  },
  {
    name: "Swapnaj Tolnure",
    initial: "S",
    rating: 5,
    review:
      "Excellent choice for devotees! Clean rooms, peaceful atmosphere, and friendly staff. Their satvik food is fresh and prepared with care. Its proximity to the temple makes it incredibly convenient. Highly recommended!",
  },
  {
    name: "Sagarika Raul",
    initial: "S",
    rating: 5,
    review:
      "I really enjoyed my stay here! The room was super clean and cozy, and the staff were friendly and always ready to help. The hotel's location made it easy to get around.",
  },
  {
    name: "Rajesh Kulkarni",
    initial: "R",
    rating: 5,
    review:
      "One of the best bhakta niwas near Swami Samarth Mandir. Rooms are well-maintained with attached bathrooms and hot water. The vegetarian restaurant on site serves delicious home-style food. Will definitely come back.",
  },
  {
    name: "Priya Deshmukh",
    initial: "P",
    rating: 4,
    review:
      "Good budget-friendly option for families visiting Akkalkot. Rooms are neat and hygienic, staff is polite. The location on Maindargi Road is very convenient. Parking facility is a big plus.",
  },
  {
    name: "Amit Joshi",
    initial: "A",
    rating: 5,
    review:
      "Stayed here with my family of 5 during our Akkalkot yatra. The 1 BHK flat was perfect — spacious, clean, and well-ventilated. The staff made us feel at home. Excellent value for money!",
  },
  {
    name: "Meera Patil",
    initial: "M",
    rating: 4,
    review:
      "Very decent accommodation for pilgrims. The rooms are clean with all basic amenities. Pure veg restaurant serves tasty food. Just a short ride from Swami Samarth Samadhi Math. Recommended for devotees.",
  },
  {
    name: "Suresh Bhosale",
    initial: "S",
    rating: 5,
    review:
      "We have been visiting Akkalkot for years and Avadhut Residency is our go-to stay every time. The 24-hour front desk, elevator, and power backup make it hassle-free. Jai Swami Samarth!",
  },
];

const roomPreviews = [
  {
    name: "AC Room",
    images: ["https://res.cloudinary.com/deagaoa3v/image/upload/q_auto/f_auto/v1777791272/IMG_0518_ppdbyo.jpg"],
    description:
      "Perfect for couples or small families. Attached bathroom, clean linens.",
  },
  {
    name: "Non-AC Room",
    images: ["https://res.cloudinary.com/deagaoa3v/image/upload/q_auto/f_auto/v1777791426/IMG_0529_ntumhr.jpg"],
    description:
      "Budget-friendly comfort with excellent ventilation and all basic amenities.",
  },
  {
    name: "1 BHK AC Flat",
    images: [
      "https://res.cloudinary.com/deagaoa3v/image/upload/q_auto/f_auto/v1777791093/IMG_0441_odfwsl.jpg",
      "https://res.cloudinary.com/deagaoa3v/image/upload/q_auto/f_auto/v1778932326/IMG_0465_tmzdug.jpg",
      "https://res.cloudinary.com/deagaoa3v/image/upload/q_auto/f_auto/v1777791218/IMG_0517_pgnjyl.jpg"
    ],
    description:
      "Premium spacious setup with air conditioning for larger families or groups traveling together.",
    badge: "Flat",
  },
  {
    name: "1 BHK Non-AC Flat",
    images: [
      "https://res.cloudinary.com/deagaoa3v/image/upload/q_auto/f_auto/v1777791317/IMG_0511_gwh137.jpg",
      "https://res.cloudinary.com/deagaoa3v/image/upload/q_auto/f_auto/v1777791196/IMG_0505_u63hfr.jpg"
    ],
    description:
      "Spacious setup for larger families or groups traveling together.",
    badge: "Flat",
  },
];

const routeData = [
  {
    id: "temple",
    label: "Swami Samarth Mandir",
    icon: "🛕",
    coords: "Swami+Samarth+Mandir+Akkalkot",
    distance: "~1 km",
    time: "3-5 min",
    description: "From the main temple gate, head south on Mandir Road toward Maindargi Road. Turn right onto Maindargi Road. Avadhut Residency is 500m ahead on your left.",
  },
  {
    id: "samadhi",
    label: "Samadhi Math",
    icon: "🪷",
    coords: "Shri+Swami+Samarth+Samadhi+Math+Akkalkot",
    distance: "~1.5 km",
    time: "3-5 min",
    description: "Exit the Samadhi Math premises onto the main road. Head east toward Akkalkot-Maindargi Road. Continue straight for 1.5 km. The residency will be on your right.",
  },
  {
    id: "akkalkot-station",
    label: "Akkalkot Railway Station",
    icon: "🚂",
    coords: "Akkalkot+Road+Railway+Station",
    distance: "~12 km",
    time: "15-20 min",
    description: "From Akkalkot Road Railway Station (Kadabgaon), head toward Akkalkot town via the main road. Continue through the town onto Maindargi Road. Avadhut Residency is on your right.",
  },
  {
    id: "solapur-station",
    label: "Solapur Railway Station",
    icon: "🚆",
    coords: "Solapur+Railway+Station",
    distance: "~40 km",
    time: "45-60 min",
    description: "From Solapur Railway Station, take the Solapur-Akkalkot Highway (NH548) heading southeast toward Akkalkot. After 38 km, enter Akkalkot town and continue onto Maindargi Road — Avadhut Residency is on your right.",
  },
];

function RouteMapTabs() {
  const [active, setActive] = useState(0);
  const { t } = useLanguage();

  return (
    <div className="max-w-6xl mx-auto">
      {/* Tab Navigation */}
      <div className="flex flex-nowrap sm:flex-wrap justify-start sm:justify-center gap-1.5 sm:gap-2 md:gap-3 mb-8 sm:mb-10 overflow-x-auto pb-2 sm:pb-0 scrollbar-none">
        {routeData.map((route, i) => (
          <motion.button
            key={route.id}
            onClick={() => setActive(i)}
            whileTap={{ scale: 0.97 }}
            className={`relative px-3 sm:px-4 md:px-6 py-2 sm:py-3 rounded-xl sm:rounded-2xl text-[11px] sm:text-sm md:text-base font-medium transition-all duration-300 flex items-center gap-1 sm:gap-2 flex-shrink-0 ${active === i
              ? "bg-accent-primary text-bg-primary shadow-lg shadow-accent-primary/25"
              : "bg-surface text-text-secondary border border-border hover:border-gold/30 hover:text-accent-primary"
              }`}
          >
            <span className="text-sm sm:text-lg">{route.icon}</span>
            <span className="hidden sm:inline whitespace-nowrap">{route.label}</span>
            <span className="sm:hidden whitespace-nowrap">{route.label.split(" ").slice(0, 2).join(" ")}</span>
            <span className={`text-[10px] sm:text-xs font-semibold px-1.5 sm:px-2 py-0.5 rounded-full flex-shrink-0 ${active === i ? "bg-gold/20 text-gold" : "bg-gold/10 text-gold"
              }`}>
              {route.distance}
            </span>
          </motion.button>
        ))}
      </div>

      {/* Animated Map Panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.98 }}
          transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
          className="grid grid-cols-1 lg:grid-cols-5 gap-0 rounded-3xl overflow-hidden border border-border shadow-soft bg-surface"
        >
          {/* Info Panel */}
          <div className="lg:col-span-2 bg-accent-primary p-8 md:p-10 flex flex-col justify-between relative order-2 lg:order-1">
            <div className="absolute inset-0 opacity-[0.04] pointer-events-none"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
              }}
            />
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gold/20 flex items-center justify-center text-xl sm:text-2xl flex-shrink-0">
                  {routeData[active].icon}
                </div>
                <div className="min-w-0">
                  <h4 className="text-bg-primary text-sm sm:text-lg font-serif font-semibold truncate">{routeData[active].label}</h4>
                  <div className="flex items-center gap-2 sm:gap-3 mt-1">
                    <span className="text-gold text-xs sm:text-sm font-medium whitespace-nowrap">{routeData[active].distance}</span>
                    <span className="w-1 h-1 rounded-full bg-gold/40 flex-shrink-0"></span>
                    <span className="text-bg-primary/70 text-xs sm:text-sm whitespace-nowrap">{routeData[active].time}</span>
                  </div>
                </div>
              </div>

              <div className="border-l-2 border-gold/40 pl-3 sm:pl-5 mb-6 sm:mb-8">
                <p className="text-bg-primary/85 text-xs sm:text-sm leading-relaxed">
                  {routeData[active].description}
                </p>
              </div>

              <div className="space-y-2 sm:space-y-3">
                <div className="flex items-center gap-2 sm:gap-3 text-bg-primary/80 text-xs sm:text-sm">
                  <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-gold/15 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-3 h-3 sm:w-4 sm:h-4 text-gold" />
                  </div>
                  <span className="font-serif truncate">Avadhut Residency Bhakta Niwas</span>
                </div>
                <div className="flex items-center gap-2 sm:gap-3 text-bg-primary/80 text-xs sm:text-sm">
                  <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-gold/15 flex items-center justify-center flex-shrink-0">
                    <Navigation className="w-3 h-3 sm:w-4 sm:h-4 text-gold" />
                  </div>
                  <span className="truncate">Maindargi Road, Akkalkot</span>
                </div>
              </div>
            </div>

            <a
              href={`https://www.google.com/maps/dir/${routeData[active].coords}/Avadhut+Residency,+Maindargi+Road,+Akkalkot`}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 bg-gold text-accent-primary px-5 sm:px-6 py-3 sm:py-3.5 rounded-xl font-bold inline-flex items-center justify-center gap-2 sm:gap-3 hover-spring shadow-lg text-xs sm:text-sm group mt-6 sm:mt-8"
            >
              <Navigation className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="whitespace-nowrap">{t("Get Directions")}</span>
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                className="inline-block"
              >→</motion.span>
            </a>
          </div>

          {/* Map Embed */}
          <div className="lg:col-span-3 h-[300px] sm:h-[350px] md:h-[450px] lg:h-auto min-h-[300px] sm:min-h-[400px] order-1 lg:order-2 relative">
            <motion.iframe
              key={active}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              src={`https://maps.google.com/maps?saddr=${routeData[active].coords}&daddr=Avadhut+Residency,+Maindargi+Road,+Akkalkot&output=embed`}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              title={`Route from ${routeData[active].label} to Avadhut Residency`}
              className="w-full h-full"
            />
            {/* Map overlay gradient */}
            <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-accent-primary/5 to-transparent pointer-events-none" />
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Quick distance summary */}
      <div className="grid grid-cols-4 gap-1.5 sm:gap-3 mt-4 sm:mt-8">
        {routeData.map((route, i) => (
          <motion.button
            key={route.id}
            onClick={() => setActive(i)}
            whileHover={{ scale: 1.02 }}
            className={`p-2 sm:p-4 rounded-xl text-center transition-all duration-300 ${active === i
              ? "bg-accent-primary text-bg-primary shadow-md"
              : "bg-surface border border-border text-text-secondary hover:border-gold/30"
              }`}
          >
            <div className="text-base sm:text-xl mb-0.5 sm:mb-1">{route.icon}</div>
            <div className="text-[10px] sm:text-xs font-semibold leading-tight">{route.label.split(" ").slice(0, 2).join(" ")}</div>
            <div className={`text-[10px] sm:text-xs mt-0.5 font-medium ${active === i ? "text-gold" : "text-gold"}`}>{route.distance}</div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}

export function Home() {
  const { t } = useLanguage();
  return (
    <div className="bg-bg-primary">
      {/* GOLD MARQUEE BANNER */}
      <div className="fixed top-20 md:top-24 left-0 right-0 z-40 bg-accent-secondary text-bg-primary text-[10px] sm:text-xs font-semibold py-1 overflow-hidden">
        <div className="animate-marquee whitespace-nowrap inline-block">
          {Array.from({ length: 4 }).map((_, i) => (
            <span key={i}>
              <span className="mx-6">🪷</span>
              <span className="mx-6">श्री स्वामी समर्थ</span>
              <span className="mx-6">🪷</span>
              <span className="mx-6">Avadhut Residency Bhakta Niwas — Akkalkot</span>
              <span className="mx-6">✦</span>
              <span className="mx-6">श्री स्वामी समर्थ</span>
              <span className="mx-6">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* SECTION 1: HERO */}
      <section className="relative min-h-[80dvh] sm:min-h-[90dvh] md:min-h-[100dvh] w-full flex flex-col justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/hero-bg.jpg"
            alt="Avadhut Residency Exterior"
            className="w-full h-full object-cover object-[75%_20%] sm:object-[65%_20%] md:object-[55%_25%] lg:object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-accent-primary/20 via-accent-primary/45 to-accent-primary/90"></div>
        </div>

        {/* Swami Samarth Transparent Watermark */}
        <div className="absolute inset-0 z-[1] flex items-center justify-center pointer-events-none overflow-hidden" aria-hidden="true">
          <span className="text-[clamp(5rem,20vw,22rem)] text-gold/8 font-serif select-none leading-none font-bold whitespace-nowrap tracking-wider">
            श्री स्वामी समर्थ
          </span>
        </div>

        <div className="relative z-10 max-w-7xl w-full mx-auto px-4 md:px-8 lg:px-12 pt-20 sm:pt-28 md:pt-32 pb-12 sm:pb-16 md:pb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.25, 1, 0.5, 1] }}
            className="max-w-3xl flex flex-col gap-3 sm:gap-5 md:gap-8 text-center md:text-left items-center md:items-start"
          >
            <div className="inline-flex items-center gap-2 sm:gap-3 bg-gold/20 backdrop-blur-sm px-3 sm:px-5 py-1.5 sm:py-2 rounded-full border border-gold/30">
              <span className="text-gold text-[10px] sm:text-sm">🪷</span>
              <span className="text-bg-primary font-semibold tracking-wide text-[10px] sm:text-xs uppercase">
                {t("Akkalkot · Swami Samarth Devotee Stay")}
              </span>
              <span className="text-gold text-[10px] sm:text-sm">🪷</span>
            </div>

            <h1 className="text-bg-primary text-2xl sm:text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-tight drop-shadow-lg">
              {t("Avadhut Residency Bhakta Niwas")}
            </h1>

            <div className="flex items-center gap-2 sm:gap-3 text-gold">
              <span className="h-px w-6 sm:w-8 bg-gold/50"></span>
              <span className="text-sm sm:text-lg md:text-xl italic font-serif">श्री स्वामी समर्थ</span>
              <span className="h-px w-6 sm:w-8 bg-gold/50"></span>
            </div>

            <h4 className="text-bg-primary/90 font-medium text-xs sm:text-lg md:text-xl lg:text-2xl max-w-2xl drop-shadow">
              {t("Comfortable, clean, and peaceful — 1km from Swami Samarth Mandir")}
            </h4>

            <div className="inline-flex items-center gap-2 sm:gap-3 bg-bg-primary/15 backdrop-blur-md px-3 sm:px-5 py-1.5 sm:py-2.5 rounded-full border border-gold/30">
              <Star className="w-4 h-4 sm:w-5 sm:h-5 text-gold fill-gold" />
              <span className="text-bg-primary font-medium tracking-wide text-xs sm:text-sm">
                {t("4.4 / 5 · 10,000+ Devotees Stayed")}
              </span>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6, ease: [0.25, 1, 0.5, 1] }}
              className="flex flex-wrap gap-3 sm:gap-4 justify-center md:justify-start w-full"
            >
              <a
                href="tel:9418589888"
                className="bg-gold text-accent-primary px-5 sm:px-6 py-2.5 sm:py-4 rounded-full font-bold shadow-[0_4px_25px_rgba(212,175,55,0.5)] hover-spring inline-flex justify-center items-center gap-2 group text-xs sm:text-base"
              >
                <Phone className="w-4 h-4" />
                {t("Call")}
              </a>
              <a
                href="https://wa.me/919418589888?text=Namaste%20%F0%9F%99%8F%20I%20would%20like%20to%20book%20a%20room%20at%20Avadhut%20Residency%20Akkalkot."
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] text-white px-5 sm:px-6 py-2.5 sm:py-4 rounded-full font-bold shadow-[0_4px_25px_rgba(37,211,102,0.5)] hover-spring inline-flex justify-center items-center gap-2 group text-xs sm:text-base"
              >
                <WhatsAppIcon className="w-4 h-4" />
                {t("WhatsApp")}
              </a>
              <Link
                to="/rooms"
                className="bg-transparent border-2 border-bg-primary/60 text-bg-primary px-5 sm:px-8 py-2.5 sm:py-4 rounded-full font-medium backdrop-blur-sm hover:bg-bg-primary/10 transition-colors duration-300 inline-flex justify-center items-center text-xs sm:text-lg"
              >
                {t("View Rooms")}
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-24 sm:h-32 bg-gradient-to-t from-bg-primary to-transparent z-10"></div>
      </section>

      {/* SECTION 2: TRUST STRIP */}
      <section className="bg-bg-primary border-t-2 border-gold/30 border-b border-border py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-4 sm:gap-8 text-text-primary">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4">
              <div className="rounded-full bg-gold/15 p-2 sm:p-2.5">
                <Zap className="w-4 h-4 sm:w-5 sm:h-5 text-gold flex-shrink-0" />
              </div>
              <span className="font-medium text-[11px] sm:text-sm md:text-base tracking-wide text-center sm:text-left">
                {t("Power Backup")}
              </span>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4">
              <div className="rounded-full bg-gold/15 p-2 sm:p-2.5">
                <Car className="w-4 h-4 sm:w-5 sm:h-5 text-gold flex-shrink-0" />
              </div>
              <span className="font-medium text-[11px] sm:text-sm md:text-base tracking-wide text-center sm:text-left">
                {t("Free Parking")}
              </span>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4">
              <div className="rounded-full bg-gold/15 p-2 sm:p-2.5">
                <ArrowUpCircle className="w-4 h-4 sm:w-5 sm:h-5 text-gold flex-shrink-0" />
              </div>
              <span className="font-medium text-[11px] sm:text-sm md:text-base tracking-wide text-center sm:text-left">
                {t("Elevator")}
              </span>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4">
              <div className="rounded-full bg-gold/15 p-2 sm:p-2.5">
                <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-gold flex-shrink-0" />
              </div>
              <span className="font-medium text-[11px] sm:text-sm md:text-base tracking-wide text-center sm:text-left">
                {t("24-Hour Staff")}
              </span>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4">
              <div className="rounded-full bg-gold/15 p-2 sm:p-2.5">
                <Star className="w-4 h-4 sm:w-5 sm:h-5 text-gold fill-gold flex-shrink-0" />
              </div>
              <span className="font-medium text-[11px] sm:text-sm md:text-base tracking-wide text-center sm:text-left">
                {t("4.4★ Google Rated")}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: ROOMS PREVIEW */}
      <section className="py-16 sm:py-24 md:py-32 bg-bg-secondary bg-noise bg-marigold-pattern">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <div className="flex items-center justify-center gap-4 mb-6">
              <span className="h-px w-12 bg-gold/40"></span>
              <span className="text-gold text-lg">🪷</span>
              <span className="h-px w-12 bg-gold/40"></span>
            </div>
            <h2 className="text-text-primary">{t("Choose Your Stay")}</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {roomPreviews.map((room) => (
              <div
                key={room.name}
                className="bg-surface rounded-2xl overflow-hidden border border-border transition-all duration-500 hover:border-gold/40 hover:shadow-soft group flex flex-col"
              >
                <ImageReveal className="h-80 sm:h-96 relative">
                  <ImageSlider
                    images={room.images}
                    interval={4000}
                    className="w-full h-full"
                    imageClassName="transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105"
                  />
                  <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-gold/10 to-transparent pointer-events-none z-10"></div>
                  {room.badge && (
                    <div className="absolute top-4 left-4 z-10 bg-gold text-accent-primary px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 shadow-lg">
                      <span>🏠</span> {room.badge}
                    </div>
                  )}
                </ImageReveal>
                <div className="p-8 flex flex-col flex-grow">
                  <h3 className="mb-3">{t(room.name)}</h3>
                  <p className="text-text-secondary mb-8 flex-grow leading-relaxed">
                    {t(room.description)}
                  </p>
                  <div className="flex justify-end items-center pt-6 border-t border-border/50">
                    <Link
                      to="/rooms"
                      className="border border-accent-primary/30 px-4 py-1.5 rounded-full text-sm text-accent-primary font-medium hover:bg-accent-primary hover:text-bg-primary transition-colors duration-300 inline-flex items-center gap-1 group/link"
                    >
                      {t("View Details")}{" "}
                      <span className="inline-block transition-transform duration-300 group-hover/link:translate-x-1">
                        →
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* SECTION 4: ANIMATED ROUTE MAPS */}
      <section className="py-16 sm:py-24 md:py-32 bg-bg-primary swami-watermark">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <div className="flex items-center justify-center gap-4 mb-6">
                <span className="h-px w-12 bg-gold/40"></span>
                <span className="text-gold text-lg">🛕</span>
                <span className="h-px w-12 bg-gold/40"></span>
              </div>
              <h2 className="text-text-primary">{t("Find Your Way to Avadhut Residency")}</h2>
              <p className="text-text-secondary text-lg mt-4 max-w-2xl mx-auto">
                {t("Get step-by-step directions from key landmarks around Akkalkot.")}
              </p>
            </div>
          </ScrollReveal>

          <RouteMapTabs />
        </div>
      </section>

      {/* SECTION 5: FLATS HIGHLIGHT */}
      <section className="py-14 sm:py-20 bg-gradient-to-r from-gold/5 via-gold/10 to-gold/5 border-y border-gold/20">
        <ScrollReveal className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-2 sm:gap-3 mb-4">
            <span className="text-xl sm:text-2xl">🏠</span>
            <span className="text-xl sm:text-2xl">🪷</span>
            <span className="text-xl sm:text-2xl">🏠</span>
          </div>
          <h3 className="text-text-primary mb-3 sm:mb-4 text-2xl sm:text-3xl">{t("Spacious 1 BHK Flats Available")}</h3>
          <p className="text-text-secondary text-sm sm:text-lg max-w-2xl mx-auto mb-8 sm:mb-10">
            {t("Perfect for families and groups — AC & Non-AC options with attached bathrooms, living area, and daily housekeeping.")}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 max-w-4xl mx-auto">
            <div className="bg-surface rounded-2xl overflow-hidden border border-border hover:border-gold/40 transition-all duration-500 group">
              <ImageReveal className="h-48 sm:h-64 relative">
                <img
                  src="https://res.cloudinary.com/deagaoa3v/image/upload/q_auto/f_auto/v1777791093/IMG_0441_odfwsl.jpg"
                  alt="1 BHK AC Flat"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-accent-primary/40 to-transparent"></div>
                <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 bg-gold text-accent-primary px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-xs sm:text-sm font-bold">
                  AC
                </div>
              </ImageReveal>
              <div className="p-4 sm:p-6">
                <h4 className="mb-1 sm:mb-2 text-lg sm:text-2xl">{t("1 BHK AC Flat")}</h4>
                <p className="text-text-secondary text-xs sm:text-sm mb-3 sm:mb-4 line-clamp-2 sm:line-clamp-none">
                  {t("Premium spacious setup with air conditioning for larger families or groups traveling together.")}
                </p>
                <Link to="/rooms" className="text-gold font-semibold text-xs sm:text-sm inline-flex items-center gap-1 group/link">
                  {t("View Details")} <span className="inline-block transition-transform group-hover/link:translate-x-1">→</span>
                </Link>
              </div>
            </div>
            <div className="bg-surface rounded-2xl overflow-hidden border border-border hover:border-gold/40 transition-all duration-500 group">
              <ImageReveal className="h-48 sm:h-64 relative">
                <img
                  src="https://res.cloudinary.com/deagaoa3v/image/upload/q_auto/f_auto/v1777791317/IMG_0511_gwh137.jpg"
                  alt="1 BHK Non-AC Flat"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-accent-primary/40 to-transparent"></div>
                <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 bg-bg-primary text-accent-primary border border-accent-primary/30 px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-xs sm:text-sm font-bold">
                  Non-AC
                </div>
              </ImageReveal>
              <div className="p-4 sm:p-6">
                <h4 className="mb-1 sm:mb-2 text-lg sm:text-2xl">{t("1 BHK Non-AC Flat")}</h4>
                <p className="text-text-secondary text-xs sm:text-sm mb-3 sm:mb-4 line-clamp-2 sm:line-clamp-none">
                  {t("Spacious setup for larger families or groups traveling together.")}
                </p>
                <Link to="/rooms" className="text-gold font-semibold text-xs sm:text-sm inline-flex items-center gap-1 group/link">
                  {t("View Details")} <span className="inline-block transition-transform group-hover/link:translate-x-1">→</span>
                </Link>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* SECTION 6: REAL GOOGLE REVIEWS */}
      <section className="py-16 sm:py-24 md:py-32 bg-bg-secondary bg-noise bg-saffron-stripes border-y border-border/50 overflow-hidden">
        <ScrollReveal className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-4 mb-6">
              <span className="h-px w-12 bg-gold/40"></span>
              <span className="text-gold text-lg">✦</span>
              <span className="h-px w-12 bg-gold/40"></span>
            </div>
            <h2 className="mb-6">{t("What Devotees Say")}</h2>
            <a
              href="https://search.google.com/local/reviews?placeid=ChIJHbOHtIQJxjsRZqknDXx01BY"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-gold text-accent-primary px-6 py-3 rounded-full font-semibold hover:shadow-[0_4px_20px_rgba(212,175,55,0.4)] hover:scale-105 active:scale-95 transition-all duration-300 group"
            >
              <Star className="w-5 h-5 fill-current" />
              <span className="font-medium tracking-wide">
                {t("4.4 / 5 on Google · 200+ Reviews")}
              </span>
              <ExternalLink className="w-4 h-4 opacity-60 group-hover:opacity-100 transition-opacity" />
            </a>
          </div>

          <div className="relative w-full">
            <TestimonialCarousel reviews={reviews.filter(r => r.rating >= 4)} />
          </div>

          <div className="text-center mt-14">
            <a
              href="https://search.google.com/local/reviews?placeid=ChIJHbOHtIQJxjsRZqknDXx01BY"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 border-2 border-accent-primary/30 text-accent-primary px-8 py-4 rounded-full font-bold hover:bg-accent-primary hover:text-bg-primary transition-all duration-300 group text-sm sm:text-base"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
              </svg>
              {t("Read All Google Reviews")}
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
          </div>
        </ScrollReveal>
      </section>

      {/* SECTION 7: FAQ */}
      <section className="py-16 sm:py-24 md:py-32 bg-bg-primary">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-4 mb-6">
              <span className="h-px w-12 bg-gold/40"></span>
              <span className="text-gold text-sm">✦</span>
              <span className="h-px w-12 bg-gold/40"></span>
            </div>
            <h2 className="mb-4">{t("Frequently Asked Questions")}</h2>
            <p className="text-text-secondary text-lg">
              {t("Everything you need to know about your stay.")}
            </p>
          </div>
          <FAQAccordion />
        </ScrollReveal>
      </section>

      {/* SECTION 8: BOOKING CTA BAND */}
      <section className="py-16 sm:py-24 md:py-32 bg-gradient-to-br from-accent-primary via-[#A04020] to-accent-secondary text-center relative overflow-hidden w-full">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none" aria-hidden="true">
          <span className="text-[20rem] text-bg-primary opacity-[0.04] font-serif select-none font-bold tracking-widest">श्री स्वामी समर्थ</span>
        </div>
        <ScrollReveal className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h2 className="text-bg-primary mb-8">{t("Ready to Begin Your Yatra?")}</h2>
          <p className="text-bg-primary/80 text-xl mb-12 font-light">
            {t("Call us or book online — 24-hour availability, simple and fast.")}
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a
              href="tel:9418589888"
              className="bg-gold text-accent-primary px-10 py-5 rounded-full font-bold shadow-[0_4px_25px_rgba(212,175,55,0.5)] hover-spring flex items-center justify-center gap-3 text-lg group"
            >
              <Phone className="w-5 h-5" /> {t("Call: 9418589888")}
            </a>
            <a
              href="https://wa.me/919418589888"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] text-white border-none px-10 py-5 rounded-full font-medium hover-spring flex items-center justify-center gap-3 text-lg"
            >
              <WhatsAppIcon className="w-5 h-5" /> {t("WhatsApp Us")}
            </a>
          </div>
          <p className="font-serif italic text-gold/60 text-sm mt-10 font-semibold">
            जय स्वामी समर्थ · Akkalkot
          </p>
        </ScrollReveal>
      </section>
    </div>
  );
}
