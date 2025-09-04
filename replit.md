# Job Description Generator

## Overview

This is a full-stack web application for generating professional job descriptions using AI. The application allows users to either input natural language prompts describing their hiring needs or fill out structured fields to create comprehensive job descriptions. Built with React frontend, Express backend, and integrated with OpenAI's GPT-5 for intelligent content generation.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript and Vite for fast development and building
- **UI Library**: Shadcn/ui components built on Radix UI primitives for consistent, accessible design
- **Styling**: Tailwind CSS with custom design tokens and CSS variables for theming
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation for type-safe form management

### Backend Architecture
- **Framework**: Express.js with TypeScript for the REST API server
- **Build System**: ESBuild for fast server-side bundling and tsx for development execution
- **Data Storage**: In-memory storage with interface abstraction for easy database migration
- **Schema Validation**: Zod schemas for request/response validation and type generation
- **Error Handling**: Centralized error middleware with structured error responses

### Data Storage Solutions
- **Current**: Memory-based storage using Map data structures for development
- **Database Ready**: Drizzle ORM configured for PostgreSQL with schema definitions
- **Migration Support**: Drizzle Kit configured for database schema migrations
- **Session Management**: connect-pg-simple for PostgreSQL session storage when database is added

### Authentication and Authorization
- **Session-based**: Express sessions with cookie-based authentication (configured but not yet implemented)
- **Database Sessions**: Prepared for PostgreSQL session storage with connect-pg-simple

## External Dependencies

### AI Integration
- **OpenAI GPT-5**: Primary AI service for job description generation and natural language processing
- **API Configuration**: Environment variable based API key management

### Database Services
- **Neon Database**: Serverless PostgreSQL configured via @neondatabase/serverless driver
- **Connection**: DATABASE_URL environment variable for connection string

### Development Services
- **Replit Integration**: Custom Vite plugins for Replit development environment
- **Error Overlay**: Runtime error modal for development debugging
- **Code Mapping**: Cartographer plugin for enhanced development experience

### UI and Styling
- **Font Services**: Google Fonts integration (Inter, Architects Daughter, DM Sans, Fira Code, Geist Mono)
- **Icon Library**: Lucide React for consistent iconography
- **Component Primitives**: Radix UI for accessible, unstyled component foundations

### Utility Libraries
- **Date Handling**: date-fns for date manipulation and formatting
- **Validation**: Zod for runtime type validation and schema generation
- **Styling Utilities**: clsx and tailwind-merge for conditional CSS classes
- **Carousel**: Embla Carousel for interactive content displays
- **Command Interface**: cmdk for command palette functionality