import {
  Zap,
  Car,
  ArrowUpCircle,
  Clock,
  ShieldCheck,
  Wifi,
  Coffee,
  Droplets,
} from "lucide-react";
import { ScrollReveal } from "../components/ScrollReveal";
import { useLanguage } from "../i18n/LanguageContext";

export function Amenities() {
  const { t } = useLanguage();
  const amenities = [
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Power Backup",
      desc: "24/7 uninterrupted power supply.",
    },
    {
      icon: <Car className="w-8 h-8" />,
      title: "Free Parking",
      desc: "Secure on-site parking for your vehicles.",
    },
    {
      icon: <ArrowUpCircle className="w-8 h-8" />,
      title: "Elevator / Lift",
      desc: "Easy access to all floors, ideal for elderly.",
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "24-Hour Staff",
      desc: "Round-the-clock assistance at the front desk.",
    },
    {
      icon: <ShieldCheck className="w-8 h-8" />,
      title: "Safe Environment",
      desc: "Family-friendly and secure premises.",
    },
    {
      icon: <Wifi className="w-8 h-8" />,
      title: "Connectivity",
      desc: "Good mobile network coverage in the area.",
    },
    {
      icon: <Coffee className="w-8 h-8" />,
      title: "Restaurant",
      desc: "Food & beverages are available on inhouse restaurant.",
    },
    {
      icon: <Droplets className="w-8 h-8" />,
      title: "24-Hour Hot Water",
      desc: "Available during all hours for bathing.",
    },
  ];

  return (
    <div className="bg-bg-primary min-h-screen pt-24 sm:pt-32 pb-16 sm:pb-20">
      <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="mb-4">{t("Amenities & Facilities")}</h1>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            {t("We provide all the essential comforts to ensure your pilgrimage stay is peaceful and hassle-free.")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {amenities.map((item, i) => (
            <div
              key={i}
              className="bg-surface p-8 rounded-xl border border-border transition-colors hover:border-gold/40 text-center flex flex-col items-center"
            >
              <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mb-6 text-gold">
                {item.icon}
              </div>
              <h4 className="mb-3">{t(item.title)}</h4>
              <p className="text-text-secondary">{t(item.desc)}</p>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </div>
  );
}
