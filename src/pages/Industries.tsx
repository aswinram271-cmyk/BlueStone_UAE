import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Fuel, Building2, Factory, Truck, Hotel, ShoppingBag, Construction, Ship, ArrowRight, CheckCircle } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import SectionHeading from '@/components/ui/SectionHeading';
import CTASection from '@/components/home/CTASection';

const industries = [
  {
    icon: Fuel,
    key: 'industries.oilgas',
    title: 'Oil & Gas',
    description: 'Skilled workforce for upstream, midstream, and downstream operations including refineries, petrochemical plants, and offshore platforms.',
    services: ['Pipeline Technicians', 'Welders', 'Electricians', 'Riggers', 'Safety Officers'],
  },
  {
    icon: Building2,
    key: 'industries.construction',
    title: 'Construction',
    description: 'Reliable construction labor for commercial, residential, and infrastructure projects across the UAE.',
    services: ['General Laborers', 'Masons', 'Carpenters', 'Steel Fixers', 'Formwork Specialists'],
  },
  {
    icon: Factory,
    key: 'industries.manufacturing',
    title: 'Manufacturing',
    description: 'Trained operators and technicians for production lines, quality control, and industrial operations.',
    services: ['Machine Operators', 'Assembly Workers', 'Quality Inspectors', 'Maintenance Staff'],
  },
  {
    icon: Truck,
    key: 'industries.logistics',
    title: 'Logistics & Warehousing',
    description: 'Efficient warehouse staff and logistics personnel for supply chain and distribution operations.',
    services: ['Warehouse Helpers', 'Forklift Operators', 'Inventory Clerks', 'Dispatch Coordinators'],
  },
  {
    icon: Hotel,
    key: 'industries.hospitality',
    title: 'Hospitality',
    description: 'Professional housekeeping, maintenance, and support staff for hotels and hospitality establishments.',
    services: ['Housekeeping Staff', 'Kitchen Helpers', 'Maintenance Workers', 'Security Personnel'],
  },
  {
    icon: ShoppingBag,
    key: 'industries.retail',
    title: 'Retail & FMCG',
    description: 'Dedicated workforce for retail stores, supermarkets, and FMCG distribution centers.',
    services: ['Store Helpers', 'Merchandisers', 'Cashiers', 'Stock Clerks', 'Delivery Staff'],
  },
  {
    icon: Construction,
    key: 'industries.infrastructure',
    title: 'Infrastructure',
    description: 'Specialized teams for roads, bridges, utilities, and public infrastructure development projects.',
    services: ['Civil Workers', 'Equipment Operators', 'Survey Assistants', 'Traffic Controllers'],
  },
  {
    icon: Ship,
    key: 'industries.marine',
    title: 'Marine & Offshore',
    description: 'Certified maritime professionals for shipyards, ports, and offshore installations.',
    services: ['Marine Welders', 'Riggers', 'Blasters & Painters', 'Deck Crew', 'Safety Officers'],
  },
];

const Industries = () => {
  const { t } = useLanguage();

  return (
    <>
      <Helmet>
        <title>Industries We Serve | Manpower Solutions for Oil & Gas, Construction & More</title>
        <meta name="description" content="Gulf Manpower Solutions serves oil & gas, construction, manufacturing, logistics, hospitality, retail, infrastructure, and marine industries in UAE with skilled workforce." />
        <link rel="canonical" href="https://gulfmanpower.ae/industries" />
      </Helmet>

      <Layout>
        {/* Hero Section */}
        <section className="relative py-20 lg:py-28 bg-hero-gradient overflow-hidden">
          <div className="absolute inset-0 industrial-pattern opacity-20" />
          <div className="container-wide relative z-10">
            <div className="max-w-3xl">
              <span className="inline-block px-4 py-1.5 bg-accent/20 text-accent rounded-full text-sm font-medium mb-4">
                Diverse Sectors
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
                {t('industries.title')}
              </h1>
              <p className="text-xl text-primary-foreground/80 leading-relaxed">
                {t('industries.subtitle')}
              </p>
            </div>
          </div>
        </section>

        {/* Industries Grid */}
        <section className="section-padding bg-background">
          <div className="container-wide">
            <div className="grid md:grid-cols-2 gap-8">
              {industries.map((industry, index) => {
                const Icon = industry.icon;
                return (
                  <div
                    key={industry.key}
                    className="bg-card rounded-2xl border border-border p-8 hover:border-accent/30 hover:shadow-lg transition-all duration-300 animate-fade-up"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="flex items-start gap-6">
                      <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                        <Icon className="h-8 w-8 text-accent" />
                      </div>
                      <div className="flex-1">
                        <h2 className="text-xl font-bold text-foreground mb-3">{industry.title}</h2>
                        <p className="text-muted-foreground leading-relaxed mb-4">{industry.description}</p>
                        
                        <div className="mb-4">
                          <h4 className="text-sm font-medium text-foreground mb-2">Key Positions:</h4>
                          <div className="flex flex-wrap gap-2">
                            {industry.services.map((service) => (
                              <span key={service} className="text-xs px-3 py-1 bg-muted text-muted-foreground rounded-full">
                                {service}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Why Partner With Us */}
        <section className="section-padding bg-muted">
          <div className="container-wide">
            <SectionHeading
              badge="Partnership"
              title="Why Industries Trust Us"
              subtitle="Reliable workforce solutions tailored to your industry's unique requirements"
            />

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                'Industry-specific training programs',
                'Compliance with sector regulations',
                'Scalable workforce solutions',
                'Dedicated account management',
                'Quality assurance processes',
                'Safety-first culture',
                'Rapid deployment capability',
                'Continuous performance monitoring',
              ].map((benefit, index) => (
                <div key={benefit} className="flex items-start gap-3 animate-fade-up" style={{ animationDelay: `${index * 50}ms` }}>
                  <CheckCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">{benefit}</span>
                </div>
              ))}
            </div>

            <div className="text-center mt-12">
              <Link to="/contact">
                <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 gap-2">
                  Discuss Your Requirements
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <CTASection />
      </Layout>
    </>
  );
};

export default Industries;
