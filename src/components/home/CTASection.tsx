import { Link } from 'react-router-dom';
import { ArrowRight, Phone, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';

const CTASection = () => {
  const { t } = useLanguage();

  return (
    <section className="section-padding bg-hero-gradient relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 industrial-pattern opacity-20" />
      
      {/* Gradient Orbs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />

      <div className="container-wide relative z-10">
        <div className="max-w-3xl mx-auto text-center text-primary-foreground">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 animate-fade-up">
            {t('cta.title')}
          </h2>
          <p className="text-lg md:text-xl text-primary-foreground/80 mb-10 animate-fade-up" style={{ animationDelay: '100ms' }}>
            {t('cta.subtitle')}
          </p>

          <div className="flex flex-wrap justify-center gap-4 animate-fade-up" style={{ animationDelay: '200ms' }}>
            <Link to="/contact">
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-gold font-semibold gap-2">
                {t('cta.button')}
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <a href="tel:+971501234567">
              <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 gap-2">
                <Phone className="h-5 w-5" />
                +971 50 123 4567
              </Button>
            </a>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center gap-8 mt-12 pt-12 border-t border-primary-foreground/10 animate-fade-up" style={{ animationDelay: '300ms' }}>
            <div className="text-center">
              <div className="text-3xl font-bold text-accent">30+</div>
              <div className="text-sm text-primary-foreground/70">{t('stats.years')}</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-accent">1000+</div>
              <div className="text-sm text-primary-foreground/70">{t('stats.workers')}</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-accent">300+</div>
              <div className="text-sm text-primary-foreground/70">{t('stats.projects')}</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-accent">150+</div>
              <div className="text-sm text-primary-foreground/70">{t('stats.clients')}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
