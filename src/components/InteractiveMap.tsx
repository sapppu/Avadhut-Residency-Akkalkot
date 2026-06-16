import { MapPin, Navigation, Phone, Mail } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";

export function InteractiveMap() {
  const { t } = useLanguage();

  return (
    <section id="interactive-map" className="relative py-24 md:py-32 bg-bg-primary overflow-hidden">
      {/* Decorative gradient orbs */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-accent-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-accent-secondary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h6 className="text-accent-primary uppercase tracking-[0.25em] mb-4">
            {t("Find Us")}
          </h6>
          <h2 className="mb-6">{t("Our Location")}</h2>
          <div className="w-20 h-[2px] bg-gradient-to-r from-transparent via-accent-primary to-transparent mx-auto" />
        </div>

        {/* Map + Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-0 rounded-3xl overflow-hidden border border-border shadow-soft">
          
          {/* Info Panel */}
          <div className="lg:col-span-2 bg-gradient-to-br from-[#1C1008] via-[#2A1A0A] to-[#1C1008] p-10 md:p-12 flex flex-col justify-between relative">
            {/* Subtle noise overlay */}
            <div
              className="absolute inset-0 opacity-[0.03] pointer-events-none"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
              }}
            />

            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-full bg-accent-primary/20 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-accent-primary" />
                </div>
                <h4 className="text-[#FFF8F0] text-xl font-serif font-semibold">
                  Avadhut Residency
                </h4>
              </div>

              <address className="not-italic space-y-4 text-[#FFF8F0]/80 text-base leading-relaxed mb-10">
                <p>{t("Maindargi Road, Near Sri Swami Samarth Vatavruksha Mandir")}</p>
                <p>{t("Akkalkot, Solapur, Maharashtra 413216")}</p>
              </address>

              {/* Contact Details */}
              <div className="space-y-5 mb-10">
                <a
                  href="tel:+919418589888"
                  className="flex items-center gap-4 text-[#FFF8F0]/90 hover:text-accent-primary transition-colors duration-300 group"
                >
                  <div className="w-10 h-10 rounded-full bg-[#FFF8F0]/5 group-hover:bg-accent-primary/20 flex items-center justify-center transition-colors duration-300">
                    <Phone className="w-4 h-4" />
                  </div>
                  <span className="text-base">+91 94185 89888</span>
                </a>
                <a
                  href="tel:+919418689888"
                  className="flex items-center gap-4 text-[#FFF8F0]/90 hover:text-accent-primary transition-colors duration-300 group"
                >
                  <div className="w-10 h-10 rounded-full bg-[#FFF8F0]/5 group-hover:bg-accent-primary/20 flex items-center justify-center transition-colors duration-300">
                    <Phone className="w-4 h-4" />
                  </div>
                  <span className="text-base">+91 94186 89888</span>
                </a>
                <a
                  href="mailto:avadhutresidencyakkalkot2022@gmail.com"
                  className="flex items-center gap-4 text-[#FFF8F0]/90 hover:text-accent-primary transition-colors duration-300 group"
                >
                  <div className="w-10 h-10 rounded-full bg-[#FFF8F0]/5 group-hover:bg-accent-primary/20 flex items-center justify-center transition-colors duration-300">
                    <Mail className="w-4 h-4" />
                  </div>
                  <span className="text-sm break-all">avadhutresidencyakkalkot2022@gmail.com</span>
                </a>
              </div>
            </div>

            {/* CTA Button */}
            <a
              href="https://maps.app.goo.gl/eo7qCajCDLGiyqKL7"
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 bg-accent-primary text-[#FFF8F0] px-8 py-4 rounded-xl font-medium inline-flex items-center justify-center gap-3 hover-spring shadow-cta text-base group"
            >
              <Navigation className="w-5 h-5" />
              {t("Get Directions")}
              <span className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:translate-x-1.5">
                →
              </span>
            </a>
          </div>

          {/* Map Embed */}
          <div className="lg:col-span-3 h-[400px] lg:h-auto min-h-[450px]">
            <iframe
              src="https://maps.google.com/maps?q=Avadhut+Residency,+Maindargi+Road,+Akkalkot&t=&z=16&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Avadhut Residency & Bhakta Niwas — Akkalkot Location"
              className="w-full h-full"
            />
          </div>
        </div>

        {/* Bottom micro-detail */}
        <p className="text-center text-text-secondary/60 text-sm mt-8 tracking-wide">
          {t("Maindargi Road, Near Sri Swami Samarth Vatavruksha Mandir, Akkalkot, Solapur, Maharashtra 413216")}
        </p>
      </div>
    </section>
  );
}
