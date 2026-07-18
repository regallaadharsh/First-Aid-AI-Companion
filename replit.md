# Overview

This is an AI First Aid Companion application designed to provide offline emergency guidance with voice assistance. It's a full-stack web application built as a Progressive Web App (PWA) that helps users navigate emergency medical situations through step-by-step instructions and voice guidance. The application prioritizes offline functionality to ensure accessibility during emergencies when internet connectivity may be unreliable.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

The client is built using **React with TypeScript** and follows a modern component-based architecture:

- **UI Framework**: React with TypeScript for type safety and better development experience
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent, accessible design
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query for server state management and caching
- **PWA Features**: Service worker implementation for offline functionality and caching
- **Voice Integration**: Web Speech API for text-to-speech capabilities

The frontend structure separates concerns into:
- **Components**: Reusable UI components including emergency-specific components
- **Pages**: Route-level components (home, emergency guide, not found)
- **Hooks**: Custom React hooks for voice synthesis, offline status, and mobile detection
- **Services**: Voice service abstraction and utility functions

## Backend Architecture

The server follows an **Express.js REST API** pattern with TypeScript:

- **Framework**: Express.js with TypeScript for type-safe server development
- **Architecture**: Layered architecture separating routes, storage, and business logic
- **Storage Interface**: Abstract storage interface (IStorage) with in-memory implementation for development
- **Development Setup**: Vite integration for hot module replacement and development tooling
- **Database Ready**: Configured for PostgreSQL with Drizzle ORM but currently uses in-memory storage

The backend implements:
- RESTful API endpoints for emergency types, steps, contacts, and translations
- Request/response logging middleware
- Error handling middleware
- Static file serving for production builds

## Data Storage Solutions

**Current Implementation**: In-memory storage with pre-populated emergency data
**Production Ready**: PostgreSQL database with Drizzle ORM schema defined

The data model includes:
- **Emergency Types**: Categories of emergencies (CPR, bleeding, burns, etc.)
- **Emergency Steps**: Detailed step-by-step instructions for each emergency type
- **Translations**: Multi-language support for internationalization
- **Emergency Contacts**: Critical contact numbers (911, poison control, etc.)

Each table includes appropriate metadata like priorities, visual hints, equipment lists, and audio text for voice synthesis.

## Authentication and Authorization

Currently, the application does not implement user authentication as it's designed for immediate emergency access. This architectural decision prioritizes speed of access during critical situations over user management complexity.

## External Dependencies

### Third-Party Services
- **Neon Database**: PostgreSQL hosting service (configured but not currently active)
- **Replit Integration**: Development environment with specific plugins and error handling

### Core Dependencies
- **@tanstack/react-query**: Server state management and caching
- **drizzle-orm**: TypeScript ORM for PostgreSQL
- **@radix-ui/react-***: Accessible UI component primitives
- **wouter**: Lightweight routing library
- **tailwindcss**: Utility-first CSS framework
- **vite**: Build tool and development server

### Voice and PWA Features
- **Web Speech API**: Browser-native text-to-speech functionality
- **Service Worker**: Custom implementation for offline caching
- **Web App Manifest**: PWA configuration for mobile app-like experience

### Development Tools
- **TypeScript**: Type safety across the entire stack
- **tsx**: TypeScript execution for development
- **esbuild**: Fast JavaScript bundler for production builds

The application is designed to work offline-first, with all critical emergency data cached locally through the service worker, ensuring functionality even without internet connectivity.