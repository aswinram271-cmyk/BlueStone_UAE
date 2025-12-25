import { Shield, Clock, Users, Award, CheckCircle, Headphones } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import SectionHeading from '@/components/ui/SectionHeading';

const features = [
  {
    icon: Shield,
    title: 'Safety First Approach',
    description: 'All our workers undergo rigorous safety training and hold valid certifications for their respective trades.',
  },
  {
    icon: Clock,
    title: 'Rapid Deployment',
    description: 'Quick mobilization of skilled workforce within 24-48 hours to meet urgent project requirements.',
  },
  {
    icon: Users,
    title: 'Skilled Workforce',
    description: 'Access to over 1000+ pre-vetted, certified professionals across multiple trades and specializations.',
  },
  {
    icon: Award,
    title: 'ISO Certified',
    description: 'ISO 9001:2015 and OHSAS 18001 certified for quality management and occupational health standards.',
  },
  {
    icon: CheckCircle,
    title: 'Compliance Guaranteed',
    description: 'Full regulatory compliance with UAE Ministry of Labour requirements and industry standards.',
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    description: 'Round-the-clock customer support and dedicated account managers for seamless coordination.',
  },
];

const WhyChooseUsSection = () => {
  const { t } = useLanguage();

  return (
    <section className="section-padding bg-background">
      <div className="container-wide">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div>
            <SectionHeading
              badge="Why Us"
              title={t('common.whyChooseUs')}
              subtitle="Partner with UAE's most trusted manpower solutions provider for unmatched quality, reliability, and professionalism."
              align="left"
            />

            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div 
                    key={feature.title}
                    className="flex gap-4 animate-fade-up"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Icon className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">{feature.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Image/Visual */}
          <div className="relative">
            <div className="aspect-square bg-gradient-to-br from-primary to-secondary rounded-3xl overflow-hidden">
              <div className="absolute inset-0 industrial-pattern opacity-20" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-primary-foreground p-8">
                  <div className="w-24 h-24 mx-auto bg-accent/20 rounded-full flex items-center justify-center mb-6">
                    <Award className="h-12 w-12 text-accent" />
                  </div>
                  <h3 className="text-3xl font-bold mb-2">30+ Years</h3>
                  <p className="text-primary-foreground/70">of Excellence in Manpower Solutions</p>
                </div>
              </div>
            </div>
            
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -left-6 bg-accent text-accent-foreground rounded-2xl p-6 shadow-gold animate-float">
              <div className="text-3xl font-bold">ISO</div>
              <div className="text-sm">9001:2015</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
