# Landing Page Builder - Powered by D-ID

## Overview

This is a modern web application that serves as a Landing Page Builder for creating dynamic, personalized landing pages with embedded D-ID AI agents. The system allows users to input customer information (company name, logo, D-ID credentials, meeting links) and automatically generates professional landing pages with integrated AI agents for each customer.

## Recent Changes (January 17, 2025)

✓ **Landing Page Builder System**: Transformed from single ADAC page to multi-tenant landing page generator
✓ **Database Schema**: Added landing_pages table with slug, company info, D-ID credentials, and meeting links
✓ **Dynamic Routing**: Implemented /page/:slug for customer-specific landing pages  
✓ **Dashboard Interface**: Created management interface for creating and managing landing pages
✓ **API System**: Full CRUD operations for landing page management
✓ **Template Engine**: Dynamic content generation based on customer data
✓ **Default Route Change**: Dashboard is now the default route (/) instead of home page
✓ **D-ID Integration Simplified**: Replaced separate Agent ID/Client Key fields with single embed code field
✓ **Edit Functionality**: Added complete edit functionality for existing landing pages via dashboard
✓ **Partner Section**: Updated to display only company logos without text labels for cleaner design
✓ **Persistent Storage**: Switched from MemStorage to DatabaseStorage for permanent PostgreSQL data storage

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

This application follows a full-stack architecture with clear separation between frontend and backend components:

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and optimized builds
- **UI Library**: shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom ADAC brand colors
- **State Management**: TanStack Query for server state management
- **Routing**: Wouter for lightweight client-side routing

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ES modules
- **Database**: PostgreSQL with Drizzle ORM
- **Session Storage**: PostgreSQL-backed sessions using connect-pg-simple
- **API Design**: RESTful API structure under `/api` prefix

## Key Components

### Database Layer
- **ORM**: Drizzle ORM with PostgreSQL adapter
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **Schema Management**: TypeScript-first schema definitions in `shared/schema.ts`
- **Migrations**: Drizzle Kit for database migrations

### Authentication & Sessions
- Session-based authentication using PostgreSQL store
- User schema with username/password fields
- CRUD operations abstracted through storage interface

### AI Integration
- **D-ID Agent**: Third-party AI agent integration for customer service
- **Configuration**: Embedded agent with horizontal orientation
- **Fallback Handling**: Error states and loading management for agent integration

### UI Components
- Comprehensive component library using shadcn/ui
- Custom ADAC branding with yellow/orange color scheme
- Responsive design with mobile-first approach
- Accessibility features through Radix UI primitives

## Data Flow

1. **Client Requests**: React frontend makes API calls to Express backend
2. **Authentication**: Session-based auth with PostgreSQL session store
3. **Data Processing**: Express routes handle business logic and database operations
4. **Database Operations**: Drizzle ORM manages PostgreSQL interactions
5. **AI Integration**: D-ID agent handles customer service interactions
6. **Response**: JSON responses sent back to React frontend

## External Dependencies

### Core Framework Dependencies
- React ecosystem (React, React DOM, React Router via Wouter)
- Express.js for backend API
- TypeScript for type safety across the stack

### Database & Storage
- `@neondatabase/serverless`: Neon PostgreSQL driver for persistent data storage
- `drizzle-orm`: Type-safe database operations with full CRUD functionality
- `connect-pg-simple`: PostgreSQL session storage
- **DatabaseStorage**: Replaces in-memory storage for permanent data persistence

### UI & Styling
- `@radix-ui/*`: Accessible component primitives
- `tailwindcss`: Utility-first CSS framework
- `class-variance-authority`: Component variant management

### Development Tools
- `vite`: Build tool and dev server
- `drizzle-kit`: Database migration tool
- `esbuild`: Production bundling for backend

### Third-Party Integrations
- **D-ID Agent**: AI-powered customer service agent
- **Replit**: Development environment integration

## Deployment Strategy

### Development
- Vite dev server for frontend hot reloading
- Express server with TypeScript compilation via tsx
- Environment-based configuration with DATABASE_URL

### Production Build
- Frontend: Vite builds optimized static assets to `dist/public`
- Backend: esbuild bundles server code to `dist/index.js`
- Single deployment artifact with static file serving

### Environment Configuration
- Database URL required for PostgreSQL connection
- D-ID agent credentials embedded in client code
- Session configuration for PostgreSQL store

### Database Management
- Drizzle migrations for schema updates
- Push-based development workflow with `db:push`
- Production-ready PostgreSQL via Neon Database

## Key Architectural Decisions

1. **Monorepo Structure**: Single repository with `client/`, `server/`, and `shared/` directories for clear separation of concerns while enabling code sharing.

2. **TypeScript-First**: Full TypeScript implementation across frontend, backend, and shared schemas for type safety and developer experience.

3. **Session-Based Auth**: PostgreSQL-backed sessions chosen over JWT for better security and server-side session management.

4. **Drizzle ORM**: Type-safe database operations with excellent TypeScript integration and migration support.

5. **shadcn/ui**: Component library choice provides accessibility, customization, and consistent design system.

6. **Vite + Express**: Modern build tooling with traditional backend framework for optimal developer experience and production performance.

7. **Third-Party AI**: D-ID integration provides advanced conversational AI without building custom NLP capabilities.