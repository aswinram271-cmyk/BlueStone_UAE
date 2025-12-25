import { Link } from 'react-router-dom';
import { Award, Shield, CheckCircle, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import SectionHeading from '@/components/ui/SectionHeading';

const certifications = [
  {
    icon: Award,
    title: 'ISO 9001:2015',
    description: 'Quality Management System Certified',
  },
  {
    icon: Shield,
    title: 'OHSAS 18001',
    description: 'Occupational Health & Safety Certified',
  },
  {
    icon: CheckCircle,
    title: 'UAE MOL Approved',
    description: 'Ministry of Labour Licensed',
  },
  {
    icon: Award,
    title: 'GCC Certified',
    description: 'Authorized Supplier Across GCC',
  },
];

const CertificationsPreview = () => {
  const { t } = useLanguage();

  return (
    <section className="section-padding bg-background">
      <div className="container-wide">
        <SectionHeading
          badge="Compliance"
          title={t('cert.title')}
          subtitle={t('cert.subtitle')}
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {certifications.map((cert, index) => {
            const Icon = cert.icon;
            return (
              <div
                key={cert.title}
                className="bg-card rounded-2xl p-6 text-center border border-border hover:border-accent/30 hover:shadow-lg transition-all duration-300 animate-fade-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-16 h-16 mx-auto bg-accent/10 rounded-2xl flex items-center justify-center mb-4">
                  <Icon className="h-8 w-8 text-accent" />
                </div>
                <h3 className="font-bold text-foreground text-lg mb-2">{cert.title}</h3>
                <p className="text-sm text-muted-foreground">{cert.description}</p>
              </div>
            );
          })}
        </div>

        <div className="text-center">
          <Link to="/certifications">
            <Button variant="outline" className="gap-2">
              View All Certifications
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CertificationsPreview;
