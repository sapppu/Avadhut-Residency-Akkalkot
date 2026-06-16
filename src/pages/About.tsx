import { Phone } from "lucide-react";
import { ScrollReveal } from "../components/ScrollReveal";
import { WhatsAppIcon } from "../components/icons/WhatsAppIcon";
import { useLanguage } from "../i18n/LanguageContext";

export function About() {
  const { t } = useLanguage();
  return (
    <div className="bg-bg-primary min-h-screen pt-24 sm:pt-32 pb-16 sm:pb-20">
      <ScrollReveal className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="h-px w-12 bg-gold/40"></span>
            <span className="text-gold text-lg">🪷</span>
            <span className="h-px w-12 bg-gold/40"></span>
          </div>
          <h1 className="mb-4">{t("About Us")}</h1>
          <h4 className="text-text-secondary font-medium">
            {t("Serving devotees since 2022")}
          </h4>
        </div>

        <div className="bg-surface p-8 md:p-12 rounded-2xl border border-border space-y-6 text-lg text-text-secondary leading-relaxed">
          <p>
            {t("Welcome to Avadhut Residency & Bhakta Niwas. Established in 2022, we were founded with a single mission: to provide a clean, comfortable, and peaceful resting place for devotees visiting the sacred town of Akkalkot.")}
          </p>
          <p>
            {t("We understand that a pilgrimage is a deeply personal and spiritual journey. After a long day of travel and darshan, you need a place that feels safe, welcoming, and restful. That is exactly what we strive to offer.")}
          </p>
          <p>
            {t("Located just 2 km from the revered Swami Samarth Mandir, our residency offers the perfect balance of proximity to the temple and a quiet environment away from the immediate crowds. We cater specifically to families and groups, ensuring that our facilities — from 24/7 power backup to clean linens and attentive staff — meet the highest standards of budget hospitality.")}
          </p>
          <p>
            {t("Our 4.4-star rating from over 200 devotees is a testament to our commitment to honest pricing, cleanliness, and warm service. We look forward to welcoming you on your next yatra to Akkalkot.")}
          </p>

          <div className="pt-8 border-t border-border/50 mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="tel:9418589888"
              className="bg-gold text-accent-primary px-8 py-4 rounded-lg font-bold shadow-cta hover-spring inline-flex items-center gap-3 text-lg group"
            >
              <Phone className="w-5 h-5" />
              {t("Call")}
            </a>
            <a
              href="https://wa.me/919418589888?text=Namaste%20%F0%9F%99%8F%20I%20would%20like%20to%20book%20a%20room%20at%20Avadhut%20Residency%20Akkalkot."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] text-white px-8 py-4 rounded-lg font-bold shadow-cta hover-spring inline-flex items-center gap-3 text-lg group"
            >
              <WhatsAppIcon className="w-5 h-5" />
              {t("WhatsApp")}
            </a>
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
}
