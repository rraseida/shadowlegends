# FlowDesk Pro - UK Productivity Software

## Overview

FlowDesk Pro is a modern web application designed as a productivity software targeting UK professionals. The application features a comprehensive landing page with hero sections, feature highlights, screenshots, testimonials, and call-to-action components. Built with React and TypeScript, it utilizes a full-stack architecture with Express.js backend and PostgreSQL database support.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Components**: Shadcn/ui component library with Radix UI primitives for accessibility
- **Styling**: Tailwind CSS with custom design tokens and CSS variables for theming
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query for server state management
- **Forms**: React Hook Form with Zod validation via @hookform/resolvers

### Backend Architecture
- **Framework**: Express.js with TypeScript support
- **Development Server**: Custom Vite integration for hot module replacement in development
- **API Structure**: RESTful API with `/api` prefix routing
- **Middleware**: Express JSON parsing, URL encoding, and custom logging middleware
- **Error Handling**: Centralized error handling middleware

### Data Storage Solutions
- **Database**: PostgreSQL with Neon Database serverless driver
- **ORM**: Drizzle ORM for type-safe database operations
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Validation**: Drizzle-Zod integration for runtime type validation
- **Development Storage**: In-memory storage implementation for local development

### Authentication and Authorization
- **Session Storage**: PostgreSQL-based session storage using connect-pg-simple
- **User Management**: Basic user schema with username/password authentication
- **Security**: Prepared for implementation of proper authentication mechanisms

### Build and Deployment
- **Development**: Vite dev server with Express API integration
- **Production Build**: Separate client and server builds using Vite and esbuild
- **Static Assets**: Client built to `dist/public` directory for static serving
- **Module System**: ES modules throughout the application

### Code Organization
- **Monorepo Structure**: Shared schema and types between client and server
- **Path Aliases**: Configured TypeScript paths for clean imports (@/, @shared/)
- **Component Architecture**: Modular UI components with clear separation of concerns
- **Type Safety**: Full TypeScript coverage with strict configuration

## External Dependencies

### Database Services
- **Neon Database**: Serverless PostgreSQL for production workloads
- **Connection Pooling**: Built-in connection management via @neondatabase/serverless

### UI and Styling
- **Radix UI**: Comprehensive set of accessible UI primitives
- **Tailwind CSS**: Utility-first CSS framework with custom design system
- **Font Awesome**: Icon library for UI elements
- **Google Fonts**: Inter and other web fonts for typography

### Development Tools
- **Replit Integration**: Custom Vite plugins for Replit environment
- **Development Banner**: Replit development environment indicator
- **Error Overlay**: Runtime error modal for development debugging

### Build Dependencies
- **Vite**: Fast build tool and development server
- **esbuild**: JavaScript bundler for server-side code
- **PostCSS**: CSS processing with Tailwind CSS and Autoprefixer

### Utility Libraries
- **date-fns**: Date manipulation and formatting
- **clsx**: Conditional className utility
- **class-variance-authority**: Component variant management
- **nanoid**: Unique ID generation
- **cmdk**: Command palette component