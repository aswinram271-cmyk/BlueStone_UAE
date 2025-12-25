import { Helmet } from 'react-helmet-async';
import Layout from '@/components/layout/Layout';
import HeroSection from '@/components/home/HeroSection';
import ServicesSection from '@/components/home/ServicesSection';
import IndustriesSection from '@/components/home/IndustriesSection';
import WhyChooseUsSection from '@/components/home/WhyChooseUsSection';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import CertificationsPreview from '@/components/home/CertificationsPreview';
import CTASection from '@/components/home/CTASection';

const Index = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Gulf Manpower Solutions LLC",
    "description": "Leading manpower supply company in UAE providing skilled workforce solutions across welding, electrical, FMCG, construction, and industrial sectors since 1994.",
    "url": "https://gulfmanpower.ae",
    "logo": "https://gulfmanpower.ae/logo.png",
    "telephone": "+971501234567",
    "email": "info@gulfmanpower.ae",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Business Bay",
      "addressLocality": "Dubai",
      "addressCountry": "AE"
    },
    "sameAs": [
      "https://facebook.com/gulfmanpower",
      "https://linkedin.com/company/gulfmanpower",
      "https://twitter.com/gulfmanpower"
    ],
    "areaServed": {
      "@type": "GeoCircle",
      "geoMidpoint": {
        "@type": "GeoCoordinates",
        "latitude": 25.2048,
        "longitude": 55.2708
      }
    }
  };

  const localBusinessData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Gulf Manpower Solutions LLC",
    "image": "https://gulfmanpower.ae/logo.png",
    "priceRange": "$$",
    "telephone": "+971501234567",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Business Bay",
      "addressLocality": "Dubai",
      "addressRegion": "Dubai",
      "postalCode": "00000",
      "addressCountry": "AE"
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
        "opens": "08:00",
        "closes": "18:00"
      }
    ]
  };

  return (
    <>
      <Helmet>
        <title>Manpower Supply Company in UAE | Gulf Manpower Solutions</title>
        <meta name="description" content="Leading manpower supply company in UAE. 30+ years providing skilled welders, electricians, FMCG workers, pipeline technicians & more. ISO certified. Get a free quote today!" />
        <meta name="keywords" content="manpower supply UAE, workforce solutions Dubai, welding manpower, electrician manpower, FMCG workers UAE, construction labor supply" />
        <link rel="canonical" href="https://gulfmanpower.ae" />
        
        {/* Open Graph */}
        <meta property="og:title" content="Manpower Supply Company in UAE | Gulf Manpower Solutions" />
        <meta property="og:description" content="Leading manpower supply company in UAE with 30+ years experience. Skilled workforce for welding, electrical, FMCG, construction & industrial sectors." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://gulfmanpower.ae" />
        <meta property="og:image" content="https://gulfmanpower.ae/og-image.jpg" />
        
        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Manpower Supply Company in UAE | Gulf Manpower Solutions" />
        <meta name="twitter:description" content="Leading manpower supply company in UAE with 30+ years experience." />
        
        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(localBusinessData)}
        </script>
      </Helmet>
      
      <Layout>
        <HeroSection />
        <ServicesSection />
        <WhyChooseUsSection />
        <IndustriesSection />
        <CertificationsPreview />
        <TestimonialsSection />
        <CTASection />
      </Layout>
    </>
  );
};

export default Index;
