import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import SectionHeading from '@/components/ui/SectionHeading';
import CTASection from '@/components/home/CTASection';

const galleryImages = [
  { id: 1, title: 'Welding Operations', category: 'Welding', description: 'Expert welders at work on industrial projects' },
  { id: 2, title: 'Pipeline Installation', category: 'Pipeline', description: 'Gas pipeline installation and maintenance' },
  { id: 3, title: 'Electrical Work', category: 'Electrical', description: 'Certified electricians on industrial installations' },
  { id: 4, title: 'Warehouse Operations', category: 'Warehouse', description: 'Efficient warehouse management team' },
  { id: 5, title: 'Construction Site', category: 'Construction', description: 'Construction labor at major project sites' },
  { id: 6, title: 'Fabrication Workshop', category: 'Fabrication', description: 'Steel fabrication and metal works' },
  { id: 7, title: 'Safety Training', category: 'Training', description: 'Regular safety training sessions' },
  { id: 8, title: 'Team Deployment', category: 'Operations', description: 'Workforce deployment across UAE' },
];

const categories = ['All', 'Welding', 'Pipeline', 'Electrical', 'Warehouse', 'Construction', 'Fabrication', 'Training'];

const Gallery = () => {
  return (
    <>
      <Helmet>
        <title>Gallery | Gulf Manpower Solutions - Our Work in Action</title>
        <meta name="description" content="View our gallery showcasing Gulf Manpower Solutions workforce in action - welding, electrical, pipeline, fabrication, and construction projects across UAE." />
        <link rel="canonical" href="https://gulfmanpower.ae/gallery" />
      </Helmet>

      <Layout>
        {/* Hero Section */}
        <section className="relative py-20 lg:py-28 bg-hero-gradient overflow-hidden">
          <div className="absolute inset-0 industrial-pattern opacity-20" />
          <div className="container-wide relative z-10">
            <div className="max-w-3xl">
              <span className="inline-block px-4 py-1.5 bg-accent/20 text-accent rounded-full text-sm font-medium mb-4">
                Our Portfolio
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
                Project Gallery
              </h1>
              <p className="text-xl text-primary-foreground/80 leading-relaxed">
                See our skilled workforce in action across various industries and projects
              </p>
            </div>
          </div>
        </section>

        {/* Category Filter */}
        <section className="py-8 bg-muted border-b border-border">
          <div className="container-wide">
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map((category) => (
                <button
                  key={category}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    category === 'All'
                      ? 'bg-accent text-accent-foreground'
                      : 'bg-card text-muted-foreground hover:text-foreground hover:bg-card/80'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="section-padding bg-background">
          <div className="container-wide">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {galleryImages.map((image, index) => (
                <div
                  key={image.id}
                  className="group relative bg-card rounded-2xl overflow-hidden border border-border hover:border-accent/30 transition-all duration-300 animate-fade-up"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="aspect-[4/3] bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                    <div className="text-center p-4">
                      <div className="w-16 h-16 mx-auto bg-accent/20 rounded-2xl flex items-center justify-center mb-3">
                        <span className="text-2xl font-bold text-accent">{image.id}</span>
                      </div>
                      <p className="text-muted-foreground text-sm">{image.category}</p>
                    </div>
                  </div>
                  <div className="p-4">
                    <span className="text-xs text-accent font-medium">{image.category}</span>
                    <h3 className="font-semibold text-foreground mt-1">{image.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{image.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Info Section */}
        <section className="section-padding bg-muted">
          <div className="container-wide text-center">
            <SectionHeading
              badge="Our Work"
              title="Professional Workforce Across Industries"
              subtitle="Our teams are deployed across major construction, oil & gas, and manufacturing projects throughout the UAE and GCC region."
            />
            
            <Link to="/contact">
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 gap-2">
                Start Your Project
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
          </div>
        </section>

        <CTASection />
      </Layout>
    </>
  );
};

export default Gallery;
