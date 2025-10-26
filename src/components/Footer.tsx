import { Mail, Phone, MapPin, Github, Twitter, Linkedin } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-background-secondary border-t border-card-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center shadow-glow">
                <span className="text-white font-bold text-lg">TT</span>
              </div>
              <span className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                TickerTracker
              </span>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Professional stock tracking platform with real-time data and 
              advanced analytics for smart investment decisions.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-muted-foreground hover:text-primary transition-smooth">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="text-muted-foreground hover:text-primary transition-smooth">
                  About
                </a>
              </li>
              <li>
                <a href="#testimonials" className="text-muted-foreground hover:text-primary transition-smooth">
                  Testimonials
                </a>
              </li>
              <li>
                <a href="#contact" className="text-muted-foreground hover:text-primary transition-smooth">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Support</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-smooth">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-smooth">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-smooth">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-smooth">
                  API Documentation
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Get in Touch</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-accent" />
                <span className="text-muted-foreground text-sm">support@tickertracker.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-accent" />
                <span className="text-muted-foreground text-sm">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-4 h-4 text-accent" />
                <span className="text-muted-foreground text-sm">New York, NY</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex space-x-4 mt-6">
              <a
                href="#"
                className="w-10 h-10 bg-gradient-card rounded-lg flex items-center justify-center border border-card-border hover:shadow-glow transition-all duration-300 group"
              >
                <Twitter className="w-4 h-4 text-muted-foreground group-hover:text-accent" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gradient-card rounded-lg flex items-center justify-center border border-card-border hover:shadow-glow transition-all duration-300 group"
              >
                <Linkedin className="w-4 h-4 text-muted-foreground group-hover:text-accent" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gradient-card rounded-lg flex items-center justify-center border border-card-border hover:shadow-glow transition-all duration-300 group"
              >
                <Github className="w-4 h-4 text-muted-foreground group-hover:text-accent" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-card-border mt-12 pt-8 text-center">
          <p className="text-muted-foreground">
            © 2024 TickerTracker. All rights reserved. Built with precision and care.
          </p>
        </div>
      </div>
    </footer>
  );
};