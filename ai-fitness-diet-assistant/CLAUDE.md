# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

AI Fitness Diet Assistant (AI健身饮食助手) - A full-stack AI-powered fitness and diet management application with workout plans, diet management, AI analysis, and social features.

## Project Structure

This is a monorepo with multiple sub-projects:

- `app/` - React Native mobile app (iOS/Android)
- `admin/` - React + TypeScript admin dashboard (Vite, Ant Design Pro, Zustand)
- `admin-new/` - Alternative lighter admin (Vite, Ant Design, Lucide icons)
- `backend/` - Node.js/Express backend (incomplete - has node_modules but missing src/ and package.json)
- `admin-html/`, `admin-v2/` - Legacy admin implementations (not actively maintained)

## Technology Stack

### Mobile App (app/)
- React Native 0.73 + React 18
- TypeScript
- React Navigation (stack + bottom tabs)
- Zustand for state management
- Axios for API calls
- React Native Vector Icons
- React Native Chart Kit for data visualization

### Admin Dashboard (admin/ - primary)
- React 18 + TypeScript
- Vite (port 3001, proxies /api to localhost:3000)
- Ant Design 5 + Ant Design Pro Components
- React Router DOM 6
- Zustand for state management
- ECharts for data visualization

### Admin Dashboard (admin-new/ - lighter alternative)
- React 18 + TypeScript
- Vite (port 3001)
- Ant Design 5 + Lucide React icons

### Backend (backend/ - incomplete)
- Node.js + Express (intended)
- TypeScript/Jest configured
- MongoDB (per README, though DEPLOYMENT_GUIDE mentions MySQL)
- See jest.config.js for test setup

## Common Commands

### Mobile App (app/)
```bash
cd app
npm install
npm start          # Start Metro bundler
npm run android    # Run on Android
npm run ios        # Run on iOS
npm test           # Run Jest tests
npm run lint       # Run ESLint
```

### Admin (admin/)
```bash
cd admin
npm install
npm run dev        # Development server (port 3001)
npm run build      # Production build
npm run preview    # Preview production build
```

### Admin Alternative (admin-new/)
```bash
cd admin-new
npm install
npm run dev        # Development server (port 3001)
npm run build      # Production build
npm run preview    # Preview production build
```

### Backend Tests (backend/)
```bash
cd backend
# Note: No package.json exists yet - needs to be set up
# Configured for Jest with ts-jest preset
# Tests should be in src/tests/ directory
npm test           # Run tests (once package.json is added)
```

## Architecture Notes

### Mobile App Navigation Structure
- `AuthNavigator` - Login/Register screens
- `MainTabNavigator` - Main app with 4 tabs:
  - Home (首页) - Dashboard with stats and quick actions
  - Workout (训练) - Exercise library and workout tracking
  - Recipe (食谱) - Diet and meal planning
  - Profile (我的) - User profile and settings

Key screens:
- `HomeScreen.tsx` - Main dashboard
- `WorkoutScreen.tsx` - Training plans and exercise tracking
- `DietScreen.tsx` - Diet management and meal logging
- `RecipeScreen.tsx` - Recipe browsing
- `AIScreen.tsx` - AI assistant interface
- `ProfileScreen.tsx` - User profile and settings

### Admin Dashboard Structure (admin/)
Pages in `src/pages/`:
- `Dashboard.tsx` - Main statistics overview
- `Users.tsx` - User management
- `WorkoutPlans.tsx` - Training plan management
- `Exercises.tsx` - Exercise library
- `Recipes.tsx` - Recipe management
- `MealPlans.tsx` - Meal plan management
- `AIAnalysis.tsx` - AI-generated content review
- `BodyData.tsx` - User body data tracking
- `Settings.tsx` - System settings

### State Management
- Mobile app uses React Context for auth (`AuthContext`)
- Both mobile and admin use Zustand for global state
- AsyncStorage for local persistence in mobile app

### API Integration
- Base URL: `http://localhost:3000/api/v1`
- Admin Vite config proxies `/api` to backend
- Axios configured for API calls with token authentication

### Styling
- Mobile: React Native StyleSheet
- Admin: Ant Design components + custom CSS

## Environment Configuration

Backend environment variables (from `backend/.env.example`):
```
PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/ai-fitness-diet
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=7d
OPENAI_API_KEY=
CLAUDE_API_KEY=
DEEPSEEK_API_KEY=
MOONSHOT_API_KEY=
```

## Key Files

- `app/App.tsx` - Mobile app entry point
- `app/src/navigation/MainTabNavigator.tsx` - Tab navigation setup
- `admin/vite.config.ts` - Admin build configuration with path aliases
- `backend/jest.config.js` - Test configuration (expects src/tests/setup.ts)

## Development Notes

1. The backend is currently incomplete - it has node_modules and Jest config but no src/ directory or package.json at root
2. The project has multiple admin implementations; `admin/` is the primary one with full Ant Design Pro setup
3. Mobile app uses Chinese UI labels (首页, 训练, 食谱, 我的)
4. Path aliases in admin: `@/` maps to `src/`, plus `@components`, `@pages`, `@services`, `@utils`, `@hooks`, `@types`
5. The DEPLOYMENT_GUIDE.md describes a Docker-based deployment with MySQL, but README mentions MongoDB - database choice is inconsistent
