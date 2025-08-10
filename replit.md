# EduVisa Global - International Student Visa Agency

## Overview
EduVisa Global is a comprehensive full-stack web application designed to assist international students with university applications and the visa process. It provides information on universities worldwide, application guidance, and expert consultation services for student visas. The platform aims to streamline the complex process of studying abroad for international students.

## User Preferences
Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Routing**: Wouter
- **UI Framework**: Radix UI components with shadcn/ui
- **Styling**: Tailwind CSS (custom theming, responsive design)
- **State Management**: TanStack Query
- **Forms**: React Hook Form with Zod validation
- **UI/UX Decisions**: Modern card-based layouts, gradient backgrounds, color-coded sections for different categories (e.g., countries, universities), interactive elements (hover effects, carousels, accordions), and responsive design across all devices. Specific design elements include:
    - Comprehensive navigation bars (various styles implemented and selected, like Double Row, Minimal Clean, Gradient Bar) with DTR Consultation branding.
    - Enhanced hero sections with statistics and CTAs.
    - Multi-tab search interfaces with real-time filtering.
    - Professional team member cards and detailed office overviews.
    - Accordion-style FAQs.
    - Autoscale deployment on Replit.
    - Notification history management with detailed views, search, filtering, and status management.
    - Complete About Us menu structure including Our Office, Our Teams, FAQs, Resources, Events & News pages.

### Backend
- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js (RESTful API)
- **Database**: PostgreSQL with Drizzle ORM
- **Database Provider**: Neon serverless PostgreSQL
- **Session Management**: Express sessions with PostgreSQL store
- **Development**: tsx
- **Core Features**:
    - **Authentication**: Secure JWT authentication with bcrypt hashing, role-based access control (user/admin), and protected routes.
    - **Database Schema**: Contact Inquiries, Students, Appointments, Applications.
    - **API Structure**: Organized by functionality (e.g., `/api/contact`, `/api/students`, `/api/appointments`, `/api/applications`).
    - **Document Management**: Secure file upload system (Multer) with JWT-based access control, organized storage, and support for various file types (PDF, DOC, JPG, etc.). Implemented a bidirectional document request workflow between admin and users, ensuring document status synchronization with application records.
    - **Admin Dashboard**: Enhanced with user management (roles), student application management (status updates), university management (CRUD operations), and real-time data updates.

### Build & Deployment
- **Development**: Vite dev server (HMR), Replit-hosted development, PostgreSQL provisioning via Replit.
- **Production**: esbuild for server bundling, Vite for client bundling, Autoscale deployment on Replit.
- **Environment**: Node.js 20, PostgreSQL 16.
- **Build Process**: Client build with `vite build`, server build with `esbuild`, production start serves static files and API from a single Node.js process.

## External Dependencies

