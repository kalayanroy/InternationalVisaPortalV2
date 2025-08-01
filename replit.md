# EduVisa Global - International Student Visa Agency

## Overview
EduVisa Global is a comprehensive full-stack web application designed to assist international students with university applications and visa processes. It provides detailed global university information, application guidance, and expert consultation services, aiming to streamline the complex journey for international students.

## User Preferences
Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Routing**: Wouter
- **UI Framework**: Radix UI components with shadcn/ui design system
- **Styling**: Tailwind CSS (custom theming, responsive design)
- **State Management**: TanStack Query (server state management)
- **Forms**: React Hook Form with Zod validation
- **UI/UX Decisions**: Modern card-based layouts, gradient backgrounds, color-coded sections for visual distinction (e.g., for countries, universities, services), interactive elements (hover effects, search functionality, collapsible items), and responsive design across all devices. Specific design elements include comprehensive teal gradient headers, circular avatars for teams, and professional iconography (e.g., Lucide-React).

### Backend
- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js (RESTful API)
- **Database**: PostgreSQL with Drizzle ORM
- **Database Provider**: Neon serverless PostgreSQL
- **Session Management**: Express sessions with PostgreSQL store
- **Development**: tsx

### Core System Design
- **Authentication**: Secure JWT authentication with bcrypt hashing, role-based access control (user/admin), and session management via localStorage.
- **Data Flow**: Client-side routing, form submissions via TanStack Query mutations, Express routes interacting with PostgreSQL via Drizzle ORM. Features include optimistic updates, cache management, and comprehensive error handling.
- **Database Schema**: Key entities include Contact Inquiries, Students, Appointments, and Applications, designed to support student lifecycle management.
- **API Structure**: RESTful endpoints organized by functionality (e.g., `/api/contact`, `/api/students`, `/api/appointments`, `/api/applications`).
- **File Management**: Secure file upload system using Multer for documents (PDF, DOC, DOCX, TXT, JPG, JPEG, PNG, max 10MB) stored in organized directories with JWT-based access control.
- **Admin Dashboard**: Centralized management for users, applications, universities, and document requests with real-time updates and status tracking.
- **Document Request Workflow**: Bidirectional communication for document requests between admin and users, with status tracking and file uploads/downloads.
- **Notification System**: Comprehensive notification history with search, filtering, status management, and detailed views for various notification types.
- **Content Management**: Dynamic pages for university listings (by country), detailed university information, about us sections (office, teams, FAQs, resources, events), and contact forms.
- **Interactive Elements**: Features like a comprehensive "View All Countries" page with advanced search, multi-tab navigation, dynamic search results, and a "Get Started Today" section with an interactive contact form. Implementation of a responsive carousel for testimonials and fixed-position floating action buttons (WhatsApp, chatbot).

### Build & Deployment
- **Development**: Vite dev server with HMR, Node.js 20, PostgreSQL 16.
- **Production**: esbuild for server bundling, Vite for client bundling, deployed on Replit with autoscale.
- **Build Process**: Separate client and server builds, with the production server serving static files and API.

## External Dependencies

### Core
- **@neondatabase/serverless**: Serverless PostgreSQL connection.
- **drizzle-orm**: Type-safe ORM for PostgreSQL.
- **@tanstack/react-query**: Server state management and caching.
- **wouter**: Lightweight React router.
- **@radix-ui/***: Unstyled, accessible UI primitives.

### Development Tools
- **drizzle-kit**: Database migrations and schema management.
- **tsx**: TypeScript execution for development.
- **tailwindcss**: Utility-first CSS framework.
- **vite**: Fast build tool and development server.

### UI/UX Libraries
- **class-variance-authority**: Type-safe styling variants.
- **cmdk**: Command palette component.
- **embla-carousel-react**: Carousel/slider components.
- **lucide-react**: Icon library.

## Recent Changes

✓ **January 31, 2025**: Created Comprehensive UK Universities Page with 22 Universities
- **Complete UK University Database**: Added all 22 major UK universities including Cambridge, Oxford, Imperial College London, UCL, KCL, LSE, Edinburgh, Manchester, Bristol, Warwick, Leeds, Glasgow, Durham, Bath, St Andrews, Southampton, Sheffield, Liverpool, Aberdeen, Sussex, Coventry, and Royal Holloway
- **Detailed University Information**: Each university includes world ranking, location, tuition fees, duration, acceptance rates, student count, founding year, and popular programs
- **Advanced Search and Filtering**: Multi-filter search system with university name, program, location, and world ranking filters
- **Professional Design**: Blue gradient header, card-based layout with color-coded borders, comprehensive university details, and call-to-action buttons
- **Authentic Data**: Real university information including QS world rankings, actual tuition fees, acceptance rates, and program offerings
- **Page Route**: /uk-universities route for easy access to UK education information
- **DTR Consultation Integration**: Contact section with consultation booking and information request buttons

✓ **January 31, 2025**: Created 20 Professional Navbar Design Types for DTR Consultation
- **First 10 Navbar Designs**: Classic Top, Split Header, Centered Logo, Mega Menu, Sidebar Toggle, Transparent, Double Row, Icon Based, Minimal Clean, and Gradient Bar navigation styles
- **Second 10 New Navbar Designs**: Sticky Float, Tab Based, Search Focus, Card Style, Breadcrumb, Split Logo, Rounded Pills, Vertical Split, Mobile First, and Dark Theme navigation styles
- **User Selected Favorites**: Client selected Double Row, Minimal Clean, and Gradient Bar as preferred navbar styles from the first set
- **Authentic DTR Branding**: All 20 navbar designs incorporate authentic DTR Consultation branding, logo, menu items (Offers in Australia, Study Destination, Find Course, Our Services, About Us), and Apply Now/Login buttons
- **Interactive Demos**: Each navbar includes fully functional interactive elements, hover effects, responsive design, and professional styling
- **Design Variety**: Comprehensive range from traditional horizontal layouts to innovative floating designs, dark themes, mobile-first approaches, and modern card-based navigation
- **Professional Implementation**: Each demo maintains DTR Consultation brand consistency while showcasing unique navigation patterns and user experience approaches
- **Page Route**: /demonavigation route provides access to all 20 navbar style demonstrations with detailed feature descriptions and implementation guidelines