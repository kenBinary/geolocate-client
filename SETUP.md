# Setup Guide - IP Geolocation App Frontend

## Prerequisites

- **Node.js** v18+ (Download from https://nodejs.org/)
- **npm** (bundled with Node.js) or alternative package manager (yarn, pnpm)
- Backend API running and accessible

Verify installation:
```bash
node --version  # Should output v18.x.x or higher
npm --version   # Should output 9.x.x or higher
```

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

This installs all dependencies defined in `package.json`, including React, TypeScript, Vite, TailwindCSS, and React Query.

### 2. Environment Configuration

Create a `.env` file in the project root:

```env
VITE_API_BASE_URL=http://localhost:3000
```

Update the URL to match your backend API endpoint. Vite exposes environment variables prefixed with `VITE_` to the client bundle.

### 3. Start Development Server

```bash
npm run dev
```

The Vite dev server will start at `http://localhost:5173` with HMR (Hot Module Replacement) enabled. The port may auto-increment if 5173 is occupied.

### 4. Access Application

Navigate to the URL displayed in the terminal output (typically `http://localhost:5173`).

## Build & Deployment

### Production Build

```bash
npm run build
```

Generates optimized static assets in the `dist/` directory using TypeScript compilation and Vite bundling.

### Preview Production Build

```bash
npm run preview
```

Serves the production build locally for testing before deployment.

## Application Architecture

- **Frontend Framework:** React 19 with TypeScript
- **Build Tool:** Vite 5.x (esbuild-powered dev server and Rollup production builds)
- **Routing:** React Router v7 with client-side navigation
- **State Management:** TanStack Query (React Query) for server state
- **Styling:** TailwindCSS v4 with DaisyUI component library
- **API Communication:** REST API calls with JWT authentication

## API Integration

The application requires a running backend with these endpoints:

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/users/signup` | User registration |
| POST | `/users/login` | Authentication (returns JWT) |
| GET | `/search-history` | Fetch user's search history |
| POST | `/search-history` | Create search history entry |
| DELETE | `/search-history/:id` | Delete specific entry |
| DELETE | `/search-history` | Clear all history |

Authentication uses JWT tokens stored in `localStorage`. All authenticated requests include the token in the `Authorization` header.

## Troubleshooting

### Port Conflict
If port 5173 is in use, Vite automatically attempts 5174, 5175, etc. Check terminal output for the active URL.

### API Connection Failures
- Verify backend is running at the configured `VITE_API_BASE_URL`
- Check browser DevTools Network tab for failed requests
- Ensure CORS is properly configured on the backend
- Confirm JWT token is valid and not expired

### Build Errors
```bash
# Clear dependency cache and reinstall
rm -rf node_modules package-lock.json
npm install

# Clear Vite cache
rm -rf node_modules/.vite
```

### TypeScript Errors
```bash
# Check TypeScript configuration
npx tsc --noEmit
```

## Development Workflow

```bash
# Lint code
npm run lint

# Type check without emitting
npx tsc --noEmit

# Clean install
npm ci

# Update dependencies (caution)
npm update
```

## Project Structure

```
src/
├── app/                    # Application bootstrap
│   ├── App.tsx            # Root component with QueryClientProvider
│   ├── main.tsx           # Entry point (ReactDOM.render)
│   └── routes.tsx         # Route definitions
├── components/            # Shared components
│   └── ProtectedRoute.tsx # Authentication guard HOC
├── features/              # Feature modules
│   ├── Auth/             # Authentication domain
│   └── Dashboard/        # Dashboard domain
└── pages/                # Route components
```

## Technology Stack Details

- **React 19:** Latest React with concurrent features
- **TypeScript:** Static typing with strict mode enabled
- **Vite:** Native ESM dev server, ~10x faster than webpack
- **React Router v7:** Type-safe routing with data loading patterns
- **TanStack Query:** Declarative data fetching with automatic caching, background refetching, and stale-while-revalidate
- **TailwindCSS v4:** JIT compiler with CSS-in-JS via Vite plugin
- **DaisyUI:** Semantic component classes for rapid UI development

## Notes

- Authentication state persists via `localStorage`
- API responses are cached by React Query with configurable stale times
- Protected routes automatically redirect to auth page when unauthenticated
- The app follows feature-based architecture (features/Auth, features/Dashboard)
- ESLint configuration uses flat config format (eslint.config.js)
