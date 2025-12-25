import { Helmet } from 'react-helmet-async';
import { Link, useParams, Navigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle, Phone, MessageCircle, Flame, Zap, Package, Warehouse, Cylinder, Droplets, Wrench } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import CTASection from '@/components/home/CTASection';

const servicesData = {
  welding: {
    icon: Flame,
    titleKey: 'services.welding.title',
    descKey: 'services.welding.desc',
    fullTitle: 'Professional Welding Manpower Supply in UAE',
    fullDescription: 'Gulf Manpower Solutions provides highly skilled and certified welders for oil & gas, construction, manufacturing, and marine industries across the UAE. Our welding professionals are trained in the latest techniques and hold internationally recognized certifications.',
    whatWeProvide: [
      'Certified MIG/MAG Welders',
      'TIG Welding Specialists',
      'Arc/SMAW Welders',
      'Pipe Welders (6G Certified)',
      'Structural Steel Welders',
      'Underwater Welders',
      'Welding Supervisors & Inspectors',
      'NDT Technicians',
    ],
    industries: ['Oil & Gas', 'Petrochemical', 'Construction', 'Shipbuilding', 'Manufacturing', 'Power Plants'],
    whyChooseUs: [
      '6G and AWS certified welders',
      'Rigorous skill testing before deployment',
      'Full compliance with ASME, AWS, and EN standards',
      'Rapid mobilization within 24-48 hours',
      'Comprehensive safety training',
      'Dedicated project supervision',
    ],
    faqs: [
      { q: 'What welding certifications do your workers hold?', a: 'Our welders hold certifications including AWS D1.1, ASME Section IX, 6G pipe welding, and EN ISO 9606. All certifications are verified and up-to-date.' },
      { q: 'How quickly can you deploy welders to a project?', a: 'We can mobilize certified welders within 24-48 hours for urgent projects. For larger requirements, we typically need 1-2 weeks for proper vetting and preparation.' },
      { q: 'Do you provide welding equipment along with manpower?', a: 'We primarily provide skilled manpower. However, we can arrange for equipment supply through our partner network upon request.' },
    ],
  },
  electrical: {
    icon: Zap,
    titleKey: 'services.electrical.title',
    descKey: 'services.electrical.desc',
    fullTitle: 'Licensed Electrician Manpower Supply in UAE',
    fullDescription: 'We supply qualified and licensed electricians for industrial, commercial, and residential projects throughout the UAE. Our electrical workforce is trained in high-voltage systems, automation, and modern electrical installations.',
    whatWeProvide: [
      'Licensed Industrial Electricians',
      'High Voltage Technicians',
      'PLC Programmers',
      'Instrumentation Technicians',
      'Electrical Supervisors',
      'Control Panel Technicians',
      'Cable Jointers & Terminators',
      'Electrical Maintenance Staff',
    ],
    industries: ['Industrial Plants', 'Commercial Buildings', 'Oil & Gas', 'Power Generation', 'Infrastructure', 'Data Centers'],
    whyChooseUs: [
      'DEWA and SEWA certified electricians',
      'Expertise in high-voltage systems',
      'PLC and automation specialists available',
      'Comprehensive safety certifications',
      'Experience with complex industrial projects',
      '24/7 emergency support capability',
    ],
    faqs: [
      { q: 'Are your electricians licensed to work in the UAE?', a: 'Yes, all our electricians hold valid licenses from relevant authorities including DEWA, SEWA, and ADDC. They also possess valid trade test certificates.' },
      { q: 'Can you provide electricians for high-voltage projects?', a: 'Absolutely. We have specialized high-voltage technicians with experience in substations, transmission lines, and industrial power systems up to 132kV.' },
      { q: 'What safety certifications do your electricians have?', a: 'Our electricians are trained in electrical safety, hold valid first aid certifications, and complete regular refresher training on safety protocols.' },
    ],
  },
  fmcg: {
    icon: Package,
    titleKey: 'services.fmcg.title',
    descKey: 'services.fmcg.desc',
    fullTitle: 'FMCG Manpower Solutions in UAE',
    fullDescription: 'Gulf Manpower Solutions provides trained personnel for the fast-moving consumer goods industry. From production line operators to quality control inspectors, we supply reliable workforce for FMCG manufacturing and distribution.',
    whatWeProvide: [
      'Production Line Operators',
      'Packaging Machine Operators',
      'Quality Control Inspectors',
      'Warehouse Staff',
      'Forklift Operators',
      'Inventory Clerks',
      'Dispatch Coordinators',
      'Food Safety Supervisors',
    ],
    industries: ['Food & Beverage', 'Personal Care', 'Household Products', 'Pharmaceuticals', 'Retail Distribution', 'Cold Storage'],
    whyChooseUs: [
      'HACCP and food safety trained staff',
      'Experience with major FMCG brands',
      'Quality-focused workforce',
      'Flexible staffing for seasonal demands',
      'Rapid scaling capabilities',
      'Compliance with food safety regulations',
    ],
    faqs: [
      { q: 'Are your workers trained in food safety standards?', a: 'Yes, our FMCG workers undergo HACCP training and are familiar with food safety regulations. Many hold valid food handler certificates.' },
      { q: 'Can you provide seasonal workers for peak periods?', a: 'Absolutely. We specialize in flexible staffing solutions and can quickly scale up workforce for seasonal demands like Ramadan and festive periods.' },
      { q: 'What industries within FMCG do you serve?', a: 'We serve food & beverage, personal care, household products, pharmaceuticals, and retail distribution sectors.' },
    ],
  },
  warehouse: {
    icon: Warehouse,
    titleKey: 'services.warehouse.title',
    descKey: 'services.warehouse.desc',
    fullTitle: 'Warehouse Helper & Cleaning Manpower in UAE',
    fullDescription: 'We provide reliable warehouse helpers, cleaners, and facility maintenance staff for logistics centers, retail stores, and commercial establishments across the UAE.',
    whatWeProvide: [
      'Warehouse Helpers',
      'Forklift Operators',
      'Stock Controllers',
      'Professional Cleaners',
      'Facility Maintenance Staff',
      'Loading/Unloading Staff',
      'Inventory Assistants',
      'General Laborers',
    ],
    industries: ['Logistics & Distribution', 'E-commerce', 'Retail Chains', 'Manufacturing', 'Commercial Buildings', 'Hotels'],
    whyChooseUs: [
      'Physically fit and reliable workers',
      'Forklift license holders available',
      'Training in warehouse management systems',
      'Flexible shift arrangements',
      'Quick replacement guarantee',
      'Multilingual workforce',
    ],
    faqs: [
      { q: 'Do your warehouse workers have forklift licenses?', a: 'Yes, we have a pool of workers with valid forklift operator licenses. We can also arrange training and certification for workers as needed.' },
      { q: 'Can you provide workers for night shifts?', a: 'Absolutely. We offer flexible staffing solutions including night shifts, weekend work, and rotating schedules to meet your operational needs.' },
      { q: 'What is your replacement policy if a worker is absent?', a: 'We provide same-day replacement for any absent worker. Our backup pool ensures your operations continue without interruption.' },
    ],
  },
  pipeline: {
    icon: Cylinder,
    titleKey: 'services.pipeline.title',
    descKey: 'services.pipeline.desc',
    fullTitle: 'Gas Pipeline Installation & Maintenance Manpower in UAE',
    fullDescription: 'Gulf Manpower Solutions provides specialized teams for gas pipeline installation, maintenance, inspection, and repair work with full regulatory compliance and safety certifications.',
    whatWeProvide: [
      'Pipeline Welders (Certified)',
      'Pipeline Fitters',
      'NDT Inspectors',
      'Pipeline Supervisors',
      'Leak Detection Technicians',
      'Coating & Wrapping Specialists',
      'Pipeline Maintenance Crews',
      'Safety Officers',
    ],
    industries: ['Oil & Gas', 'Petrochemical', 'Municipal Gas', 'Industrial Facilities', 'Power Plants', 'LNG Terminals'],
    whyChooseUs: [
      'API and ASME certified technicians',
      'Experience with major oil & gas companies',
      'Full regulatory compliance',
      'Advanced leak detection capabilities',
      'Emergency response teams available',
      'Comprehensive safety protocols',
    ],
    faqs: [
      { q: 'What certifications do your pipeline workers hold?', a: 'Our pipeline technicians hold API 1104, ASME B31.3, and B31.8 certifications. Welders are 6G certified with valid NDT qualifications.' },
      { q: 'Can you handle emergency pipeline repairs?', a: 'Yes, we maintain emergency response teams that can be deployed within hours for urgent pipeline repair and maintenance work.' },
      { q: 'Do you work with both oil and gas pipelines?', a: 'Yes, we provide manpower for both oil and gas pipeline projects, including cross-country pipelines, urban gas distribution, and industrial process piping.' },
    ],
  },
  dewatering: {
    icon: Droplets,
    titleKey: 'services.dewatering.title',
    descKey: 'services.dewatering.desc',
    fullTitle: 'De-Watering Manpower Solutions in UAE',
    fullDescription: 'We provide expert crews for groundwater management, dewatering operations, and water treatment in construction, mining, and infrastructure projects.',
    whatWeProvide: [
      'Dewatering Pump Operators',
      'Wellpoint System Technicians',
      'Deep Well Technicians',
      'Site Drainage Specialists',
      'Water Treatment Operators',
      'Equipment Maintenance Staff',
      'Dewatering Supervisors',
      'Environmental Technicians',
    ],
    industries: ['Construction', 'Mining', 'Infrastructure', 'Tunneling', 'Marina Development', 'Foundation Works'],
    whyChooseUs: [
      'Experience with major construction projects',
      'Knowledge of various dewatering methods',
      'Environmental compliance expertise',
      '24/7 operation capability',
      'Emergency response ready',
      'Equipment operation trained',
    ],
    faqs: [
      { q: 'What dewatering methods are your workers trained in?', a: 'Our workers are trained in wellpoint dewatering, deep well systems, sump pumping, and vacuum-assisted dewatering methods.' },
      { q: 'Can you provide 24/7 dewatering crew coverage?', a: 'Yes, we provide round-the-clock staffing for continuous dewatering operations. We manage shift rotations to ensure uninterrupted service.' },
      { q: 'Do you handle environmental compliance?', a: 'Our supervisors are trained in environmental regulations and ensure proper water discharge in compliance with UAE environmental standards.' },
    ],
  },
  fabrication: {
    icon: Wrench,
    titleKey: 'services.fabrication.title',
    descKey: 'services.fabrication.desc',
    fullTitle: 'Fabrication Manpower Supply in UAE',
    fullDescription: 'Gulf Manpower Solutions provides skilled fabricators for structural steel, metal works, and custom fabrication projects across industrial and construction sectors.',
    whatWeProvide: [
      'Structural Steel Fabricators',
      'Sheet Metal Workers',
      'Pipe Fabricators',
      'Fitters & Assemblers',
      'CNC Machine Operators',
      'Plasma/Laser Cutting Operators',
      'Fabrication Supervisors',
      'Quality Control Inspectors',
    ],
    industries: ['Steel Fabrication', 'Construction', 'Oil & Gas', 'Marine', 'Manufacturing', 'Industrial Plants'],
    whyChooseUs: [
      'Skilled in reading technical drawings',
      'Experience with various materials',
      'Precision measurement capabilities',
      'Safety certified workforce',
      'Quality-focused approach',
      'Flexible team sizing',
    ],
    faqs: [
      { q: 'Can your fabricators read and interpret technical drawings?', a: 'Yes, all our fabricators are trained to read and interpret complex technical drawings, including isometric drawings and fabrication details.' },
      { q: 'What materials can your fabricators work with?', a: 'Our fabricators have experience with carbon steel, stainless steel, aluminum, and various alloys commonly used in industrial applications.' },
      { q: 'Do you provide fabrication supervisors?', a: 'Yes, we provide experienced fabrication supervisors who can manage teams, ensure quality, and coordinate with project managers.' },
    ],
  },
};

