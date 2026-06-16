import { MapPin, Navigation, Car, Train, Plane } from "lucide-react";
import { ScrollReveal } from "../components/ScrollReveal";
import { ImageReveal } from "../components/ImageReveal";
import { useLanguage } from "../i18n/LanguageContext";

export function Location() {
  const { t } = useLanguage();
  return (
    <div className="bg-bg-primary min-h-screen pt-20 sm:pt-24">
      {/* Hero */}
      <section className="relative h-[50vh] flex items-center justify-center text-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://picsum.photos/seed/locationhero/1920/1080?blur=2"
            alt="Location of Avadhut Residency"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-text-primary/40 to-text-primary/90"></div>
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-4">
          <h1 className="text-surface mb-6">{t("Location & Directions")}</h1>
          <h4 className="text-surface/90 font-medium max-w-2xl mx-auto">
            {t("Conveniently located near the sacred sites of Akkalkot.")}
          </h4>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 sm:py-24 bg-bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
            <div className="lg:col-span-1">
              <ScrollReveal className="bg-surface p-8 md:p-10 rounded-xl border border-border shadow-soft">
                <h3 className="mb-6 text-accent-primary">{t("Avadhut Residency")}</h3>
                <address className="not-italic space-y-3 text-text-secondary mb-8 text-lg">
                  <p>{t("Maindargi Road, Near Shri Swami Samarth Samadhi Math")}</p>
                  <p>{t("Akkalkot, Maharashtra 413216")}</p>
                  <p className="font-semibold text-text-primary pt-4">{t("Phone: 9418589888, 9418689888")}</p>
                </address>
                <a 
                  href="https://maps.app.goo.gl/eo7qCajCDLGiyqKL7" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-gold text-accent-primary px-8 py-4 rounded-lg font-bold inline-flex items-center gap-3 hover-spring w-full justify-center text-lg group"
                >
                  <Navigation className="w-5 h-5" /> {t("Get Directions")}
                  <span className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:translate-x-1">→</span>
                </a>
              </ScrollReveal>
            </div>
            <div className="lg:col-span-2 h-[500px]">
              <ImageReveal className="w-full h-full rounded-2xl overflow-hidden border border-border shadow-soft">
                <iframe 
                  src="https://maps.google.com/maps?q=Avadhut+Residency,+Maindargi+Road,+Akkalkot&t=&z=16&ie=UTF8&iwloc=&output=embed" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen 
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Avadhut Residency Location"
                  className="w-full h-full"
                ></iframe>
              </ImageReveal>
            </div>
          </div>
        </div>
      </section>

      {/* How to Reach */}
      <section className="py-16 sm:py-24 md:py-32 bg-bg-secondary bg-noise">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center mb-16">{t("How to Reach Us")}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-surface p-10 rounded-xl border border-border text-center transition-colors duration-300 hover:border-gold/40">
              <div className="w-20 h-20 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-8 text-gold">
                <Car className="w-10 h-10" />
              </div>
              <h4 className="mb-4">{t("By Road")}</h4>
              <p className="text-text-secondary leading-relaxed">
                {t("Easily accessible via Solapur-Akkalkot route (NH548). Approximately 39 km from Solapur, taking about 50 minutes by car.")}
              </p>
            </div>
            <div className="bg-surface p-10 rounded-xl border border-border text-center transition-colors duration-300 hover:border-gold/40">
              <div className="w-20 h-20 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-8 text-gold">
                <Train className="w-10 h-10" />
              </div>
              <h4 className="mb-4">{t("By Rail")}</h4>
              <p className="text-text-secondary leading-relaxed">
                {t("Nearest major station is Solapur Railway Station (~43 km). Prepaid autos and cabs are readily available outside the station.")}
              </p>
            </div>
            <div className="bg-surface p-10 rounded-xl border border-border text-center transition-colors duration-300 hover:border-gold/40">
              <div className="w-20 h-20 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-8 text-gold">
                <Plane className="w-10 h-10" />
              </div>
              <h4 className="mb-4">{t("By Air")}</h4>
              <p className="text-text-secondary leading-relaxed">
                {t("Solapur Airport is the closest airport (~45 km). Taxis can be hired directly from the airport to Akkalkot.")}
              </p>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Nearby Sacred Sites */}
      <section className="py-16 sm:py-24 md:py-32">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center mb-16">{t("Sacred Sites Near Avadhut Residency")}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-surface p-10 rounded-xl border border-border flex flex-col h-full transition-colors duration-300 hover:border-gold/40">
              <div className="flex items-start gap-5 mb-6">
                <MapPin className="w-8 h-8 text-gold flex-shrink-0 mt-1" />
                <div>
                  <h4 className="mb-3">{t("Shri Swami Samarth Samadhi Math")}</h4>
                  <span className="inline-block bg-gold/15 text-accent-primary text-sm font-semibold tracking-wide px-4 py-1.5 rounded-full mb-4">{t("~2 km away")}</span>
                </div>
              </div>
              <p className="text-text-secondary mb-10 flex-grow text-lg leading-relaxed">
                {t("The primary pilgrimage destination in Akkalkot, where the Shri Swami Samarth Samadhi is located.")}
              </p>
              <a href="https://maps.app.goo.gl/tQxBgyGMu9mGH2Zi7" target="_blank" rel="noopener noreferrer" className="text-gold font-semibold hover:text-accent-primary transition-colors inline-flex items-center gap-2 group">
                {t("View on Maps")} <span className="text-xl inline-block transition-transform duration-300 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:translate-x-1">→</span>
              </a>
            </div>
            
            <div className="bg-surface p-10 rounded-xl border border-border flex flex-col h-full transition-colors duration-300 hover:border-gold/40">
              <div className="flex items-start gap-5 mb-6">
                <MapPin className="w-8 h-8 text-gold flex-shrink-0 mt-1" />
                <div>
                  <h4 className="mb-3">{t("Sri Swami Samarth Vatavruksha Mandir")}</h4>
                  <span className="inline-block bg-gold/15 text-accent-primary text-sm font-semibold tracking-wide px-4 py-1.5 rounded-full mb-4">{t("~1.1 km away")}</span>
                </div>
              </div>
              <p className="text-text-secondary mb-10 flex-grow text-lg leading-relaxed">
                {t("The sacred banyan tree where Swami Samarth used to meditate and bless devotees.")}
              </p>
              <a href="https://maps.app.goo.gl/QtZQHPsqJTckUhDF7" target="_blank" rel="noopener noreferrer" className="text-gold font-semibold hover:text-accent-primary transition-colors inline-flex items-center gap-2 group">
                {t("View on Maps")} <span className="text-xl inline-block transition-transform duration-300 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:translate-x-1">→</span>
              </a>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
