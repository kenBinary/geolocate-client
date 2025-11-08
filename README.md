# IP Geolocation App - Frontend

A modern React application for IP geolocation lookup with user authentication and search history management.

## 🚀 Features

- **User Authentication**: Sign up and sign in functionality with JWT-based authentication
- **IP Geolocation Lookup**: Search for geolocation information of any IP address
- **Search History**: Track and manage your IP lookup history
- **Protected Routes**: Secure dashboard access for authenticated users only


## 📋 Prerequisites

Before running this project, make sure you have the following installed:

- **Node.js** (v18 or higher recommended)
- **Backend API** running (see backend repository for setup instructions)

## 🔧 Installation

1. **Clone the repository** (if not already done):

   ```bash
   git clone <repository-url>
   cd ip-geolocation-app/frontend
   ```

2. **Install dependencies**:

   ```bash
   npm install
   ```

3. **Configure environment variables**:

   Create a `.env` file in the root of the frontend directory:

   ```bash
   VITE_API_BASE_URL=http://localhost:3000
   ```

   Replace `http://localhost:3000` with your backend API URL if different.

## 🏃 Running the Application

### Development Mode

Start the development server with hot module replacement:

```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or another port if 5173 is in use).

## 📁 Project Structure

```
src/
├── app/                    # Application setup
│   ├── App.tsx            # Root component
│   ├── main.tsx           # Application entry point
│   └── routes.tsx         # Route definitions
├── components/            # Shared components
│   └── ProtectedRoute.tsx # Route protection wrapper
├── features/              # Feature-based modules
│   ├── Auth/             # Authentication feature
│   │   ├── api/          # Auth API calls
│   │   ├── components/   # Auth UI components
│   │   ├── hooks/        # Auth custom hooks
│   │   └── types/        # Auth TypeScript types
│   └── Dashboard/        # Dashboard feature
│       ├── api/          # Dashboard API calls
│       ├── components/   # Dashboard UI components
│       ├── hooks/        # Dashboard custom hooks
│       └── types/        # Dashboard TypeScript types
└── pages/                # Page components
    ├── AuthPage.tsx      # Authentication page
    └── DashBoardPage.tsx # Dashboard page
```
## 🌐 API Integration

The frontend expects the following backend endpoints:

- `POST /users/signup` - User registration
- `POST /users/login` - User authentication
- `GET /search-history` - Fetch search history
- `POST /search-history` - Create search history entry
- `DELETE /search-history/:id` - Delete specific entry
- `DELETE /search-history` - Delete all entries

Make sure your backend API is running and properly configured.

## 🎨 Styling

This project uses:

- **TailwindCSS v4** with Vite plugin for styling
- **DaisyUI** for pre-built component themes
- Custom CSS in `src/app/index.css`

## 🐛 Troubleshooting

### Port Already in Use

If port 5173 is already in use, Vite will automatically try the next available port. Check the terminal output for the actual URL.

### API Connection Issues

- Verify the backend API is running
- Check the `VITE_API_BASE_URL` in your `.env` file
- Ensure there are no CORS issues on the backend

### Build Errors

- Clear `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Clear Vite cache: `rm -rf node_modules/.vite`