const ServiceDetail = () => {
  const { serviceId } = useParams<{ serviceId: string }>();
  const { t } = useLanguage();

  if (!serviceId || !servicesData[serviceId as keyof typeof servicesData]) {
    return <Navigate to="/services" replace />;
  }

  const service = servicesData[serviceId as keyof typeof servicesData];
  const Icon = service.icon;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": service.faqs.map(faq => ({
      "@type": "Question",
      "name": faq.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.a
      }
    }))
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://gulfmanpower.ae" },
      { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://gulfmanpower.ae/services" },
      { "@type": "ListItem", "position": 3, "name": t(service.titleKey), "item": `https://gulfmanpower.ae/services/${serviceId}` }
    ]
  };

  return (
    <>
      <Helmet>
        <title>{service.fullTitle} | Gulf Manpower Solutions</title>
        <meta name="description" content={service.fullDescription} />
        <link rel="canonical" href={`https://gulfmanpower.ae/services/${serviceId}`} />
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>

      <Layout>
        {/* Breadcrumb */}
        <div className="bg-muted border-b border-border">
          <div className="container-wide py-4">
            <nav className="flex items-center gap-2 text-sm">
              <Link to="/" className="text-muted-foreground hover:text-foreground transition-colors">Home</Link>
              <span className="text-muted-foreground">/</span>
              <Link to="/services" className="text-muted-foreground hover:text-foreground transition-colors">Services</Link>
              <span className="text-muted-foreground">/</span>
              <span className="text-foreground font-medium">{t(service.titleKey)}</span>
            </nav>
          </div>
        </div>

        {/* Hero Section */}
        <section className="relative py-16 lg:py-24 bg-hero-gradient overflow-hidden">
          <div className="absolute inset-0 industrial-pattern opacity-20" />
          <div className="container-wide relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="w-20 h-20 bg-accent/20 rounded-2xl flex items-center justify-center mb-6">
                  <Icon className="h-10 w-10 text-accent" />
                </div>
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6">
                  {service.fullTitle}
                </h1>
                <p className="text-lg text-primary-foreground/80 leading-relaxed mb-8">
                  {service.fullDescription}
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link to="/contact">
                    <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-gold gap-2">
                      Get a Quote
                      <ArrowRight className="h-5 w-5" />
                    </Button>
                  </Link>
                  <a href="tel:+971501234567">
                    <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 gap-2">
                      <Phone className="h-5 w-5" />
                      Call Now
                    </Button>
                  </a>
                </div>
              </div>
              
              <div className="hidden lg:block">
                <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-3xl p-8 border border-primary-foreground/10">
                  <h3 className="text-xl font-semibold text-primary-foreground mb-4">Quick Inquiry</h3>
                  <div className="space-y-4">
                    <a href="tel:+971501234567" className="flex items-center gap-3 text-primary-foreground/80 hover:text-accent transition-colors">
                      <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center">
                        <Phone className="h-6 w-6 text-accent" />
                      </div>
                      <div>
                        <div className="text-sm text-primary-foreground/60">Call Us</div>
                        <div className="font-medium">+971 50 123 4567</div>
                      </div>
                    </a>
                    <a href="https://wa.me/971501234567" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-primary-foreground/80 hover:text-whatsapp transition-colors">
                      <div className="w-12 h-12 bg-whatsapp/20 rounded-xl flex items-center justify-center">
                        <MessageCircle className="h-6 w-6 text-whatsapp" />
                      </div>
                      <div>
                        <div className="text-sm text-primary-foreground/60">WhatsApp</div>
                        <div className="font-medium">Send Message</div>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* What We Provide */}
        <section className="section-padding bg-background">
          <div className="container-wide">
            <div className="grid lg:grid-cols-2 gap-12">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">What We Provide</h2>
                <ul className="grid sm:grid-cols-2 gap-4">
                  {service.whatWeProvide.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">Industries Served</h2>
                <div className="flex flex-wrap gap-3">
                  {service.industries.map((industry) => (
                    <span key={industry} className="px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-medium">
                      {industry}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="section-padding bg-muted">
          <div className="container-wide">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8 text-center">
              Why Choose Us for {t(service.titleKey)}
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {service.whyChooseUs.map((reason, index) => (
                <div key={reason} className="flex items-start gap-4 bg-card rounded-xl p-6 border border-border">
                  <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="h-5 w-5 text-accent" />
                  </div>
                  <span className="text-foreground">{reason}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section-padding bg-background">
          <div className="container-wide">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8 text-center">
              Frequently Asked Questions
            </h2>
            <div className="max-w-3xl mx-auto">
              <Accordion type="single" collapsible className="space-y-4">
                {service.faqs.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`} className="bg-card rounded-xl border border-border px-6">
                    <AccordionTrigger className="text-left font-medium text-foreground hover:text-accent">
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        {/* Back to Services */}
        <section className="py-8 bg-muted border-t border-border">
          <div className="container-wide">
            <Link to="/services" className="inline-flex items-center gap-2 text-accent hover:gap-3 transition-all">
              <ArrowLeft className="h-4 w-4" />
              Back to All Services
            </Link>
          </div>
        </section>

        <CTASection />
      </Layout>
    </>
  );
};

export default ServiceDetail;
