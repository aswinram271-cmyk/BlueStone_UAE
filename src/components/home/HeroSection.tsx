import { Link } from 'react-router-dom';
import { ArrowRight, Phone, MessageCircle, Shield, Award, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';

const HeroSection = () => {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-[90vh] flex items-center bg-hero-gradient overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 industrial-pattern opacity-30" />
      
      {/* Animated Gradient Orbs */}
      <div className="absolute top-1/4 -right-32 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/4 -left-32 w-80 h-80 bg-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1.5s' }} />

      <div className="container-wide relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-primary-foreground">
            {/* Trust Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/20 backdrop-blur-sm rounded-full text-sm font-medium mb-6 animate-fade-up">
              <Shield className="h-4 w-4 text-accent" />
              <span>{t('hero.badge')}</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 animate-fade-up" style={{ animationDelay: '100ms' }}>
              {t('hero.title').split(' ').map((word, i) => (
                <span key={i} className={word === 'UAE' || word === 'Premier' ? 'text-accent' : ''}>
                  {word}{' '}
                </span>
              ))}
            </h1>

            {/* Subtitle */}
            <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 leading-relaxed max-w-xl animate-fade-up" style={{ animationDelay: '200ms' }}>
              {t('hero.subtitle')}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 mb-10 animate-fade-up" style={{ animationDelay: '300ms' }}>
              <Link to="/contact">
                <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-gold font-semibold gap-2">
                  {t('hero.cta.quote')}
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link to="/services">
                <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 font-semibold">
                  {t('hero.cta.services')}
                </Button>
              </Link>
            </div>

            {/* Quick Contact */}
            <div className="flex flex-wrap gap-4 animate-fade-up" style={{ animationDelay: '400ms' }}>
              <a 
                href="tel:+971501234567"
                className="flex items-center gap-2 text-primary-foreground/80 hover:text-accent transition-colors"
              >
                <div className="w-10 h-10 bg-primary-foreground/10 rounded-full flex items-center justify-center">
                  <Phone className="h-5 w-5" />
                </div>
                <span className="font-medium">{t('hero.cta.call')}</span>
              </a>
              <a 
                href="https://wa.me/971501234567"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-primary-foreground/80 hover:text-whatsapp transition-colors"
              >
                <div className="w-10 h-10 bg-whatsapp/20 rounded-full flex items-center justify-center">
                  <MessageCircle className="h-5 w-5 text-whatsapp" />
                </div>
                <span className="font-medium">{t('hero.cta.whatsapp')}</span>
              </a>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="hidden lg:grid grid-cols-2 gap-6">
            <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-2xl p-6 border border-primary-foreground/10 hover-lift animate-fade-up" style={{ animationDelay: '200ms' }}>
              <div className="w-14 h-14 bg-accent/20 rounded-xl flex items-center justify-center mb-4">
                <Award className="h-7 w-7 text-accent" />
              </div>
              <div className="text-4xl font-bold text-accent mb-2">30+</div>
              <p className="text-primary-foreground/70">{t('stats.years')}</p>
            </div>
            
            <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-2xl p-6 border border-primary-foreground/10 hover-lift animate-fade-up" style={{ animationDelay: '300ms' }}>
              <div className="w-14 h-14 bg-accent/20 rounded-xl flex items-center justify-center mb-4">
                <Users className="h-7 w-7 text-accent" />
              </div>
              <div className="text-4xl font-bold text-accent mb-2">1000+</div>
              <p className="text-primary-foreground/70">{t('stats.workers')}</p>
            </div>
            
            <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-2xl p-6 border border-primary-foreground/10 hover-lift animate-fade-up" style={{ animationDelay: '400ms' }}>
              <div className="w-14 h-14 bg-accent/20 rounded-xl flex items-center justify-center mb-4">
                <Shield className="h-7 w-7 text-accent" />
              </div>
              <div className="text-4xl font-bold text-accent mb-2">300+</div>
              <p className="text-primary-foreground/70">{t('stats.projects')}</p>
            </div>
            
            <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-2xl p-6 border border-primary-foreground/10 hover-lift animate-fade-up" style={{ animationDelay: '500ms' }}>
              <div className="w-14 h-14 bg-accent/20 rounded-xl flex items-center justify-center mb-4">
                <Award className="h-7 w-7 text-accent" />
              </div>
              <div className="text-4xl font-bold text-accent mb-2">150+</div>
              <p className="text-primary-foreground/70">{t('stats.clients')}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
          <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="hsl(var(--background))" />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
