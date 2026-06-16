import { Phone, MapPin } from "lucide-react";
import { WhatsAppIcon } from "../components/icons/WhatsAppIcon";
import { ScrollReveal } from "../components/ScrollReveal";
import { useState, ChangeEvent, FormEvent } from "react";
import { useLanguage } from "../i18n/LanguageContext";

export function Contact() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    checkin: "",
    checkout: "",
    message: ""
  });
  const [errors, setErrors] = useState<{ phone?: string }>({});

  const handleNameChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    // Allow only alphabets and spaces
    if (/^[a-zA-Z\s]*$/.test(value)) {
      setFormData({ ...formData, name: value });
    }
  };

  const handlePhoneChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    // Allow only numbers
    if (/^\d*$/.test(value)) {
      setFormData({ ...formData, phone: value });
      
      if (value.length > 0) {
        if (!/^[6-9]/.test(value)) {
          setErrors({ phone: "Indian numbers must start with 6, 7, 8, or 9." });
        } else if (value.length !== 10) {
          setErrors({ phone: "Phone number must be exactly 10 digits." });
        } else {
          setErrors({});
        }
      } else {
        setErrors({});
      }
    }
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    
    // Final validation check
    if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      if (formData.phone.length === 0) {
        setErrors({ phone: "Phone number is required." });
      } else if (!/^[6-9]/.test(formData.phone)) {
        setErrors({ phone: "Indian numbers must start with 6, 7, 8, or 9." });
      } else {
        setErrors({ phone: "Please enter a valid 10-digit Indian phone number." });
      }
      return;
    }

    const bookingNumber = "919418589888"; // The WhatsApp booking number
    const text = `*New Inquiry*\n\n*Name:* ${formData.name}\n*Phone:* ${formData.phone}\n*Check-in:* ${formData.checkin}\n*Check-out:* ${formData.checkout}\n*Message:* ${formData.message}`;
    
    // Redirect to WhatsApp with pre-filled message
    window.open(`https://wa.me/${bookingNumber}?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <div className="bg-bg-primary min-h-screen pt-24 sm:pt-32 pb-16 sm:pb-20">
      <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="mb-4">{t("Contact & Booking")}</h1>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            {t("We are available 24/7 to assist you with your booking and answer any questions about your stay.")}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="bg-surface p-8 md:p-12 rounded-2xl border border-border">
            <h3 className="mb-8 text-accent-primary">{t("Get in Touch")}</h3>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-accent-primary/10 p-4 rounded-full text-accent-primary">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h5 className="font-semibold mb-1">{t("Call Us (24/7)")}</h5>
                  <a href="tel:9418589888" className="text-xl text-text-primary hover:text-accent-primary transition-colors">9418589888, 9418689888</a>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-[#25D366]/10 p-4 rounded-full text-[#25D366]">
                  <WhatsAppIcon className="w-6 h-6" />
                </div>
                <div>
                  <h5 className="font-semibold mb-1">{t("WhatsApp")}</h5>
                  <a href="https://wa.me/919418589888" target="_blank" rel="noopener noreferrer" className="text-xl text-text-primary hover:text-[#25D366] transition-colors">{t("Message us on WhatsApp")}</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-accent-primary/10 p-4 rounded-full text-accent-primary">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h5 className="font-semibold mb-1">{t("Address")}</h5>
                  <p className="text-text-secondary">
                    {t("Maindargi Road, Near Swami Samarth Mandir")}<br />
                    {t("Akkalkot, Maharashtra 413216")}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-surface p-8 md:p-12 rounded-2xl border border-border">
            <h3 className="mb-6">{t("Send an Inquiry")}</h3>
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-text-secondary">{t("Full Name")}</label>
                  <input type="text" id="name" required value={formData.name} onChange={handleNameChange} className="w-full bg-bg-secondary border border-border rounded-lg px-4 py-3 focus:outline-none focus:border-accent-primary transition-colors text-text-primary" placeholder={t("John Doe")} />
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-medium text-text-secondary">{t("Phone Number")}</label>
                  <input type="tel" id="phone" required maxLength={10} value={formData.phone} onChange={handlePhoneChange} className="w-full bg-bg-secondary border border-border rounded-lg px-4 py-3 focus:outline-none focus:border-accent-primary transition-colors text-text-primary" placeholder="9876543210" />
                  {errors.phone && <p className="text-red-500 text-xs mt-1">{t(errors.phone)}</p>}
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="checkin" className="text-sm font-medium text-text-secondary">{t("Check-in Date")}</label>
                  <input type="date" id="checkin" required value={formData.checkin} onChange={handleChange} className="w-full bg-bg-secondary border border-border rounded-lg px-4 py-3 focus:outline-none focus:border-accent-primary transition-colors text-text-primary" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="checkout" className="text-sm font-medium text-text-secondary">{t("Check-out Date")}</label>
                  <input type="date" id="checkout" required value={formData.checkout} onChange={handleChange} className="w-full bg-bg-secondary border border-border rounded-lg px-4 py-3 focus:outline-none focus:border-accent-primary transition-colors text-text-primary" />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-text-secondary">{t("Message / Special Requests")}</label>
                <textarea id="message" rows={4} value={formData.message} onChange={handleChange} className="w-full bg-bg-secondary border border-border rounded-lg px-4 py-3 focus:outline-none focus:border-accent-primary transition-colors resize-none text-text-primary" placeholder={t("How can we help you?")}></textarea>
              </div>
              <button type="submit" className="w-full bg-gold text-accent-primary py-4 rounded-lg font-bold shadow-cta hover-spring transition-transform">
                {t("Submit Inquiry")}
              </button>
            </form>
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
}
