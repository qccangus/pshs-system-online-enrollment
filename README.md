# PSHS Online Enrollment System

A modern, responsive web application for the Philippine Science High School (PSHS) online enrollment process. Built with React, TypeScript, and Tailwind CSS.

## 🚀 Features

### 🔐 Authentication System
- Secure login interface
- Session management
- User profile management

### 📊 Dashboard
- Clean, professional interface
- Enrollment records table
- Real-time status updates
- Account settings modal

### 📝 Multi-Step Enrollment Form
- **Step 1**: Personal Information (Learner details, address, contact)
- **Step 2**: Parent & Guardian Information (Father, Mother, Guardian details)
- **Step 3**: Document Requirements (Photo upload, PSA certificate)

### 👤 Profile Management
- Update personal information
- Change password with validation
- Email address management
- Secure password visibility toggles

### 🎨 Design System
- Consistent PSHS branding
- Responsive design for all devices
- Smooth animations and transitions
- Professional color scheme (#1a4b8c primary)

## 🛠️ Tech Stack

- **Frontend**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Notifications**: Sonner
- **Image Handling**: Custom ImageWithFallback component

## 📁 Project Structure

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

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/pshs-online-enrollment.git
cd pshs-online-enrollment
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## 🎯 Usage

### Login
- Use any email and password to access the system
- The system will display a success message upon login

### Dashboard
- View enrollment records in a clean table format
- Access account settings via the sidebar
- Navigate to enrollment form for eligible applicants

### Enrollment Process
1. **Personal Information**: Fill in learner details, address, and contact information
2. **Parent/Guardian**: Provide father, mother, and guardian information
3. **Requirements**: Upload required documents (ID photo, PSA certificate)

### Profile Management
- Click "Account Settings" in the sidebar
- Update name and email address
- Change password with current password verification
- All changes are validated and confirmed with notifications

## 🔧 Development

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Key Components

#### Button Component
```typescript
<Button variant="primary" size="md" onClick={handleClick}>
  Click Me
</Button>
```

#### Input Component
```typescript
<Input 
  label="Email Address"
  type="email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  error={errors.email}
/>
```

## 🎨 Design Guidelines

### Colors
- Primary: `#1a4b8c` (PSHS Blue)
- Secondary: `#f8f9fa` (Light Gray)
- Success: `#22c55e` (Green)
- Error: `#ef4444` (Red)

### Typography
- Font Family: System fonts (font-sans)
- Headings: font-black, uppercase, tracking-tight
- Body: font-medium to font-bold
- Labels: font-semibold, uppercase, tracking-tight

### Spacing
- Consistent use of Tailwind spacing scale
- Generous padding and margins for readability
- Responsive spacing adjustments

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🏫 About PSHS

The Philippine Science High School System is a specialized public high school system in the Philippines that offers a science-oriented curriculum for gifted students. This enrollment system streamlines the application process for prospective students and their families.

## 📞 Support

For support and questions, please contact the PSHS IT Department or create an issue in this repository.

---

**Built with ❤️ for PSHS students and families**