import { motion, AnimatePresence } from "motion/react";
import { useLanguage, Lang } from "../i18n/LanguageContext";

export function LanguagePopup() {
  const { setLang, showPicker, setShowPicker } = useLanguage();

  const handleSelect = (lang: Lang) => {
    setLang(lang);
    setShowPicker(false);
  };

  return (
    <AnimatePresence>
      {showPicker && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-surface p-8 rounded-2xl shadow-xl max-w-sm w-full mx-4 border border-border"
          >
            <h2 className="text-2xl font-bold mb-6 text-center text-text-primary">
              Choose Language<br/><span className="text-xl font-medium">भाषा निवडा</span>
            </h2>
            <div className="flex flex-col gap-4">
              <button
                onClick={() => handleSelect("mr")}
                className="w-full bg-accent-primary text-surface py-4 rounded-xl font-bold text-xl hover:opacity-90 transition-opacity"
              >
                मराठी
              </button>
              <button
                onClick={() => handleSelect("en")}
                className="w-full bg-bg-secondary text-text-primary py-4 rounded-xl font-bold text-xl hover:bg-surface border border-border transition-colors"
              >
                English
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
