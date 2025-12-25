import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowRight, Target, Eye, Shield, Award, Users, Clock, CheckCircle } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import SectionHeading from '@/components/ui/SectionHeading';
import CTASection from '@/components/home/CTASection';

const values = [
  {
    icon: Shield,
    title: 'Safety First',
    description: 'We prioritize the safety of our workforce and clients above all else, implementing rigorous safety protocols and training programs.',
  },
  {
    icon: Award,
    title: 'Quality Assured',
    description: 'ISO 9001:2015 certified processes ensure consistent delivery of highly skilled and certified professionals.',
  },
  {
    icon: CheckCircle,
    title: 'Integrity Always',
    description: 'Transparent operations, ethical practices, and honest communication form the foundation of our business relationships.',
  },
  {
    icon: Users,
    title: 'People Focused',
    description: 'We invest in our workforce development, ensuring continuous skill enhancement and career growth opportunities.',
  },
];

const milestones = [
  { year: '1994', title: 'Company Founded', description: 'Started operations in Dubai with a focus on construction manpower.' },
  { year: '2000', title: 'ISO Certification', description: 'Achieved ISO 9001 certification for quality management systems.' },
  { year: '2008', title: 'GCC Expansion', description: 'Extended services across all GCC countries including Saudi Arabia and Qatar.' },
  { year: '2015', title: '1000+ Workforce', description: 'Reached milestone of over 1000 skilled workers deployed across projects.' },
  { year: '2020', title: 'Digital Transformation', description: 'Implemented advanced HR management and deployment systems.' },
  { year: '2024', title: '30 Years of Excellence', description: 'Celebrating three decades of trusted manpower solutions in the UAE.' },
];

const About = () => {
  const { t } = useLanguage();

  return (
    <>
      <Helmet>
        <title>About Us | Gulf Manpower Solutions - UAE's Trusted Workforce Partner</title>
        <meta name="description" content="Learn about Gulf Manpower Solutions - 30+ years of providing skilled workforce solutions in UAE. ISO certified, 1000+ workers, serving oil & gas, construction, and manufacturing industries." />
        <link rel="canonical" href="https://gulfmanpower.ae/about" />
      </Helmet>

      <Layout>
        {/* Hero Section */}
        <section className="relative py-20 lg:py-28 bg-hero-gradient overflow-hidden">
          <div className="absolute inset-0 industrial-pattern opacity-20" />
          <div className="container-wide relative z-10">
            <div className="max-w-3xl">
              <span className="inline-block px-4 py-1.5 bg-accent/20 text-accent rounded-full text-sm font-medium mb-4">
                {t('hero.badge')}
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
                {t('about.title')}
              </h1>
              <p className="text-xl text-primary-foreground/80 leading-relaxed">
                {t('about.subtitle')}
              </p>
            </div>
          </div>
        </section>

        {/* About Content */}
        <section className="section-padding bg-background">
          <div className="container-wide">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                  Your Trusted Partner in Workforce Excellence Since 1994
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {t('about.description')}
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Our comprehensive range of services spans across welding, electrical work, FMCG operations, warehouse management, gas pipeline installation, de-watering, and fabrication. We serve clients in the oil & gas, construction, manufacturing, logistics, and hospitality sectors throughout the UAE and GCC region.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  With a commitment to safety, quality, and reliability, we have built lasting partnerships with over 150 leading companies across diverse industries. Our ISO-certified processes and rigorous training programs ensure that every worker we deploy meets the highest industry standards.
                </p>
                
                <div className="flex flex-wrap gap-4">
                  <Link to="/services">
                    <Button className="bg-accent text-accent-foreground hover:bg-accent/90 gap-2">
                      Our Services
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                  <Link to="/contact">
                    <Button variant="outline" className="gap-2">
                      Contact Us
                    </Button>
                  </Link>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-card rounded-2xl p-6 border border-border text-center hover-lift">
                  <div className="text-4xl font-bold text-accent mb-2">30+</div>
                  <div className="text-muted-foreground">{t('stats.years')}</div>
                </div>
                <div className="bg-card rounded-2xl p-6 border border-border text-center hover-lift">
                  <div className="text-4xl font-bold text-accent mb-2">1000+</div>
                  <div className="text-muted-foreground">{t('stats.workers')}</div>
                </div>
                <div className="bg-card rounded-2xl p-6 border border-border text-center hover-lift">
                  <div className="text-4xl font-bold text-accent mb-2">300+</div>
                  <div className="text-muted-foreground">{t('stats.projects')}</div>
                </div>
                <div className="bg-card rounded-2xl p-6 border border-border text-center hover-lift">
                  <div className="text-4xl font-bold text-accent mb-2">150+</div>
                  <div className="text-muted-foreground">{t('stats.clients')}</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="section-padding bg-muted">
          <div className="container-wide">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-card rounded-2xl p-8 lg:p-10 border border-border">
                <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mb-6">
                  <Target className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">{t('about.mission.title')}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {t('about.mission.text')}
                </p>
              </div>
              
              <div className="bg-card rounded-2xl p-8 lg:p-10 border border-border">
                <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mb-6">
                  <Eye className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">{t('about.vision.title')}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {t('about.vision.text')}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="section-padding bg-background">
          <div className="container-wide">
            <SectionHeading
              badge="Our Foundation"
              title={t('about.values.title')}
              subtitle="The principles that guide everything we do"
            />

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <div
                    key={value.title}
                    className="bg-card rounded-2xl p-6 border border-border text-center hover:border-accent/30 transition-colors animate-fade-up"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="w-14 h-14 mx-auto bg-accent/10 rounded-xl flex items-center justify-center mb-4">
                      <Icon className="h-7 w-7 text-accent" />
                    </div>
                    <h3 className="font-semibold text-foreground mb-2">{value.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="section-padding bg-muted">
          <div className="container-wide">
            <SectionHeading
              badge="Our Journey"
              title="30 Years of Excellence"
              subtitle="Key milestones in our history"
            />

            <div className="relative">
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-border hidden lg:block" />
              
              <div className="space-y-8">
                {milestones.map((milestone, index) => (
                  <div
                    key={milestone.year}
                    className={`flex flex-col lg:flex-row gap-4 lg:gap-8 items-center ${
                      index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                    }`}
                  >
                    <div className={`flex-1 ${index % 2 === 0 ? 'lg:text-right' : 'lg:text-left'}`}>
                      <div className="bg-card rounded-2xl p-6 border border-border inline-block animate-fade-up" style={{ animationDelay: `${index * 100}ms` }}>
                        <div className="text-accent font-bold text-2xl mb-2">{milestone.year}</div>
                        <h3 className="font-semibold text-foreground mb-2">{milestone.title}</h3>
                        <p className="text-sm text-muted-foreground">{milestone.description}</p>
                      </div>
                    </div>
                    
                    <div className="w-4 h-4 bg-accent rounded-full flex-shrink-0 z-10" />
                    
                    <div className="flex-1" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <CTASection />
      </Layout>
    </>
  );
};

export default About;
