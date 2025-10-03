# Overview

This is a comprehensive Security+ SY0-701 exam preparation application that covers all official CompTIA exam objectives. The application helps users study and prepare for the Security+ certification exam with interactive questions, progress tracking, and domain-specific study modes covering all 5 exam domains. Originally started as a Red Team vs Blue Team game, it has been completely redesigned to align with the official CompTIA SY0-701 exam structure and objectives.

## Recent Updates (October 2025)
- **100% OpenAI-Powered Questions**: All questions are now dynamically generated using OpenAI GPT-4o for unlimited unique content
- **Professor Messer Integration (Oct 3)**: Enhanced question generator with Professor Messer's SY0-701 course notes AND video transcripts (all 121 videos) as authoritative reference for maximum accuracy and authentic exam alignment
- **Fresh Questions Every Session**: Each study session generates completely new questions from OpenAI API
- **Enhanced Randomization**: Implemented crypto-based randomization for truly random question and answer option shuffling
- **Streamlined Study Modes**: Removed "Review" mode, focusing on Practice (with explanations) and Exam Simulation (timed, no explanations)
- **Exam Confirmation Dialog**: Added confirmation modal before starting exam simulation with clear expectations
- **Accurate Question Counts**: Practice sessions now deliver exact number of questions selected (10, 20, 30, 50, or 90)
- **Auto-Start Exam Mode**: Exam simulation automatically uses all 5 domains with 90 questions and 90-minute timer
- **Answer Shuffling**: Questions now randomize answer positions to prevent pattern memorization
- **Fixed Time Statistics**: Corrected time tracking to accurately reflect total session duration
- **Fixed Exam Mode Bug (Oct 3)**: Exam simulation no longer shows detailed explanations after answers (was showing full explanations incorrectly)
- **Optimized Question Generation (Oct 3)**: Increased batch size to 40 questions per request, reduced max_tokens to 8000, cached transcript excerpts in memory, and reduced transcript data by 80% for significantly faster generation (~24s for 10 questions, <60s for 90 questions)
- **Confirmed Exam Question Count**: Security+ SY0-701 exam has maximum 90 questions - app correctly configured for this
- **Parallel Domain Generation**: All 5 domains generate questions simultaneously with automatic retry logic ensuring exactly 90 questions for exam mode
- **Fixed Timer Display**: Removed duplicate hardcoded timer from header - timer now continuously counts down without resets
- **Direct Explanations (Oct 3)**: Removed Professor Messer attribution from answer explanations - explanations now provide direct educational content without mentioning the source material
- **Fixed Answer Display Bug (Oct 3)**: Corrected issue where correct answer was showing as 'undefined' in feedback - now properly displays the actual answer text with error handling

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
- **OpenAI-Powered Question Generation**: All questions are generated dynamically using GPT-4o API following official CompTIA Security+ SY0-701 exam format
- **Unlimited Unique Questions**: Every study session generates completely fresh questions ensuring no repetition across sessions
- **Dual Study Mode System**: Practice mode (with explanations, domain selection, custom question counts) and Exam Simulation (90 questions, 90 minutes, all domains)
- **Domain Selection**: Users can select specific domains for practice sessions from General Security, Threats/Vulnerabilities, Security Architecture, Operations, and Program Management
- **Flexible Question Counts**: Practice sessions support 10, 20, 30, 50, or 90 questions with exact count delivery
- **Progress Tracking**: Performance analytics with domain-specific scoring, weak area identification, and study recommendations

## Component Structure
- **Screen-Based Navigation**: Main screens for welcome/configuration, study session, and results analysis
- **Modular Study Components**: Reusable components for question cards, domain selection, progress tracking, and results display
- **Interactive Question System**: Scenario-based question cards with multiple choice answers, explanations, and performance feedback
- **Responsive Design**: Mobile-first approach with responsive layouts optimized for study sessions on any device

## Data Layer
- **Dynamic Question Generation**: Questions generated on-demand from OpenAI API for each study session
- **Professor Messer Content Integration**: Question generator uses Professor Messer's SY0-701 course notes AND video transcripts (all 121 videos) as authoritative reference, ensuring questions align with his teaching methodology, terminology, and exam preparation approach
- **Video Transcript Analysis**: For each domain, the system loads relevant video transcript excerpts to provide OpenAI with Professor Messer's exact spoken explanations and teaching style
- **Domain-Specific Knowledge Base**: Each of the 5 Security+ domains includes Professor Messer's key teaching points from both written notes and video content covering security controls, threat actors, architecture patterns, security operations, and governance concepts
- **Question Caching**: Generated questions are cached in memory to avoid duplicate API calls within a session
- **Study Session Management**: Real-time tracking of user progress, answers, and performance metrics
- **Type Safety**: Full TypeScript coverage with Zod schemas for runtime validation of study data
- **OpenAI Integration**: GPT-4o model acts as "Professor Messer" when generating questions, using his specific terminology (CIA Triad, Security Control Types, Zero Trust, etc.), phrasing from video transcripts, and teaching style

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