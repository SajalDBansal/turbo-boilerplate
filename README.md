# 🚀 Turborepo Boilerplate

A modern, full-stack monorepo boilerplate built with **Turborepo**, featuring a Next.js frontend, Express.js API, Prisma with PostgreSQL, Tailwind CSS, shadcn/ui components, and Jest testing.

## ✨ Features

- **🏗️ Monorepo Architecture**: Built with Turborepo for optimal build performance and code sharing
- **⚡ Next.js 15**: Latest Next.js with App Router, Turbopack, and React 19
- **🔧 Express.js API**: TypeScript-based REST API with comprehensive testing
- **🗄️ Database**: Prisma ORM with PostgreSQL for type-safe database operations
- **🎨 UI/UX**: Tailwind CSS v4 with shadcn/ui components for beautiful, accessible interfaces
- **🧪 Testing**: Jest testing framework with comprehensive test coverage
- **📝 TypeScript**: End-to-end type safety across all packages
- **🔍 ESLint**: Consistent code quality and formatting
- **🐳 Docker**: Containerized deployment ready

## 📁 Project Structure

```
TURBO/
├── apps/
│   ├── api/                 # Express.js API server
│   │   ├── src/
│   │   ├── Dockerfile
│   │   └── package.json
│   └── web/                 # Next.js frontend application
│       ├── app/             # App Router pages
│       ├── components/      # React components
│       ├── lib/            # Utility functions
│       └── package.json
├── packages/
│   ├── database/           # Prisma schema and client
│   │   ├── prisma/
│   │   └── src/
│   ├── eslint-config/      # Shared ESLint configuration
│   ├── jest-presets/       # Shared Jest configuration
│   ├── tailwind-config/    # Shared Tailwind configuration
│   └── typescript-config/  # Shared TypeScript configuration
├── turbo.json              # Turborepo configuration
└── package.json           # Root package.json
```

## 🚀 Quick Start

### Prerequisites

- **Node.js** >= 18
- **npm** >= 11.4.2
- **PostgreSQL** database
- **Git**

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd TURBO
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   # Copy environment template
   cp apps/api/.env.example apps/api/.env
   cp apps/web/.env.example apps/web/.env
   cp packages/database/.env.example packages/database/.env
   ```

4. **Configure your database**
   ```bash
   # Update packages/database/.env with your PostgreSQL connection
   DATABASE_URL="postgresql://username:password@localhost:5432/your_database"
   ```

5. **Generate Prisma client and run migrations**
   ```bash
   npm run db:generate
   npm run db:migrate:dev
   ```

6. **Start the development servers**
   ```bash
   npm run dev
   ```

Your applications will be available at:
- **Frontend**: http://localhost:3000
- **API**: http://localhost:3001
- **Prisma Studio**: http://localhost:5555

## 🛠️ Available Scripts

### Root Level Commands

```bash
npm run dev          # Start all applications in development mode
npm run build        # Build all applications
npm run lint         # Lint all packages
npm run test         # Run tests across all packages
npm run format       # Format code with Prettier
npm run check-types  # Type check all TypeScript files
```

### Database Commands

```bash
npm run db:generate        # Generate Prisma client
npm run db:migrate:dev     # Create and apply new migration
npm run db:migrate:deploy  # Deploy migrations to production
npm run db:push           # Push schema changes to database
npm run db:seed           # Seed database with sample data
npm run db:studio         # Open Prisma Studio
```

### Individual App Commands

```bash
# Web App (Next.js)
npm run dev --filter=web
npm run build --filter=web
npm run lint --filter=web

# API Server (Express.js)
npm run dev --filter=api
npm run build --filter=api
npm run test --filter=api
```

## 🏗️ Technology Stack

### Frontend (apps/web)
- **Next.js 15** - React framework with App Router
- **React 19** - Latest React with concurrent features
- **Tailwind CSS v4** - Utility-first CSS framework
- **shadcn/ui** - Beautiful, accessible component library
- **TypeScript** - Type-safe JavaScript

### Backend (apps/api)
- **Express.js** - Fast, unopinionated web framework
- **TypeScript** - Type-safe JavaScript
- **Jest** - Testing framework
- **Supertest** - HTTP assertion library
- **CORS** - Cross-origin resource sharing
- **Morgan** - HTTP request logger

### Database (packages/database)
- **Prisma** - Next-generation ORM
- **PostgreSQL** - Powerful, open-source database
- **Prisma Studio** - Database GUI

### Development Tools
- **Turborepo** - High-performance build system
- **ESLint** - Code linting and formatting
- **Prettier** - Code formatter
- **TypeScript** - Static type checking

## 🧪 Testing

The project includes comprehensive testing setup:

```bash
# Run all tests
npm run test

# Run tests for specific package
npm run test --filter=api
npm run test --filter=web

# Run tests with coverage
npm run test -- --coverage
```

### Test Structure
- **API Tests**: Located in `apps/api/src/__tests__/`
- **Unit Tests**: Jest-based testing
- **Integration Tests**: API endpoint testing with Supertest

## 🐳 Docker Deployment

The API includes a Dockerfile for containerized deployment:

```bash
# Build the API container
docker build -t turbo-api ./apps/api

# Run the container
docker run -p 3001:3001 turbo-api
```

## 📦 Package Management

This monorepo uses npm workspaces for package management:

- **Shared packages** in `packages/` directory
- **Applications** in `apps/` directory
- **Cross-package dependencies** managed automatically
- **Build optimization** with Turborepo caching

## 🔧 Configuration Files

- **turbo.json** - Turborepo build pipeline configuration
- **tsconfig.json** - TypeScript configuration
- **eslint.config.js** - ESLint rules and plugins
- **tailwind.config.js** - Tailwind CSS configuration
- **prisma/schema.prisma** - Database schema definition

## 🚀 Deployment

### Production Build

```bash
# Build all applications
npm run build

# Start production servers
npm run start --filter=api
npm run start --filter=web
```

### Environment Variables

Make sure to set the following environment variables in production:

```bash
# Database
DATABASE_URL="postgresql://..."

# API Configuration
NODE_ENV="production"
BACKEND_PORT=3001

# Next.js Configuration
NEXT_PUBLIC_API_HOST="https://your-api-domain.com"
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 🙏 Acknowledgments

- [Turborepo](https://turborepo.com/) for the amazing build system
- [Vercel](https://vercel.com/) for Next.js and deployment platform
- [Prisma](https://prisma.io/) for the excellent ORM
- [shadcn/ui](https://ui.shadcn.com/) for the beautiful component library

---

**Happy coding! 🎉**
