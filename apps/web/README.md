# Uptiq Frontend - Professional Website Monitoring Dashboard

A modern, responsive frontend for Uptiq website monitoring application built with Next.js 16, TypeScript, and Tailwind CSS.

## Features Implemented

### 🔐 Authentication System

- **Login/Signup forms** with validation and error handling
- **JWT token management** with automatic refresh
- **Protected routes** that redirect to login if not authenticated
- **Secure API calls** with automatic token injection

### 🏠 Landing Page

- **Modern marketing design** with hero section
- **Feature showcase** with icon cards
- **Responsive navigation** with mobile menu
- **Call-to-action sections** and professional footer

### 📊 Dashboard & Monitoring

- **Real-time dashboard** with website overview
- **Live status indicators** (UP/DOWN) with visual feedback
- **Performance metrics** (response times, uptime stats)
- **Interactive charts** for response time trends
- **Multi-region support** status display

### 🌐 Website Management

- **Add/remove websites** with URL validation
- **Website grid view** with status cards
- **Detailed website status** page with history
- **External link** to monitored sites
- **Real-time updates** every 30 seconds

### 🎨 Professional UI/UX

- **Responsive design** for mobile, tablet, and desktop
- **Smooth animations** and transitions
- **Modern component library** (Buttons, Cards, Badges, Inputs)
- **Dark/light theme** support ready
- **Loading states** and error handling
- **Interactive charts** using Recharts

## Technical Implementation

### Frontend Stack

- **Next.js 16** with App Router
- **TypeScript** for type safety
- **Tailwind CSS 4** for styling
- **Lucide React** for icons
- **Recharts** for data visualization
- **Axios** for API communication

### API Integration

- **RESTful API calls** to Express.js backend
- **JWT authentication** with automatic token handling
- **Error handling** with user-friendly messages
- **Request/response interceptors** for auth
- **Real-time polling** for live updates

### Components Structure

```
components/
├── auth/                 # Authentication components
│   ├── login-form.tsx
│   └── signup-form.tsx
├── dashboard/           # Dashboard components
│   ├── dashboard-layout.tsx
│   ├── dashboard-overview.tsx
│   └── website-status-detail.tsx
├── landing/            # Landing page components
│   └── landing-page.tsx
└── ui/                # Reusable UI components
    ├── badge.tsx
    ├── button.tsx
    ├── card.tsx
    └── input.tsx
```

### Pages Structure

```
app/
├── /                    # Landing page
├── /login              # Login page
├── /signup             # Signup page
└── /dashboard/         # Protected dashboard
    ├── /               # Dashboard overview
    ├── /websites       # Website management
    └── /website/[id]  # Individual website details
```

## Getting Started

### Prerequisites

- Node.js 18+
- Backend API running on port 3000

### Installation

1. Install dependencies:

   ```bash
   cd apps/frontend
   npm install
   # or
   bun install
   ```

2. Set up environment variables:

   ```bash
   cp .env.local.example .env.local
   ```

   Configure `NEXT_PUBLIC_API_URL` to point to your backend.

3. Run development server:

   ```bash
   npm run dev
   # or
   bun dev
   ```

4. Build for production:
   ```bash
   npm run build
   npm start
   ```

## API Integration

### Authentication Endpoints

- `POST /user/login` - User login
- `POST /user/signup` - User registration

### Website Endpoints

- `GET /websites` - Get all user websites
- `POST /websites` - Add new website
- `GET /status/:id` - Get website status history

### Real-time Updates

- Custom hook `useRealTimeUpdates` for polling
- Automatic refresh every 30 seconds
- Manual refresh capability
- Error handling and loading states

## Key Features Demonstrated

### 1. Professional Design

- Modern, clean interface with consistent styling
- Smooth animations and micro-interactions
- Responsive grid layouts
- Professional color scheme and typography

### 2. User Experience

- Intuitive navigation with sidebar menu
- Form validation and error feedback
- Loading states and progress indicators
- Mobile-optimized responsive design

### 3. Data Visualization

- Interactive charts for response time trends
- Status indicators with visual feedback
- Statistical dashboard with key metrics
- Historical data display

### 4. Technical Excellence

- TypeScript for type safety
- Component-based architecture
- Custom hooks for reusable logic
- Error boundaries and graceful degradation

## Production Considerations

### Performance Optimizations

- Image optimization with Next.js Image component
- Code splitting and lazy loading
- Efficient re-rendering with React hooks
- Optimized bundle sizes

### Security Best Practices

- Environment variable protection
- JWT token secure storage
- Input validation and sanitization
- XSS protection through React

### Accessibility

- Semantic HTML structure
- Keyboard navigation support
- Screen reader compatibility
- Color contrast compliance

This frontend provides a complete, production-ready user interface for Uptiq website monitoring platform, demonstrating modern web development best practices and professional design principles.
