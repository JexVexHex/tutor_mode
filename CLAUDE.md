# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a comprehensive educational tutor environment that combines multiple learning modalities: standalone HTML5 tutorials, a modern Next.js application for web development education, structured learning plans, and AI-powered programming tutoring capabilities.

## Architecture Overview

The project consists of three main educational components:

1. **Static HTML5 Tutorial** (`index.html`) - Interactive web fundamentals tutorial
2. **Next.js Tutorial Application** (`nextjs-tutorial/`) - Modern React/TypeScript development environment  
3. **Structured Learning Plans** (`learning-plan/`) - Curriculum-based educational content
4. **AI Tutor Specifications** (`prompts/`) - Comprehensive tutoring system documentation

## Development Commands

### Next.js Tutorial Application
```bash
cd nextjs-tutorial
npm install          # Install dependencies
npm run dev          # Start development server with Turbopack
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

### HTML5 Tutorial
- Static files - open `index.html` directly in browser
- No build process required for static content

## Project Structure

### Core Educational Content
- `index.html` - Interactive HTML5 tutorial with forms, tables, semantic elements
- `learning-plan/html5/` - Structured curriculum with lessons, exercises, quizzes, and assessments
- `nextjs-tutorial/` - Full Next.js 15 application with React 19, TypeScript, and Tailwind CSS

### AI Tutor System Documentation  
- `prompts/PRD.md` - 600+ line Product Requirements Document for AI Tutor Mode
- `prompts/TutorMode.md` - Implementation rules and behavior configuration
- `prompts/lesson_prompt.md` - Lesson-specific prompting guidance

### Supporting Assets
- `images/` - Educational visual assets (circle.png, square.png)
- `nextjs-tutorial/public/` - Next.js static assets

## Technology Stack

### Next.js Application
- **Framework**: Next.js 15 with App Router
- **Frontend**: React 19, TypeScript 5
- **Styling**: Tailwind CSS 4
- **Build Tool**: Turbopack (development)
- **Path Aliases**: `@/*` maps to project root

### Static Content
- **HTML5**: Semantic markup with accessibility features
- **CSS**: Modern styling for educational content
- **Assets**: PNG images for visual learning aids

## Educational Architecture

### Learning Plan Structure (`learning-plan/html5/`)
- `lessons/` - Sequential curriculum content in markdown
- `exercises/` - Hands-on coding practice files
- `quizzes/` - Assessment HTML files  
- `final-project/` - Capstone project templates
- `assessment-guide.md` - Evaluation criteria and rubrics

### AI Tutor Integration
The tutor system is designed for IDE integration with:
- Socratic teaching methodology
- Progressive difficulty adjustment
- Real-time code review using YAML format
- Personalized learning paths
- Research-driven content updates

## Development Guidelines

### Next.js Development
- Follow React 19 and Next.js 15 best practices
- Use TypeScript for all new code
- Maintain component structure in `app/` directory
- Utilize Tailwind CSS for styling

### Educational Content
- Maintain semantic HTML structure and accessibility
- Follow existing tutorial format and progression
- Ensure all code examples are runnable and current
- Preserve educational structure outlined in learning plans

### AI Tutor Development
- Adhere to pedagogical principles in PRD (prompts/PRD.md:1)
- Follow tutor behavior rules in TutorMode.md (prompts/TutorMode.md:1)
- Implement 5-level hint progression system
- Use structured YAML format for code reviews