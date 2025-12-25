import { Link } from 'react-router-dom';
import { ArrowRight, Flame, Zap, Package, Warehouse, Cylinder, Droplets, Wrench } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import SectionHeading from '@/components/ui/SectionHeading';

const services = [
  {
    id: 'welding',
    icon: Flame,
    titleKey: 'services.welding.title',
    descKey: 'services.welding.desc',
    path: '/services/welding',
  },
  {
    id: 'electrical',
    icon: Zap,
    titleKey: 'services.electrical.title',
    descKey: 'services.electrical.desc',
    path: '/services/electrical',
  },
  {
    id: 'fmcg',
    icon: Package,
    titleKey: 'services.fmcg.title',
    descKey: 'services.fmcg.desc',
    path: '/services/fmcg',
  },
  {
    id: 'warehouse',
    icon: Warehouse,
    titleKey: 'services.warehouse.title',
    descKey: 'services.warehouse.desc',
    path: '/services/warehouse',
  },
  {
    id: 'pipeline',
    icon: Cylinder,
    titleKey: 'services.pipeline.title',
    descKey: 'services.pipeline.desc',
    path: '/services/pipeline',
  },
  {
    id: 'dewatering',
    icon: Droplets,
    titleKey: 'services.dewatering.title',
    descKey: 'services.dewatering.desc',
    path: '/services/dewatering',
  },
  {
    id: 'fabrication',
    icon: Wrench,
    titleKey: 'services.fabrication.title',
    descKey: 'services.fabrication.desc',
    path: '/services/fabrication',
  },
];

const ServicesSection = () => {
  const { t } = useLanguage();

  return (
    <section className="section-padding bg-background industrial-pattern">
      <div className="container-wide">
        <SectionHeading
          badge="Our Expertise"
          title={t('services.title')}
          subtitle={t('services.subtitle')}
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Link
                key={service.id}
                to={service.path}
                className="group bg-card rounded-2xl p-6 border border-border hover:border-accent/30 hover:shadow-lg transition-all duration-300 card-shine animate-fade-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-accent group-hover:scale-110 transition-all duration-300">
                  <Icon className="h-7 w-7 text-accent group-hover:text-accent-foreground transition-colors" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-3 group-hover:text-accent transition-colors">
                  {t(service.titleKey)}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {t(service.descKey)}
                </p>
                <span className="inline-flex items-center gap-2 text-accent font-medium text-sm group-hover:gap-3 transition-all">
                  {t('services.learnMore')}
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <Link to="/services">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2">
              {t('services.viewAll')}
              <ArrowRight className="h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
