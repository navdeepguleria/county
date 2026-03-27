# Premium Township Landing Page - Product Requirements Document

## Original Problem Statement
Create a landing page for a Real Estate consortium (Affinity Buildtech, HLP Group, and Rattha Group) developing a new Township in New Chandigarh. Since RERA is not available, the page should focus on introducing each group with their background and projects, without highlighting specific new project details.

## User Choices & Inputs (Dec 24, 2025)
- **Design Style:** Modern & Minimalist (clean lines, sophisticated)
- **Brand Colors:** Unified premium palette (charcoal, white, gold accents)
- **Contact Info:** Dummy data for design
- **Call-to-Action:** Contact form for lead capture
- **Additional Features:** No "About Township" section, No newsletter
- **Visual Enhancements:** Logos + Image carousels for each group section

## Core Requirements (Static)
1. Hero section with premium township stock image
2. Three group sections (Rattha Group, HLP Group, Affinity Buildtech)
3. Each group section includes:
   - Company logo
   - Company overview
   - Tagline
   - Philosophy
   - Project showcase with image carousel
4. Contact form for lead capture
5. Footer with contact information

## Architecture
- **Frontend:** React with modern minimalist design
- **Styling:** Custom CSS with premium color palette
- **Components:** Shadcn UI components (Button, Input, Textarea, Carousel)
- **Carousel:** Embla Carousel with navigation controls
- **Toast Notifications:** Sonner library
- **Images:** Premium stock images from Pexels/Unsplash + Company logos

## What's Been Implemented (Dec 24, 2025)

### ✅ Frontend (Complete - Frontend Only)
1. **Landing Page Component** (`/app/frontend/src/pages/LandingPage.jsx`)
   - Hero section with aerial township image
   - Rattha Group section with logo and 3-image carousel
   - HLP Group section with 3-image carousel (reverse layout)
   - Affinity Buildtech section with logo and 3-image carousel
   - Contact form with validation
   - Professional footer

2. **Styling** (`/app/frontend/src/styles/landing.css`)
   - Modern minimalist design system
   - Premium color palette (#141416, #C9A96E, whites)
   - Two-column grid layout for group sections
   - Responsive carousel styling
   - Smooth animations and transitions
   - Hover effects on interactive elements and carousels

3. **Visual Assets:**
   - Company logos from respective websites
   - 9 high-quality stock images for carousels
   - Premium hero section image
   - Navigation arrows for carousels

4. **Features Working:**
   - Image carousels with prev/next navigation (FRONTEND ONLY)
   - Form submission with toast notification (MOCKED - frontend only)
   - Form field validation
   - Responsive design (desktop, tablet, mobile)
   - Smooth scrolling
   - Project tag hover effects
   - Carousel image zoom on hover

## Current Status
**Phase 1 Complete:** Frontend-only landing page with modern minimalist design, logos, and interactive carousels

## Prioritized Backlog

### P0 Features (Next Phase - Backend)
- Backend API for contact form submissions
- MongoDB schema for lead storage
- Email notification system for new inquiries
- Form data persistence

### P1 Features (Enhancement)
- Autoplay for carousels
- Virtual tour or video integration
- SEO optimization
- Analytics tracking
- Social media integration

### P2 Features (Future)
- Multi-language support
- Live chat integration
- Project location map
- Download brochure functionality
- Newsletter subscription
- Testimonials section

## Next Tasks
1. Backend development for contact form
2. Database integration for lead management
3. Email notification setup
4. Testing and optimization
