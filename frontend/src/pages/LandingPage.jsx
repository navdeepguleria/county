import React, { useState } from 'react';
import { Building2, MapPin, Phone, Mail, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { toast } from '../components/ui/sonner';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '../components/ui/carousel';

const LandingPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock submission
    toast.success("Thank you for your interest!", {
      description: "Our team will contact you shortly.",
    });
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <img 
          src="https://images.pexels.com/photos/7822978/pexels-photo-7822978.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" 
          alt="Premium Township" 
          className="hero-image"
        />
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">A New Era of Premium Living</h1>
            <p className="hero-subtitle">Three Legacy Builders. One Exceptional Township in New Chandigarh.</p>
            <div className="hero-partners">
              <span>Affinity Buildtech</span>
              <span className="separator">•</span>
              <span>HLP Group</span>
              <span className="separator">•</span>
              <span>Rattha Group</span>
            </div>
          </div>
        </div>
      </section>

      {/* Rattha Group Section */}
      <section className="group-section">
        <div className="container">
          <div className="group-visual-layout">
            <div className="group-info">
              <div className="group-logo-container">
                <img 
                  src="https://rattha.com/images/Rattha-logo.png" 
                  alt="Rattha Group" 
                  className="group-logo"
                />
              </div>
              <div className="group-header">
                <h2 className="group-title">Rattha Group</h2>
                <p className="group-tagline">Vision on Wings</p>
              </div>
              <div className="group-description">
                <p>
                  Established in 1992 and based in Chennai, India, Rattha Group has grown into a diversified conglomerate with presence across Clothing, Hospitality, Healthcare, Infrastructure & Housing Development, and Co-Work Spaces. With a footprint in 15 countries and partnerships with 10 global service partners, the group employs around 6,000 professionals worldwide.
                </p>
                <p className="group-philosophy">
                  The deep-rooted values derived from diversified interests position Rattha Group strongly on the global market podium, creating ultimate value and excellent returns across the business cycle.
                </p>
              </div>
              <div className="projects-showcase">
                <h3 className="projects-title">Notable Projects</h3>
                <div className="projects-list">
                  <div className="project-tag">Prestige Bella Vista, Porur - Chennai</div>
                  <div className="project-tag">IT SEZ Chennai</div>
                  <div className="project-tag">Residential Developments</div>
                  <div className="project-tag">Business Centres</div>
                </div>
              </div>
            </div>
            <div className="group-carousel">
              <Carousel className="project-carousel">
                <CarouselContent>
                  <CarouselItem>
                    <div className="carousel-image-wrapper">
                      <img 
                        src="https://images.unsplash.com/photo-1580041065738-e72023775cdc" 
                        alt="Luxury Residential Complex"
                        className="carousel-image"
                      />
                    </div>
                  </CarouselItem>
                  <CarouselItem>
                    <div className="carousel-image-wrapper">
                      <img 
                        src="https://images.unsplash.com/photo-1561321698-40ae82a47b9e" 
                        alt="Modern High-Rise Buildings"
                        className="carousel-image"
                      />
                    </div>
                  </CarouselItem>
                  <CarouselItem>
                    <div className="carousel-image-wrapper">
                      <img 
                        src="https://images.unsplash.com/photo-1615406020658-6c4b805f1f30" 
                        alt="Commercial Development"
                        className="carousel-image"
                      />
                    </div>
                  </CarouselItem>
                </CarouselContent>
                <CarouselPrevious />
                <CarouselNext />
              </Carousel>
            </div>
          </div>
        </div>
      </section>

      {/* HLP Group Section */}
      {/* 
        TO REPLACE PLACEHOLDERS:
        1. Logo: Replace the logo-placeholder div with: 
           <img src="YOUR_LOGO_URL" alt="HLP Group" className="group-logo" />
        
        2. Carousel Images: Replace carousel-placeholder divs with:
           <img src="YOUR_IMAGE_URL" alt="Description" className="carousel-image" />
      */}
      <section className="group-section alternate">
        <div className="container">
          <div className="group-visual-layout reverse">
            <div className="group-carousel">
              <Carousel className="project-carousel">
                <CarouselContent>
                  <CarouselItem>
                    <div className="carousel-image-wrapper carousel-placeholder">
                      <span className="carousel-placeholder-text">Project Image 1</span>
                    </div>
                  </CarouselItem>
                  <CarouselItem>
                    <div className="carousel-image-wrapper carousel-placeholder">
                      <span className="carousel-placeholder-text">Project Image 2</span>
                    </div>
                  </CarouselItem>
                  <CarouselItem>
                    <div className="carousel-image-wrapper carousel-placeholder">
                      <span className="carousel-placeholder-text">Project Image 3</span>
                    </div>
                  </CarouselItem>
                </CarouselContent>
                <CarouselPrevious />
                <CarouselNext />
              </Carousel>
            </div>
            <div className="group-info">
              <div className="group-logo-container">
                <div className="logo-placeholder">
                  <span className="placeholder-text">HLP Group Logo</span>
                </div>
              </div>
              <div className="group-header">
                <h2 className="group-title">HLP Group</h2>
                <p className="group-tagline">Building a Lifestyle, Not Just Real Estate</p>
              </div>
              <div className="group-description">
                <p>
                  Since 1997, Home and Land Planners (HLP) Group has been a leading real estate development company in the region. Excelling as an evolutionary leader in both residential and commercial domains, HLP delivers projects with incredible views, close proximity to important hubs, and mindful designing while creating sufficient space at an unprecedented pace.
                </p>
                <p className="group-philosophy">
                  The facilitation service of HLP Group has been radically improving standards by creating state-of-the-art realty and infrastructure projects.
                </p>
              </div>
              <div className="projects-showcase">
                <h3 className="projects-title">Signature Developments</h3>
                <div className="projects-list">
                  <div className="project-tag">HLP Galleria, Mohali</div>
                  <div className="project-tag">HLP Social Square, Zirakpur</div>
                  <div className="project-tag">Bella Homes I & II, Derabassi</div>
                  <div className="project-tag">Aero Arcade, Aerocity Mohali</div>
                  <div className="project-tag">Urban Vatika, Zirakpur</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Affinity Buildtech Section */}
      <section className="group-section">
        <div className="container">
          <div className="group-visual-layout">
            <div className="group-info">
              <div className="group-logo-container">
                <img 
                  src="https://affinitybuildtech.com/wp-content/uploads/2023/03/logo_loader.png" 
                  alt="Affinity Buildtech" 
                  className="group-logo"
                />
              </div>
              <div className="group-header">
                <h2 className="group-title">Affinity Buildtech</h2>
                <p className="group-tagline">Commitment. Honesty. Transparency.</p>
              </div>
              <div className="group-description">
                <p>
                  Affinity Buildtech envisions developing environment-friendly spaces that strike a balance between country life and city life, giving way to sustainable, green, and luxury living which is affordable by all. The mission is to provide homes that not only offer a high standard of living but also incorporate a feeling of belongingness through healthy community living.
                </p>
                <p className="group-philosophy">
                  With a proven track record of timely delivered, debt-free projects, Affinity Buildtech has built trust through transparency, loyalty, discipline, and unwavering hard work.
                </p>
              </div>
              <div className="projects-showcase">
                <h3 className="projects-title">Award-Winning Projects</h3>
                <div className="projects-list">
                  <div className="project-tag">Affinity Belgravia</div>
                  <div className="project-tag">Affinity Greens</div>
                  <div className="project-tag">The Eminence</div>
                  <div className="project-tag">Eminence Plaza</div>
                  <div className="project-tag">Venezia Floors</div>
                </div>
              </div>
            </div>
            <div className="group-carousel">
              <Carousel className="project-carousel">
                <CarouselContent>
                  <CarouselItem>
                    <div className="carousel-image-wrapper">
                      <img 
                        src="https://images.unsplash.com/photo-1741764014072-68953e93cd48" 
                        alt="Luxury Interior Design"
                        className="carousel-image"
                      />
                    </div>
                  </CarouselItem>
                  <CarouselItem>
                    <div className="carousel-image-wrapper">
                      <img 
                        src="https://images.unsplash.com/photo-1519662978799-2f05096d3636" 
                        alt="Architectural Excellence"
                        className="carousel-image"
                      />
                    </div>
                  </CarouselItem>
                  <CarouselItem>
                    <div className="carousel-image-wrapper">
                      <img 
                        src="https://images.pexels.com/photos/36057188/pexels-photo-36057188.jpeg" 
                        alt="Modern Facade Design"
                        className="carousel-image"
                      />
                    </div>
                  </CarouselItem>
                </CarouselContent>
                <CarouselPrevious />
                <CarouselNext />
              </Carousel>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="contact-section">
        <div className="container">
          <div className="contact-wrapper">
            <div className="contact-info">
              <h2 className="contact-title">Register Your Interest</h2>
              <p className="contact-description">
                Be among the first to experience this premium township. Share your details and our team will reach out to you.
              </p>
              <div className="contact-features">
                <div className="feature-item">
                  <Building2 className="feature-icon" />
                  <span>Premium Residential Plots</span>
                </div>
                <div className="feature-item">
                  <MapPin className="feature-icon" />
                  <span>Strategic Location in New Chandigarh</span>
                </div>
              </div>
            </div>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <Input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <Input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <Input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <Textarea
                  name="message"
                  placeholder="Message (Optional)"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="form-input"
                />
              </div>
              <Button type="submit" className="submit-button">
                Submit Inquiry
                <ArrowRight className="button-icon" />
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3 className="footer-brand">Premium Township</h3>
              <p className="footer-tagline">New Chandigarh</p>
              <p className="footer-text">
                A joint venture by Affinity Buildtech, HLP Group, and Rattha Group
              </p>
            </div>
            <div className="footer-section">
              <h4 className="footer-heading">Contact Information</h4>
              <div className="footer-contact">
                <div className="contact-item">
                  <Phone size={16} />
                  <span>+91-XXXX-XXXXXX</span>
                </div>
                <div className="contact-item">
                  <Mail size={16} />
                  <span>info@premiumtownship.com</span>
                </div>
                <div className="contact-item">
                  <MapPin size={16} />
                  <span>New Chandigarh, Punjab, India</span>
                </div>
              </div>
            </div>
            <div className="footer-section">
              <h4 className="footer-heading">Partner Groups</h4>
              <ul className="footer-links">
                <li>Affinity Buildtech</li>
                <li>HLP Group</li>
                <li>Rattha Group</li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2025 Premium Township. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
