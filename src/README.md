# PSHS Online Enrollment - Component Structure

This project has been refactored to use a modular component structure for better maintainability and organization.

## File Structure

```
src/
├── app/
│   ├── App.tsx                 # Main application component
│   └── components/
│       └── figma/
│           └── ImageWithFallback.tsx
├── components/
│   ├── index.ts               # Component exports
│   ├── Button.tsx             # Reusable button component
│   └── Input.tsx              # Reusable input component
├── pages/
│   ├── index.ts               # Page exports
│   ├── LoginPage.tsx          # Login page component
│   ├── Dashboard.tsx          # Dashboard page component
│   └── EnrollmentForm.tsx     # Multi-step enrollment form
├── types/
│   └── index.ts               # TypeScript type definitions
├── utils/
│   └── cn.ts                  # Tailwind class utility function
├── constants/
│   └── assets.ts              # Asset imports and exports
└── vite-env.d.ts              # Vite environment types
```

## Components

### Core Components
- **Button**: Reusable button with variants (primary, secondary, outline, ghost) and sizes (sm, md, lg)
- **Input**: Form input component with label and error handling
- **ImageWithFallback**: Image component with error fallback

### Pages
- **LoginPage**: User authentication interface
- **Dashboard**: Main dashboard with enrollment records table
- **EnrollmentForm**: Multi-step form for student enrollment (Personal Info → Parent/Guardian → Requirements)

### Types
- **Enrollee**: Interface for student enrollment data

### Utils
- **cn**: Utility function for merging Tailwind CSS classes

## Key Features

1. **Modular Architecture**: Each component is in its own file for easy maintenance
2. **Clean Imports**: Centralized exports through index files
3. **Type Safety**: TypeScript interfaces for all data structures
4. **Reusable Components**: Button and Input components used across pages
5. **Asset Management**: Centralized asset imports through constants

## Usage

Import components using the clean syntax:

```typescript
// Import multiple components
import { Button, Input, ImageWithFallback } from '../components';

// Import pages
import { LoginPage, Dashboard, EnrollmentForm } from '../pages';

// Import types
import { Enrollee } from '../types';
```

## Benefits

- **Easier Maintenance**: Changes to individual components don't affect others
- **Better Organization**: Related code is grouped together
- **Improved Reusability**: Components can be easily reused across pages
- **Type Safety**: Full TypeScript support with proper type definitions
- **Clean Imports**: No more long relative import paths