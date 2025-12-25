import { Star, Quote } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';

const testimonials = [
  {
    name: 'Ahmed Al Maktoum',
    role: 'Project Director',
    company: 'Emirates Construction LLC',
    content: 'Gulf Manpower has been our trusted partner for over 5 years. Their welders and fabricators are highly skilled and consistently meet our quality standards. Excellent service!',
    rating: 5,
  },
  {
    name: 'Mohammed Hassan',
    role: 'Operations Manager',
    company: 'Abu Dhabi Petroleum Services',
    content: 'The rapid deployment capability of Gulf Manpower is exceptional. They provided us with 50 certified pipeline technicians within 48 hours for an urgent project.',
    rating: 5,
  },
  {
    name: 'Sarah Thompson',
    role: 'HR Director',
    company: 'Global Logistics UAE',
    content: 'Professional, reliable, and always responsive. Their warehouse staff and helpers have significantly improved our operational efficiency. Highly recommended!',
    rating: 5,
  },
];

const TestimonialsSection = () => {
  return (
    <section className="section-padding bg-muted">
      <div className="container-wide">
        <SectionHeading
          badge="Testimonials"
          title="What Our Clients Say"
          subtitle="Trusted by leading companies across the UAE for reliable manpower solutions"
        />

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.name}
              className="bg-card rounded-2xl p-8 border border-border relative animate-fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <Quote className="absolute top-6 right-6 h-10 w-10 text-accent/20" />
              
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                ))}
              </div>

              {/* Content */}
              <p className="text-foreground leading-relaxed mb-6">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                  <span className="text-accent font-bold text-lg">
                    {testimonial.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  <p className="text-sm text-accent">{testimonial.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
