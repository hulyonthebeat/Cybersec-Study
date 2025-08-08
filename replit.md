# Overview

This is a Security+ (SY0-701) preparation game called "Red Team vs Blue Team". It's an interactive cybersecurity educational application where users play as the Blue Team defending against simulated Red Team attacks through multiple choice questions. The game features three difficulty levels (Basic, Intermediate, Advanced) and tracks user performance with scoring, streaks, and breach counting mechanics.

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

## Game Logic Architecture
- **Question Bank System**: Static question database organized by difficulty levels (1-3) with categorized cybersecurity scenarios
- **Game State Machine**: Manages game flow through screens (level selection → game → game over) with scoring mechanics
- **Scoring System**: Points-based system with streak counting, breach tracking, and win/lose conditions

## Component Structure
- **Screen-Based Navigation**: Main screens for level selection, gameplay, and game over states
- **Modular UI Components**: Reusable components for attack cards, feedback displays, and game headers
- **Responsive Design**: Mobile-first approach with responsive layouts and touch-friendly interfaces

## Data Layer
- **Local Data Storage**: Questions and game state stored in browser memory (no persistence)
- **Type Safety**: Full TypeScript coverage with Zod schemas for runtime validation
- **Static Assets**: Game content loaded from local question bank with no external API dependencies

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

The application is designed as a client-heavy game with minimal server dependencies, focusing on educational content delivery and user interaction rather than data persistence or user accounts.