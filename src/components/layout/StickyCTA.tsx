import { Phone, MessageCircle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const StickyCTA = () => {
  const { t } = useLanguage();

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      {/* WhatsApp Button */}
      <a
        href="https://wa.me/971501234567?text=Hello%2C%20I%20would%20like%20to%20inquire%20about%20your%20manpower%20services."
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center gap-3 bg-whatsapp text-whatsapp-foreground px-4 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
        aria-label="Contact us on WhatsApp"
      >
        <MessageCircle className="h-6 w-6" />
        <span className="hidden sm:inline font-medium">{t('common.whatsapp')}</span>
      </a>

      {/* Call Button */}
      <a
        href="tel:+971501234567"
        className="group flex items-center gap-3 bg-call text-call-foreground px-4 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
        aria-label="Call us now"
      >
        <Phone className="h-6 w-6 animate-pulse-soft" />
        <span className="hidden sm:inline font-medium">{t('common.callNow')}</span>
      </a>
    </div>
  );
};

export default StickyCTA;
