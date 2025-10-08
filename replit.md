# EduVisa Global - International Student Visa Agency

## Overview
EduVisa Global is a comprehensive full-stack web application designed to assist international students with university applications and the visa process. It provides information on universities worldwide, application guidance, and expert consultation services for student visas. The platform aims to streamline the complex process of studying abroad for international students, offering a clear business vision to simplify international education access and tap into a significant market of aspiring global students.

## Recent Changes
### October 8, 2025
- **482 Visa Application System**: Implemented comprehensive visa application system for Skills in Demand (Subclass 482) visa with:
  - Normalized database schema with 5 tables: visa_482_applications (main), visa_482_employment_history, visa_482_qualifications, visa_482_dependents, visa_482_documents
  - Complete storage layer with CRUD operations for all application entities
  - Secure API endpoints (POST/GET/PATCH) with JWT authentication middleware at /api/visa482/applications
  - Multi-step application form UI (4 steps): Personal Information, Employment Details, English Language Proficiency, Additional Information
  - Authentication-gated form access - requires login before submission
  - Successfully tested end-to-end with Playwright confirming database persistence and user flow

### October 6, 2025
- **Sponsor (Employer) Obligations Section Added**: Added comprehensive employer eligibility and obligations section to Skills in Demand Visa page covering all 4 stages: (1) Approved Sponsor Status with business requirements and compliance history, (2) Labour Market Testing with LMT requirements and exemptions, (3) Salary/Financial Capacity including SAF levy and market rate protection, (4) Ongoing Obligations including wage protection, notification duties, record keeping, and sanctions. Includes "Partnership Principle" summary with modern tabbed interface and color-coded warnings.

### October 5, 2025
- **Skills in Demand Visa (Subclass 482) Page**: Created comprehensive, modern page for Australian Subclass 482 visa with detailed information on all four streams (Core Skills, Specialist Skills, Labour Agreement, Subsequent Entrant), December 2024 updates, eligibility requirements, and interactive tabs/accordions. Includes costs table, salary thresholds, key benefits, and common refusal reasons. Routes: `/skills-in-demand-visa` and `/subclass-482`.

## User Preferences
- Preferred communication style: Simple, everyday language
- Font Requirements: Use "Gotham Narrow A, Gotham Narrow B" font family throughout the website
- Dropdown UI Requirements: Always use scrollable dropdowns with fixed height constraints 
- Design Consistency: Ultra-compact professional spacing with minimal padding (py-8 maximum)
- Scrollbar Behavior: Hover-based scrollbar visibility - only show on mouse scroll/hover, never always visible
- Authentication Requirements: Google OAuth integration alongside traditional login system

## System Architecture

### Frontend
- **Framework**: React 18 with TypeScript, Vite as build tool, Wouter for routing.
- **UI Framework**: Radix UI components with shadcn/ui.
- **Styling**: Tailwind CSS (custom theming, responsive design).
- **State Management**: TanStack Query.
- **Forms**: React Hook Form with Zod validation.
- **UI/UX Decisions**: Modern card-based layouts, gradient backgrounds, color-coded sections, interactive elements (hover effects, carousels, accordions), and responsive design. Specific design elements include comprehensive navigation bars (e.g., Double Row, Minimal Clean, Gradient Bar), enhanced hero sections with statistics and CTAs, multi-tab search interfaces with real-time filtering, professional team member cards, detailed office overviews, accordion-style FAQs, and notification history management. Autoscale deployment is used on Replit.

### Backend
- **Runtime**: Node.js with TypeScript, Express.js (RESTful API).
- **Database**: PostgreSQL with Drizzle ORM, utilizing Neon serverless PostgreSQL.
- **Session Management**: Express sessions with PostgreSQL store.
- **Development**: tsx.
- **Core Features**:
    - **Authentication**: Secure JWT authentication with bcrypt hashing, role-based access control (user/admin), and protected routes.
    - **Database Schema**: Manages Contact Inquiries, Students, Appointments, and Applications.
    - **API Structure**: Organized by functionality (e.g., `/api/contact`, `/api/students`).
    - **Document Management**: Secure file upload system (Multer) with JWT-based access control, organized storage, and support for various file types. Implements a bidirectional document request workflow with status synchronization.
    - **Admin Dashboard**: Enhanced with user management, student application management (status updates), university management (CRUD operations), and real-time data updates.

### Build & Deployment
- **Development**: Vite dev server (HMR), Replit-hosted development, PostgreSQL provisioning via Replit.
- **Production**: esbuild for server bundling, Vite for client bundling, Autoscale deployment on Replit.
- **Environment**: Node.js 20, PostgreSQL 16.
- **Build Process**: Client build with `vite build`, server build with `esbuild`, production serves static files and API from a single Node.js process.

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