### Core
- **@neondatabase/serverless**: Serverless PostgreSQL connection.
- **drizzle-orm**: Type-safe ORM for PostgreSQL.
- **@tanstack/react-query**: Server state management and caching.
- **wouter**: Lightweight React router.
- **@radix-ui/***: Unstyled, accessible UI primitives.
- **multer**: Node.js middleware for handling `multipart/form-data`.
- **bcrypt**: Password hashing.
- **jsonwebtoken**: JWT implementation for authentication.

### Development & UI/UX
- **drizzle-kit**: Database migrations and schema management.
- **tsx**: TypeScript execution for development.
- **tailwindcss**: Utility-first CSS framework.
- **vite**: Fast build tool and development server.
- **class-variance-authority**: Type-safe styling variants.
- **cmdk**: Command palette component.
- **embla-carousel-react**: Carousel/slider components.
- **lucide-react**: Icon library.

## Recent Changes

✓ **February 10, 2025**: Enhanced Australia Universities Page with Authentic University Logos and Layout Improvements
- **University Logo Integration**: Replaced generic text-based Top Universities section with authentic university logos from Wikipedia Commons including University of Melbourne, Australian National University, University of Sydney, UNSW Sydney, University of Queensland, Monash University, University of Western Australia, University of Adelaide, University of Technology Sydney, Macquarie University, Griffith University, and RMIT University
- **Hero Section Enhancement**: Added Australia country background image (Sydney Opera House) with gradient overlay maintaining teal branding consistency and proper background positioning
- **Popular Courses Button Alignment**: Fixed card layout alignment issues by implementing flexbox structure ensuring all "Learn More" buttons align at the bottom of each card consistently across different content heights
- **Professional Grid Layout**: Implemented responsive 2-3-6 column grid system for university logos with hover effects, proper spacing, and QS World ranking information for authentic institutional representation
- **Component Error Resolution**: Fixed React component errors in institutional partners with proper fallback handling for undefined IconComponent references

✓ **February 8, 2025**: Optimized Hero Section Image Loading Performance
- **Advanced Image Preloading**: Implemented intelligent image preloading system with priority-based loading (current slide gets high priority, others get low priority)
- **Loading State Management**: Added loading state tracking with visual feedback using teal-themed loading placeholders during image loads
- **Hardware Acceleration**: Applied CSS optimizations including `transform: translateZ(0)`, `backfaceVisibility: hidden`, and `perspective: 1000px` for better GPU acceleration
- **Browser Optimization**: Added `decoding: async`, `fetchPriority` hints, and `imageRendering: crisp-edges` for improved browser rendering performance
- **Transition Improvements**: Enhanced slide transitions with smooth opacity changes (700ms ease-out for loaded images, 300ms ease-in for loading)
- **Resource Hints**: Implemented `rel="prefetch"` for background images to leverage browser's native prefetching capabilities
- **CSS Containment**: Added `contain: layout style paint` for better layout performance and reduced repaints
- **Memory Efficient**: Replaced heavy DOM-based preloading with lightweight browser prefetch hints to reduce memory usage
- **Perceived Performance**: Added animated teal gradient placeholder during image loading to improve user experience
- **Color Consistency**: Updated all loading states and placeholders to match the website's teal/cyan branding theme

✓ **February 7, 2025**: Completed Comprehensive Countries Page Redesign Based on Provided Design Attachments
- **Complete Countries Page Overhaul**: Created brand new /study-destinations page replacing existing countries layout with professional design matching provided images
- **19 World-Class Destinations**: Comprehensive coverage of study destinations including Australia, Canada, China, Denmark, Dubai, France, Germany, Hungary, India, Japan, Malaysia, New Zealand, Norway, Poland, Qatar, South Korea, Sweden, and UK
- **Professional Country Cards**: Each destination features full-screen background imagery, comprehensive information (tuition fees, English requirements, key benefits), and dual action buttons (Learn More/Apply Now)
- **Hero Section Enhancement**: Professional gradient hero with overlay text, consultant contact CTA, and study abroad messaging
- **Related Articles System**: Dynamic articles section with country-specific filtering, live article badges, and comprehensive policy updates coverage
- **Interactive Tab System**: Filterable content tabs for All Countries, Australia, Canada, UK, US, Germany, and France with real-time article filtering
- **Contact CTA Section**: Elegant closing section with consultant imagery, dual action buttons (Enquire now/Download Guide), and professional design elements
- **Ultra-Compact Design**: Maintained user's preferred minimal padding and professional spacing throughout all sections
- **Route Integration**: Added /study-destinations route to App.tsx with proper import structure and navigation support

✓ **February 5, 2025**: Added Study Destinations, Why Choose Us, Student Testimonials Sections, Students Say and Institutions Section, Our Institutional Partners Section, Our Services Section, and General Inquiries Management
- **Study Destinations Component**: Created comprehensive study destinations section on home page featuring 9 countries (Australia, Canada, UK, US, Germany, France, New Zealand, Japan, South Korea) with interactive cards, university information, tuition ranges, and working "Learn More" buttons that redirect to respective university pages
- **Why Choose Us Component**: Added professional benefits section highlighting Personalized Matching, Application Support, and Visa Assistance with animated icons, trust indicators (10,000+ students placed, 500+ partner universities, 15+ years experience, 98% success rate), and hover effects
- **Student Testimonials Component**: Implemented dynamic carousel testimonials system featuring real student experiences with auto-sliding functionality (3-second intervals), manual navigation arrows, dot indicators, 5-star ratings, animated quote marks, multiple testimonials sliding simultaneously, and statistics (4.9/5 rating, 2,500+ happy students, 95%+ recommendation rate)
- **Students Say and Institutions Section**: Created comprehensive video-style section with "Our Expert Team" (Dr. Sarah Mitchell - Education Consultant, Michael Johnson - Visa Specialist) and "Student Success Stories" (Ananya Patel - Harvard, James Liu - Toronto), featuring professional animations, hover effects, video thumbnails with play buttons, duration indicators, and statistics (500+ testimonials, 15+ experts, 98% success rate)
- **Our Institutional Partners Section**: Implemented dynamic partners showcase with three categories (Education, Insurance, Legal Partners), continuous sliding icon animations (left-to-right and right-to-left), hover-triggered info buttons, professional tooltips, click redirects to relevant pages, and statistics (500+ partner institutions, 50+ countries, 15+ years partnership)
- **Our Services Section**: Created comprehensive services showcase with 6 professional service cards (University Selection, Application Assistance, Visa Support, Scholarship Guidance, Test Preparation, Pre-Departure Support), staggered slide-up entrance animations, color-coded backgrounds, hover effects with card lifting and scaling, interactive feature lists with checkmarks, and statistics (15+ years experience, 10,000+ students served, 98% success rate, 50+ countries)
- **Country Routing**: Implemented proper routing for Learn More buttons directing to existing university pages (/australia-universities, /canada-universities, /uk-universities, /usa-universities, /germany-universities, etc.)
- **Professional Design**: Cards feature gradient backgrounds, country codes, English requirements (IELTS/TOEFL), top universities, tuition information, and hover animations
- **General Inquiries Management**: Added comprehensive admin dashboard tab for managing incoming general inquiries with auto-generated credentials, status management, detailed view dialogs, and contact functionality
- **Database Integration**: Full integration with existing backend API endpoints for inquiry management and status tracking

✓ **January 31, 2025**: Updated UK Universities Page with Complete Top Universities List
- **Comprehensive UK University Database**: Updated with all 22 top UK universities from user-provided attachment including Cambridge University, Coventry University, Durham University, Imperial College London, King's College London (KCL), London School of Economics (LSE), Oxford University, Royal Holloway University of London, University College London (UCL), University of Aberdeen, University of Bath, University of Bristol, University of Edinburgh, University of Glasgow, University of Leeds, University of Liverpool, University of Manchester, University of Sheffield, University of Southampton, University of St Andrews, University of Sussex, and University of Warwick
- **Detailed University Information**: Each university includes accurate location (England/Scotland), world ranking, UK ranking, acceptance rates, tuition fees, IELTS requirements, GPA requirements, specialties, founding year, student population, and international student percentage
- **Professional Styling**: Maintained consistent card-based layout with color-coded badges, comprehensive university details, and responsive design for optimal user experience
- **Authentic Data**: All university information sourced from user-provided attachment ensuring accuracy and completeness of the UK university database

✓ **January 31, 2025**: Created 20 Professional Navbar Design Types for DTR Consultation
- **First 10 Navbar Designs**: Classic Top, Split Header, Centered Logo, Mega Menu, Sidebar Toggle, Transparent, Double Row, Icon Based, Minimal Clean, and Gradient Bar navigation styles
- **Second 10 New Navbar Designs**: Sticky Float, Tab Based, Search Focus, Card Style, Breadcrumb, Split Logo, Rounded Pills, Vertical Split, Mobile First, and Dark Theme navigation styles
- **User Selected Favorites**: Client selected Double Row, Minimal Clean, and Gradient Bar as preferred navbar styles from the first set
- **Authentic DTR Branding**: All 20 navbar designs incorporate authentic DTR Consultation branding, logo, menu items (Offers in Australia, Study Destination, Find Course, Our Services, About Us), and Apply Now/Login buttons
- **Interactive Demos**: Each navbar includes fully functional interactive elements, hover effects, responsive design, and professional styling
- **Design Variety**: Comprehensive range from traditional horizontal layouts to innovative floating designs, dark themes, mobile-first approaches, and modern card-based navigation
- **Professional Implementation**: Each demo maintains DTR Consultation brand consistency while showcasing unique navigation patterns and user experience approaches
- **Page Route**: /demonavigation route provides access to all 20 navbar style demonstrations with detailed feature descriptions and implementation guidelines