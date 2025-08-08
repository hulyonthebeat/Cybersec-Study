# Overview

This is a comprehensive Security+ SY0-701 exam preparation application that covers all official CompTIA exam objectives. The application helps users study and prepare for the Security+ certification exam with interactive questions, progress tracking, and domain-specific study modes covering all 5 exam domains. Originally started as a Red Team vs Blue Team game, it has been completely redesigned to align with the official CompTIA SY0-701 exam structure and objectives.

## Recent Updates (August 2025)
- **Enhanced Randomization**: Implemented crypto-based randomization for truly random question and answer option shuffling
- **Difficulty Level Removal**: Simplified to focus on real-world Security+ exam expectations without artificial difficulty tiers
- **Expanded Question Bank**: Added 32 additional realistic exam-style questions across all 5 domains
- **Answer Shuffling**: Questions now randomize answer positions to prevent pattern memorization
- **Exam-like Experience**: Every study session provides fresh question combinations and layouts

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **React with TypeScript**: Modern component-based architecture using React 18 with full TypeScript support
- **Vite Build System**: Fast development server and optimized production builds
- **Wouter Routing**: Lightweight client-side routing for single-page application navigation
- **Tailwind CSS**: Utility-first CSS framework with custom cyber-themed color palette and dark mode support
- **Shadcn/ui Components**: Comprehensive UI component library built on Radix UI primitives for accessibility

## State Management
- **Custom React Hooks**: Game state managed through `useGameState` hook with local state management
- **TanStack React Query**: Server state management and caching (configured but minimal API usage in current implementation)
- **Component-Level State**: Individual component state for UI interactions and form handling

## Study Application Architecture
- **Comprehensive Question Bank**: Extensive question database covering all 5 Security+ domains with 3 difficulty levels
- **Study Mode System**: Multiple study modes including Practice (with explanations), Exam Simulation (timed), and Review (weak areas)
- **Domain Selection**: Users can select specific domains or combinations from General Security, Threats/Vulnerabilities, Security Architecture, Operations, and Program Management
- **Progress Tracking**: Performance analytics with domain-specific scoring, weak area identification, and study recommendations

## Component Structure
- **Screen-Based Navigation**: Main screens for welcome/configuration, study session, and results analysis
- **Modular Study Components**: Reusable components for question cards, domain selection, progress tracking, and results display
- **Interactive Question System**: Scenario-based question cards with multiple choice answers, explanations, and performance feedback
- **Responsive Design**: Mobile-first approach with responsive layouts optimized for study sessions on any device

## Data Layer
- **Comprehensive Question Database**: Extensive library of Security+ questions organized by domain and difficulty level
- **Study Session Management**: Real-time tracking of user progress, answers, and performance metrics
- **Type Safety**: Full TypeScript coverage with Zod schemas for runtime validation of study data
- **Static Content**: Question banks and study materials loaded from local storage with no external dependencies

## Backend Architecture
- **Express.js Server**: Minimal REST API server with middleware for development
- **Development Setup**: Vite integration for hot module replacement and development tooling
- **Production Build**: Static file serving with bundled client assets

# External Dependencies

## Core Framework Dependencies
- **@neondatabase/serverless**: PostgreSQL serverless database driver (configured but not actively used)
- **drizzle-orm & drizzle-kit**: Type-safe ORM with PostgreSQL dialect for potential future database features
- **express**: Node.js web framework for API server

## UI and Styling
- **@radix-ui/***: Comprehensive suite of accessible UI primitives for modals, dropdowns, navigation
- **tailwindcss**: Utility-first CSS framework with PostCSS processing
- **class-variance-authority**: Type-safe variant API for component styling
- **lucide-react**: Feather-based icon library

## Development Tools
- **vite**: Build tool and development server with React plugin
- **typescript**: Static type checking and enhanced developer experience
- **@replit/vite-plugin-***: Replit-specific development plugins for error handling and debugging

## Potential Database Integration
- **PostgreSQL**: Database configured through Drizzle but not currently utilized
- **Environment Variables**: DATABASE_URL configuration ready for database connectivity
- **Migration System**: Drizzle migrations configured for schema management

The application is designed as a comprehensive exam preparation tool with minimal server dependencies, focusing on educational content delivery, interactive study sessions, and detailed performance analytics rather than data persistence or user accounts. All study progress and performance data is managed in-browser for immediate feedback and analysis.