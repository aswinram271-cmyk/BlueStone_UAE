import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Award, Shield, CheckCircle, FileCheck, Globe, Users, ArrowRight } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import SectionHeading from '@/components/ui/SectionHeading';
import CTASection from '@/components/home/CTASection';

const certifications = [
  {
    icon: Award,
    title: 'ISO 9001:2015',
    subtitle: 'Quality Management System',
    description: 'Certified for our commitment to consistent quality in manpower recruitment, training, and deployment processes.',
    benefits: ['Standardized processes', 'Continuous improvement', 'Customer satisfaction focus'],
  },
  {
    icon: Shield,
    title: 'OHSAS 18001',
    subtitle: 'Occupational Health & Safety',
    description: 'Demonstrates our dedication to maintaining the highest standards of workplace health and safety.',
    benefits: ['Risk assessment protocols', 'Safety training programs', 'Incident prevention'],
  },
  {
    icon: FileCheck,
    title: 'UAE MOL Approved',
    subtitle: 'Ministry of Labour Licensed',
    description: 'Fully licensed by the UAE Ministry of Labour to provide manpower supply services across all emirates.',
    benefits: ['Legal compliance', 'Worker protection', 'Regulatory adherence'],
  },
  {
    icon: Globe,
    title: 'GCC Certified Supplier',
    subtitle: 'Pan-GCC Operations',
    description: 'Authorized to supply skilled workforce across all GCC countries including Saudi Arabia, Qatar, and Kuwait.',
    benefits: ['Regional coverage', 'Cross-border expertise', 'Unified standards'],
  },
];

const complianceAreas = [
  'Labor Law Compliance',
  'Immigration & Visa Regulations',
  'Workplace Safety Standards',
  'Employment Contract Requirements',
  'Wage Protection System (WPS)',
  'Health Insurance Requirements',
  'End of Service Benefits',
  'Working Hours Regulations',
];

const Certifications = () => {
  const { t } = useLanguage();

  return (
    <>
      <Helmet>
        <title>Certifications & Compliance | ISO Certified Manpower Company UAE</title>
        <meta name="description" content="Gulf Manpower Solutions is ISO 9001:2015 and OHSAS 18001 certified. UAE Ministry of Labour approved manpower supplier with full regulatory compliance." />
        <link rel="canonical" href="https://gulfmanpower.ae/certifications" />
      </Helmet>

      <Layout>
        {/* Hero Section */}
        <section className="relative py-20 lg:py-28 bg-hero-gradient overflow-hidden">
          <div className="absolute inset-0 industrial-pattern opacity-20" />
          <div className="container-wide relative z-10">
            <div className="max-w-3xl">
              <span className="inline-block px-4 py-1.5 bg-accent/20 text-accent rounded-full text-sm font-medium mb-4">
                Quality Assurance
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
                {t('cert.title')}
              </h1>
              <p className="text-xl text-primary-foreground/80 leading-relaxed">
                {t('cert.subtitle')}
              </p>
            </div>
          </div>
        </section>

        {/* Certifications Grid */}
        <section className="section-padding bg-background">
          <div className="container-wide">
            <div className="grid md:grid-cols-2 gap-8">
              {certifications.map((cert, index) => {
                const Icon = cert.icon;
                return (
                  <div
                    key={cert.title}
                    className="bg-card rounded-2xl border border-border overflow-hidden hover:border-accent/30 hover:shadow-lg transition-all duration-300 animate-fade-up"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="bg-accent/5 p-6 border-b border-border">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center">
                          <Icon className="h-8 w-8 text-accent" />
                        </div>
                        <div>
                          <h2 className="text-xl font-bold text-foreground">{cert.title}</h2>
                          <p className="text-muted-foreground">{cert.subtitle}</p>
                        </div>
                      </div>
                    </div>
                    <div className="p-6">
                      <p className="text-muted-foreground leading-relaxed mb-4">{cert.description}</p>
                      <ul className="space-y-2">
                        {cert.benefits.map((benefit) => (
                          <li key={benefit} className="flex items-center gap-2 text-sm text-foreground">
                            <CheckCircle className="h-4 w-4 text-accent" />
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Compliance Areas */}
        <section className="section-padding bg-muted">
          <div className="container-wide">
            <SectionHeading
              badge="Regulatory"
              title="Our Compliance Framework"
              subtitle="Full adherence to UAE labor laws and international standards"
            />

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {complianceAreas.map((area, index) => (
                <div
                  key={area}
                  className="flex items-center gap-3 bg-card rounded-xl p-4 border border-border animate-fade-up"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                  <span className="text-foreground font-medium">{area}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Trust Badges */}
        <section className="section-padding bg-background">
          <div className="container-wide">
            <div className="bg-gradient-to-br from-primary to-secondary rounded-3xl p-10 lg:p-16 text-center text-primary-foreground">
              <Users className="h-16 w-16 mx-auto mb-6 text-accent" />
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Trusted by 150+ Companies</h2>
              <p className="text-lg text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
                Leading organizations across the UAE and GCC trust Gulf Manpower Solutions for their workforce needs. 
                Our certifications and compliance record speak to our commitment to excellence.
              </p>
              <Link to="/contact">
                <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 gap-2">
                  Partner With Us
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

export default Certifications;
