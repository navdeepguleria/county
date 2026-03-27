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
                  src="https://customer-assets.emergentagent.com/job_trinity-realty/artifacts/m4mrom7d_Rattha-logo.png" 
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
                <div className="projects-grid">
                  <div className="project-card">
                    <span className="project-name">Prestige Bella Vista</span>
                    <span className="project-location">Porur, Chennai</span>
                  </div>
                  <div className="project-card">
                    <span className="project-name">IT SEZ Chennai</span>
                    <span className="project-location">Chennai</span>
                  </div>
                  <div className="project-card">
                    <span className="project-name">Residential Developments</span>
                    <span className="project-location">Multiple Locations</span>
                  </div>
                  <div className="project-card">
                    <span className="project-name">Business Centres</span>
                    <span className="project-location">Pan India</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="group-carousel">
              <Carousel className="project-carousel">
                <CarouselContent>
                  <CarouselItem>
                    <div className="carousel-image-wrapper">
                      <img 
                        src="https://customer-assets.emergentagent.com/job_trinity-realty/artifacts/tbr7fsih_1.png" 
                        alt="Modern Villa Development"
                        className="carousel-image"
                      />
                    </div>
                  </CarouselItem>
                  <CarouselItem>
                    <div className="carousel-image-wrapper">
                      <img 
                        src="https://customer-assets.emergentagent.com/job_trinity-realty/artifacts/87m48ywc_2.png" 
                        alt="Contemporary Apartments"
                        className="carousel-image"
                      />
                    </div>
                  </CarouselItem>
                  <CarouselItem>
                    <div className="carousel-image-wrapper">
                      <img 
                        src="https://customer-assets.emergentagent.com/job_trinity-realty/artifacts/rq50lret_3.png" 
                        alt="Premium Residential Complex"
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
      <section className="group-section alternate">
        <div className="container">
          <div className="group-visual-layout">
            <div className="group-info">
              <div className="group-logo-container">
                <img 
                  src="https://customer-assets.emergentagent.com/job_trinity-realty/artifacts/dickcaap_HLP%20Logo.png" 
                  alt="HLP Group" 
                  className="group-logo"
                />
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
                <div className="projects-grid">
                  <div className="project-card">
                    <span className="project-name">HLP Galleria</span>
                    <span className="project-location">Sector-62, Mohali</span>
                  </div>
                  <div className="project-card">
                    <span className="project-name">HLP Social Square</span>
                    <span className="project-location">Zirakpur</span>
                  </div>
                  <div className="project-card">
                    <span className="project-name">Bella Homes I & II</span>
                    <span className="project-location">Sector-5, Derabassi</span>
                  </div>
                  <div className="project-card">
                    <span className="project-name">Aero Arcade</span>
                    <span className="project-location">Aerocity, Mohali</span>
                  </div>
                  <div className="project-card">
                    <span className="project-name">Urban Vatika</span>
                    <span className="project-location">Zirakpur</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="group-carousel">
              <Carousel className="project-carousel">
                <CarouselContent>
                  <CarouselItem>
                    <div className="carousel-image-wrapper">
                      <img 
                        src="https://customer-assets.emergentagent.com/job_trinity-realty/artifacts/9rwmi784_Galleria.jpg" 
                        alt="HLP Galleria"
                        className="carousel-image"
                      />
                    </div>
                  </CarouselItem>
                  <CarouselItem>
                    <div className="carousel-image-wrapper">
                      <img 
                        src="https://customer-assets.emergentagent.com/job_trinity-realty/artifacts/o0r9zrif_Social%20Square.jpg" 
                        alt="HLP Social Square"
                        className="carousel-image"
                      />
                    </div>
                  </CarouselItem>
                  <CarouselItem>
                    <div className="carousel-image-wrapper">
                      <img 
                        src="https://customer-assets.emergentagent.com/job_trinity-realty/artifacts/pcemcckp_Bella%20Homes.jpg" 
                        alt="Bella Homes"
                        className="carousel-image"
                      />
                    </div>
                  </CarouselItem>
                  <CarouselItem>
                    <div className="carousel-image-wrapper">
                      <img 
                        src="https://customer-assets.emergentagent.com/job_trinity-realty/artifacts/770lygrv_Aeroarcade.jpg" 
                        alt="Aero Arcade"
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

      {/* Affinity Buildtech Section */}
      <section className="group-section">
        <div className="container">
          <div className="group-visual-layout">
            <div className="group-info">
              <div className="group-logo-container">
                <img 
                  src="https://customer-assets.emergentagent.com/job_trinity-realty/artifacts/clfv2otu_Affinity%20Buildtech.png" 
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
                <div className="projects-grid">
                  <div className="project-card">
                    <span className="project-name">Affinity Belgravia</span>
                    <span className="project-location">Zirakpur</span>
                  </div>
                  <div className="project-card">
                    <span className="project-name">Affinity Greens</span>
                    <span className="project-location">Zirakpur</span>
                  </div>
                  <div className="project-card">
                    <span className="project-name">The Eminence</span>
                    <span className="project-location">Zirakpur</span>
                  </div>
                  <div className="project-card">
                    <span className="project-name">Eminence Plaza</span>
                    <span className="project-location">Zirakpur</span>
                  </div>
                  <div className="project-card">
                    <span className="project-name">Venezia Floors</span>
                    <span className="project-location">Zirakpur</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="group-carousel">
              <Carousel className="project-carousel">
                <CarouselContent>
                  <CarouselItem>
                    <div className="carousel-image-wrapper">
                      <img 
                        src="https://customer-assets.emergentagent.com/job_trinity-realty/artifacts/n9aa8z1z_Belgravia.jpg" 
                        alt="Affinity Belgravia"
                        className="carousel-image"
                      />
                    </div>
                  </CarouselItem>
                  <CarouselItem>
                    <div className="carousel-image-wrapper">
                      <img 
                        src="https://customer-assets.emergentagent.com/job_trinity-realty/artifacts/ugok45aa_Affinity-Greens.jpg" 
                        alt="Affinity Greens"
                        className="carousel-image"
                      />
                    </div>
                  </CarouselItem>
                  <CarouselItem>
                    <div className="carousel-image-wrapper">
                      <img 
                        src="https://customer-assets.emergentagent.com/job_trinity-realty/artifacts/ugo2499e_The-Eminence.jpg" 
                        alt="The Eminence"
                        className="carousel-image"
                      />
                    </div>
                  </CarouselItem>
                  <CarouselItem>
                    <div className="carousel-image-wrapper">
                      <img 
                        src="https://customer-assets.emergentagent.com/job_trinity-realty/artifacts/0h2zmpzq_Eminence-Plaza.jpg" 
                        alt="Eminence Plaza"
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
