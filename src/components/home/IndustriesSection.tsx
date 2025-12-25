import { Fuel, Building2, Factory, Truck, Hotel, ShoppingBag, Construction, Ship } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import SectionHeading from '@/components/ui/SectionHeading';

const industries = [
  { icon: Fuel, key: 'industries.oilgas' },
  { icon: Building2, key: 'industries.construction' },
  { icon: Factory, key: 'industries.manufacturing' },
  { icon: Truck, key: 'industries.logistics' },
  { icon: Hotel, key: 'industries.hospitality' },
  { icon: ShoppingBag, key: 'industries.retail' },
  { icon: Construction, key: 'industries.infrastructure' },
  { icon: Ship, key: 'industries.marine' },
];

const IndustriesSection = () => {
  const { t } = useLanguage();

  return (
    <section className="section-padding bg-muted">
      <div className="container-wide">
        <SectionHeading
          badge="Sectors"
          title={t('industries.title')}
          subtitle={t('industries.subtitle')}
        />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
          {industries.map((industry, index) => {
            const Icon = industry.icon;
            return (
              <div
                key={industry.key}
                className="group bg-card rounded-2xl p-6 lg:p-8 text-center border border-border hover:border-accent/30 hover:shadow-lg transition-all duration-300 animate-fade-up"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="w-16 h-16 mx-auto bg-accent/10 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-accent group-hover:scale-110 transition-all duration-300">
                  <Icon className="h-8 w-8 text-accent group-hover:text-accent-foreground transition-colors" />
                </div>
                <h3 className="font-semibold text-foreground group-hover:text-accent transition-colors">
                  {t(industry.key)}
                </h3>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default IndustriesSection;
