import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowRight, Flame, Zap, Package, Warehouse, Cylinder, Droplets, Wrench } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import SectionHeading from '@/components/ui/SectionHeading';
import CTASection from '@/components/home/CTASection';

const services = [
  {
    id: 'welding',
    icon: Flame,
    titleKey: 'services.welding.title',
    descKey: 'services.welding.desc',
    path: '/services/welding',
    features: ['MIG/TIG Welding', 'Arc Welding', 'Pipe Welding', 'Structural Welding'],
  },
  {
    id: 'electrical',
    icon: Zap,
    titleKey: 'services.electrical.title',
    descKey: 'services.electrical.desc',
    path: '/services/electrical',
    features: ['Industrial Wiring', 'High Voltage Systems', 'PLC Programming', 'Maintenance'],
  },
  {
    id: 'fmcg',
    icon: Package,
    titleKey: 'services.fmcg.title',
    descKey: 'services.fmcg.desc',
    path: '/services/fmcg',
    features: ['Production Staff', 'Packaging', 'Quality Control', 'Logistics'],
  },
  {
    id: 'warehouse',
    icon: Warehouse,
    titleKey: 'services.warehouse.title',
    descKey: 'services.warehouse.desc',
    path: '/services/warehouse',
    features: ['Warehouse Helpers', 'Forklift Operators', 'Inventory Staff', 'Cleaners'],
  },
  {
    id: 'pipeline',
    icon: Cylinder,
    titleKey: 'services.pipeline.title',
    descKey: 'services.pipeline.desc',
    path: '/services/pipeline',
    features: ['Pipeline Installation', 'Maintenance', 'Inspection', 'Leak Detection'],
  },
  {
    id: 'dewatering',
    icon: Droplets,
    titleKey: 'services.dewatering.title',
    descKey: 'services.dewatering.desc',
    path: '/services/dewatering',
    features: ['Groundwater Control', 'Pump Operations', 'Site Drainage', 'Water Treatment'],
  },
  {
    id: 'fabrication',
    icon: Wrench,
    titleKey: 'services.fabrication.title',
    descKey: 'services.fabrication.desc',
    path: '/services/fabrication',
    features: ['Steel Fabrication', 'Metal Works', 'Custom Projects', 'Assembly'],
  },
];

const Services = () => {
  const { t } = useLanguage();

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "itemListElement": services.map((service, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "item": {
        "@type": "Service",
        "name": t(service.titleKey),
        "description": t(service.descKey),
        "url": `https://gulfmanpower.ae${service.path}`
      }
    }))
  };

  return (
    <>
      <Helmet>
        <title>Manpower Services in UAE | Welding, Electrical, FMCG & More</title>
        <meta name="description" content="Comprehensive manpower services in UAE: welding, electrical, FMCG, warehouse, gas pipeline, de-watering, and fabrication. ISO certified workforce solutions. Get a quote!" />
        <link rel="canonical" href="https://gulfmanpower.ae/services" />
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>

      <Layout>
        {/* Hero Section */}
        <section className="relative py-20 lg:py-28 bg-hero-gradient overflow-hidden">
          <div className="absolute inset-0 industrial-pattern opacity-20" />
          <div className="container-wide relative z-10">
            <div className="max-w-3xl">
              <span className="inline-block px-4 py-1.5 bg-accent/20 text-accent rounded-full text-sm font-medium mb-4">
                Our Expertise
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
                {t('services.title')}
              </h1>
              <p className="text-xl text-primary-foreground/80 leading-relaxed">
                {t('services.subtitle')}
              </p>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="section-padding bg-background">
          <div className="container-wide">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <div
                    key={service.id}
                    className="bg-card rounded-2xl border border-border overflow-hidden hover:border-accent/30 hover:shadow-lg transition-all duration-300 group animate-fade-up"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="p-8">
                      <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-accent group-hover:scale-110 transition-all duration-300">
                        <Icon className="h-8 w-8 text-accent group-hover:text-accent-foreground transition-colors" />
                      </div>
                      <h2 className="text-xl font-bold text-foreground mb-3 group-hover:text-accent transition-colors">
                        {t(service.titleKey)}
                      </h2>
                      <p className="text-muted-foreground leading-relaxed mb-6">
                        {t(service.descKey)}
                      </p>
                      
                      <ul className="space-y-2 mb-6">
                        {service.features.map((feature) => (
                          <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                            <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                            {feature}
                          </li>
                        ))}
                      </ul>

                      <Link to={service.path}>
                        <Button variant="outline" className="w-full gap-2 group-hover:bg-accent group-hover:text-accent-foreground group-hover:border-accent transition-colors">
                          {t('services.learnMore')}
                          <ArrowRight className="h-4 w-4" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <CTASection />
      </Layout>
    </>
  );
};

export default Services;
