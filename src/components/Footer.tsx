import { Link } from "react-router-dom";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  FileText,
  ShieldCheck,
} from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";

export function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="bg-accent-primary text-bg-primary pt-12 sm:pt-20 pb-8 sm:pb-10 border-t-4 border-gold">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-y-8 sm:gap-y-12 gap-x-6 sm:gap-x-8 mb-10 sm:mb-16">
          {/* Brand */}
          <div className="col-span-2 md:col-span-12 lg:col-span-4 lg:pr-8">
            <Link
              to="/"
              className="font-serif text-2xl sm:text-3xl font-bold text-gold block mb-3 sm:mb-4"
            >
              {t("Avadhut Residency")}
            </Link>
            <p className="text-bg-primary/80 leading-relaxed max-w-md text-sm sm:text-base">
              {t("Premium Bhakta Niwas offering comfortable, clean, and peaceful stays for devotees visiting Akkalkot.")}
            </p>
            <p className="font-serif italic text-gold/80 mt-3 text-sm">
              🙏 Shri Swami Samarth
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-span-1 md:col-span-4 lg:col-span-2">
            <h4 className="text-base sm:text-xl font-serif font-semibold mb-4 sm:mb-6 text-gold border-b border-gold/30 pb-2">
              {t("Quick Links")}
            </h4>
            <ul className="space-y-2.5 sm:space-y-4 text-sm sm:text-base">
              <li>
                <Link to="/" className="text-bg-primary/80 hover:text-gold transition-colors">
                  {t("Home")}
                </Link>
              </li>
              <li>
                <Link to="/rooms" className="text-bg-primary/80 hover:text-gold transition-colors">
                  {t("Rooms & Tariff")}
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="text-bg-primary/80 hover:text-gold transition-colors">
                  {t("Gallery")}
                </Link>
              </li>
              <li>
                <Link to="/amenities" className="text-bg-primary/80 hover:text-gold transition-colors">
                  {t("Amenities")}
                </Link>
              </li>
              <li>
                <Link to="/location" className="text-bg-primary/80 hover:text-gold transition-colors">
                  {t("Location")}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-bg-primary/80 hover:text-gold transition-colors">
                  {t("Contact Us")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Policies */}
          <div className="md:col-span-4 lg:col-span-3">
            <h4 className="text-xl font-serif font-semibold mb-6 text-gold border-b border-gold/30 pb-2">
              {t("Policies")}
            </h4>
            <ul className="space-y-2.5 sm:space-y-4 text-sm sm:text-base">
              <li className="flex items-center gap-3 text-bg-primary/80">
                <Clock className="w-4 h-4 text-gold flex-shrink-0" />
                <span>{t("Check-in: 12:00 PM")}</span>
              </li>
              <li className="flex items-center gap-3 text-bg-primary/80">
                <Clock className="w-4 h-4 text-gold flex-shrink-0" />
                <span>{t("Check-out: 10:00 AM")}</span>
              </li>
              <li>
                <Link to="/rooms" className="flex items-center gap-3 text-bg-primary/80 hover:text-gold transition-colors">
                  <FileText className="w-4 h-4 text-gold flex-shrink-0" />
                  <span>{t("House Rules")}</span>
                </Link>
              </li>
              <li>
                <Link to="/rooms" className="flex items-center gap-3 text-bg-primary/80 hover:text-gold transition-colors">
                  <ShieldCheck className="w-4 h-4 text-gold flex-shrink-0" />
                  <span>{t("Cancellation Policy")}</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4 lg:col-span-3">
            <h4 className="text-xl font-serif font-semibold mb-6 text-gold border-b border-gold/30 pb-2">
              {t("Contact")}
            </h4>
            <address className="not-italic space-y-3 sm:space-y-5 text-bg-primary/80 text-sm sm:text-base">
              <a
                href="https://maps.app.goo.gl/eo7qCajCDLGiyqKL7"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 hover:text-gold transition-colors group"
              >
                <MapPin className="w-5 h-5 text-gold flex-shrink-0 mt-1" />
                <p className="leading-relaxed">
                  {t("Maindargi Road, Near Sri Swami Samarth Vatavruksha Mandir, Akkalkot, Solapur, Maharashtra 413216")}
                </p>
              </a>
              <a
                href="tel:9418589888"
                className="flex items-center gap-3 hover:text-gold transition-colors group"
              >
                <Phone className="w-5 h-5 text-gold flex-shrink-0" />
                <span>9418589888, 9418689888</span>
              </a>
              <a
                href="mailto:avadhutresidencyakkalkot2022@gmail.com"
                className="flex items-center gap-3 hover:text-gold transition-colors group"
              >
                <Mail className="w-5 h-5 text-gold flex-shrink-0" />
                <span className="break-all">
                  avadhutresidencyakkalkot2022@gmail.com
                </span>
              </a>
            </address>
          </div>
        </div>

        <div className="border-t border-bg-primary/20 pt-6 sm:pt-8 flex flex-col md:flex-row justify-between items-center gap-3 sm:gap-4 text-xs sm:text-sm text-bg-primary/60">
          <div className="text-center md:text-left">
            <p>
              &copy; {new Date().getFullYear()} {t("Avadhut Residency & Bhakta Niwas. All rights reserved.")}
            </p>
            <p className="font-serif italic text-xs mt-1 text-gold/60">
              Made with devotion for Akkalkot's pilgrims
            </p>
          </div>
          <div className="flex gap-6">
            <Link to="#" className="text-bg-primary/60 hover:text-gold transition-colors">
              {t("Privacy Policy")}
            </Link>
            <Link to="#" className="text-bg-primary/60 hover:text-gold transition-colors">
              {t("Terms & Conditions")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
