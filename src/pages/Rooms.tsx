import {
  Phone,
  CheckCircle2,
  AlertCircle,
  Clock,
  ShieldAlert,
  Users,
} from "lucide-react";
import { WhatsAppIcon } from "../components/icons/WhatsAppIcon";
import { ImageReveal } from "../components/ImageReveal";
import { ImageSlider } from "../components/ImageSlider";
import { ScrollReveal } from "../components/ScrollReveal";
import { useLanguage } from "../i18n/LanguageContext";

export function Rooms() {
  const { t } = useLanguage();
  const rooms = [
    {
      id: 1,
      name: "AC Room",
      images: ["https://res.cloudinary.com/deagaoa3v/image/upload/q_auto/f_auto/v1777791272/IMG_0518_ppdbyo.jpg"],
      features: [
        "Max Occupancy: 3 Adults",
        "Air Conditioning",
        "Attached Bathroom",
        "Clean Linens & Towels",
        "Daily Housekeeping",
      ],
      description:
        "Perfect for married couples or small families seeking a comfortable and cool environment after a long day of darshan.",
      badge: null,
    },
    {
      id: 2,
      name: "Non-AC Room",
      images: ["https://res.cloudinary.com/deagaoa3v/image/upload/q_auto/f_auto/v1777791426/IMG_0529_ntumhr.jpg"],
      features: [
        "Max Occupancy: 3 Adults",
        "Attached Bathroom",
        "Clean Linens & Towels",
        "Daily Housekeeping",
      ],
      description:
        "Budget-friendly comfort with excellent ventilation and all basic amenities for a peaceful stay.",
      badge: null,
    },
    {
      id: 3,
      name: "1 BHK AC Flat",
      images: [
        "https://res.cloudinary.com/deagaoa3v/image/upload/q_auto/f_auto/v1777791093/IMG_0441_odfwsl.jpg",
        "https://res.cloudinary.com/deagaoa3v/image/upload/q_auto/f_auto/v1778932326/IMG_0465_tmzdug.jpg",
        "https://res.cloudinary.com/deagaoa3v/image/upload/q_auto/f_auto/v1777791218/IMG_0517_pgnjyl.jpg"
      ],
      features: [
        "Max Occupancy: 7 Adults",
        "Air Conditioning",
        "Excellent Ventilation",
        "Spacious Living Area",
        "Attached Bathroom",
        "Clean Linens & Towels",
        "Daily Housekeeping",
      ],
      description:
        "Premium spacious setup with air conditioning for larger families or groups traveling together, offering privacy and room to relax.",
      badge: null,
    },
    {
      id: 4,
      name: "1 BHK Non-AC Flat",
      images: [
        "https://res.cloudinary.com/deagaoa3v/image/upload/q_auto/f_auto/v1777791317/IMG_0511_gwh137.jpg",
        "https://res.cloudinary.com/deagaoa3v/image/upload/q_auto/f_auto/v1777791196/IMG_0505_u63hfr.jpg"
      ],
      features: [
        "Max Occupancy: 7 Adults",
        "Spacious Living Area",
        "Excellent Ventilation",
        "Attached Bathroom",
        "Clean Linens & Towels",
        "Daily Housekeeping",
      ],
      description:
        "Spacious setup for larger families or groups traveling together, offering privacy and room to relax.",
      badge: null,
    },
    {
      id: 5,
      name: "Hall",
      images: ["https://res.cloudinary.com/deagaoa3v/image/upload/q_auto/f_auto/v1777791409/IMG_0523_iovmca.jpg"],
      features: [
        "Max Occupancy: 25 Adults",
        "Spacious Living Area",
        "Excellent Ventilation",
        "Attached Bathroom",
        "Clean Linens & Towels",
        "Daily Housekeeping",
      ],
      description:
        "Ideal for large groups of 15+ people — perfect for family gatherings, spiritual group stays, or community events. The expansive hall provides ample space for everyone to stay together comfortably under one roof.",
      badge: "Best for groups of 15+ people",
    },
  ];

  return (
    <div className="bg-bg-primary min-h-screen pt-20 sm:pt-24">
      {/* Hero */}
      <section className="relative h-[50vh] flex items-center justify-center text-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://res.cloudinary.com/deagaoa3v/image/upload/q_auto/f_auto/v1777791373/IMG_0521_czvtvv.jpg"
            alt="Rooms at Avadhut Residency"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-text-primary/40 to-text-primary/90"></div>
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-4">
          <h1 className="text-surface mb-6">{t("Rooms & Tariff")}</h1>
          <h4 className="text-surface/90 font-medium max-w-2xl mx-auto">
            {t("Clean, comfortable, and fairly priced for every kind of traveler.")}
          </h4>
        </div>
      </section>

        {/* Tariff Transparency */}
      <section className="py-16 bg-gold/10 border border-gold/30">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h4 className="text-accent-primary mb-4">
            {t("Honest Pricing. No Hidden Charges.")}
          </h4>
          <p className="text-text-secondary text-lg">
            {t("All prices include daily housekeeping, power backup, and parking. Payment accepted via UPI or cash.")}
          </p>
        </div>
      </section>

      {/* Room Cards */}
      <section className="py-16 sm:py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-32">
          {rooms.map((room, index) => (
            <div key={room.id}>
              <ScrollReveal
                className={`flex flex-col ${index % 2 === 1 ? "lg:flex-row-reverse" : "lg:flex-row"} gap-16 items-center group/room`}
              >
                <div className="w-full lg:w-1/2 relative">
                  <ImageReveal className="rounded-2xl border border-border overflow-hidden relative">
                    <ImageSlider 
                      images={room.images} 
                      interval={4000}
                      className="w-full h-[300px] sm:h-[450px]"
                      imageClassName="transition-transform duration-[1.5s] ease-[cubic-bezier(0.25,1,0.5,1)] group-hover/room:scale-105"
                    />
                  </ImageReveal>
                  {room.badge && (
                    <div className="absolute top-4 left-4 z-10 bg-accent-primary text-surface px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2 shadow-cta">
                      <Users className="w-4 h-4" />
                      {room.badge}
                    </div>
                  )}
                </div>
                <div className="w-full lg:w-1/2 space-y-6 sm:space-y-8">
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl">{t(room.name)}</h2>
                  <p className="text-text-secondary text-lg leading-relaxed">
                    {t(room.description)}
                  </p>

                    <div className="bg-surface p-8 rounded-xl border border-border border-t-4 border-t-gold">
                    <ul className="space-y-4 mb-8">
                      {room.features.map((feature, i) => (
                        <li
                          key={i}
                          className="flex items-center gap-4 text-text-primary"
                        >
                          <CheckCircle2 className="w-5 h-5 text-gold flex-shrink-0" />
                          <span className="text-lg">{t(feature)}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="pt-8 border-t border-border/50 flex flex-col sm:flex-row sm:items-center justify-end gap-8">
                      <div className="flex gap-4">
                        <a
                          href="tel:9418589888"
                          className="bg-gold text-accent-primary px-8 py-4 rounded-full font-bold hover-spring flex items-center gap-2 group/btn"
                        >
                          <Phone className="w-4 h-4" /> {t("Call")}
                        </a>
                        <a
                          href="https://wa.me/919418589888"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-[#25D366] text-white border-none px-8 py-4 rounded-full font-medium hover-spring flex items-center gap-2"
                        >
                          <WhatsAppIcon className="w-4 h-4" /> {t("WhatsApp")}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          ))}
        </div>
      </section>

      {/* House Rules & Policies */}
      <section className="py-16 sm:py-24 bg-bg-secondary border-t border-border">
        <ScrollReveal className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="mb-4">{t("House Rules & Policies")}</h2>
            <p className="text-text-secondary text-lg">
              {t("Please review our guidelines to ensure a peaceful stay for all devotees.")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-surface p-8 rounded-xl border border-border">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-accent-primary/10 p-3 rounded-full text-accent-primary">
                  <Clock className="w-6 h-6" />
                </div>
                <h4 className="text-xl font-semibold">{t("Timings")}</h4>
              </div>
              <ul className="space-y-4 text-text-secondary">
                <li className="flex justify-between border-b border-border/50 pb-2">
                  <span>{t("Check-in Time")}</span>
                  <span className="font-medium text-text-primary">
                    12:00 PM
                  </span>
                </li>
                <li className="flex justify-between border-b border-border/50 pb-2">
                  <span>{t("Check-out Time")}</span>
                  <span className="font-medium text-text-primary">
                    10:00 AM
                  </span>
                </li>
                <li className="flex justify-between pb-2">
                  <span>{t("Reception Hours")}</span>
                  <span className="font-medium text-text-primary">
                    {t("24 Hours")}
                  </span>
                </li>
              </ul>
            </div>

            <div className="bg-gold/5 p-8 rounded-xl border border-border">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-gold/15 p-3 rounded-full text-gold">
                  <ShieldAlert className="w-6 h-6" />
                </div>
                <h4 className="text-xl font-semibold">{t("Important Rules")}</h4>
              </div>
              <ul className="space-y-4 text-text-secondary">
                <li className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                  <span>
                    <strong>{t("Strictly Vegetarian: ")}</strong> {t("Consumption of non-vegetarian food is prohibited on the premises.")}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                  <span>
                    <strong>{t("No Alcohol/Smoking: ")}</strong> {t("Alcohol and smoking are strictly prohibited.")}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                  <span>
                    <strong>{t("Valid ID Required: ")}</strong> {t("Government-approved ID (Aadhar/Voter ID/Passport) is mandatory for all guests at check-in.")}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                  <span>
                    <strong>{t("Couples Policy: ")}</strong> {t("No unmarried couples allowed.")}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                  <span>
                    <strong>{t("Cancellation Policy: ")}</strong> {t("Cancellations made 24 hours before check-in are fully refundable.")}
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
