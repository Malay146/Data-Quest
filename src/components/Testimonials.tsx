import { Star, Quote } from "lucide-react";

export const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Day Trader",
      avatar: "SC",
      content: "TickerTracker's real-time analytics have completely transformed my trading strategy. The sentiment analysis is incredibly accurate.",
      rating: 5,
    },
    {
      name: "Michael Rodriguez",
      role: "Portfolio Manager",
      avatar: "MR",
      content: "The platform's clean interface and powerful features make it easy to track multiple portfolios. Highly recommended!",
      rating: 5,
    },
    {
      name: "Emily Johnson",
      role: "Financial Advisor",
      avatar: "EJ",
      content: "My clients love the detailed reports and insights. It's become an essential tool for our investment decisions.",
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-foreground">What Our</span>
            <span className="bg-gradient-primary bg-clip-text text-transparent"> Users Say</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Join thousands of satisfied traders and investors who trust TickerTracker 
            for their financial decisions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gradient-card p-6 rounded-2xl border border-card-border shadow-card hover:shadow-glow transition-all duration-300 group"
            >
              <div className="mb-4">
                <Quote className="w-8 h-8 text-accent mb-4 opacity-60" />
                <div className="flex items-center mb-2">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 text-warning fill-current"
                    />
                  ))}
                </div>
              </div>
              
              <p className="text-muted-foreground leading-relaxed mb-6">
                "{testimonial.content}"
              </p>
              
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center text-white font-semibold mr-4">
                  {testimonial.avatar}
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};