# 10 Contos 🏷️

A modern, mobile-optimized React web application for browsing discount deals with dark/light mode support. Built with React, TypeScript, and Tailwind CSS.

![App Preview](https://via.placeholder.com/800x400/4c41e0/ffffff?text=10+Contos)

## ✨ Features

- 📱 **Mobile-First Design** - Optimized for mobile devices (375px - 428px)
- 🌓 **Dark/Light Mode** - Automatic system preference detection with manual toggle
- 🎨 **Modern UI** - Clean interface with smooth animations and transitions
- 🏷️ **Category Filtering** - Filter deals by Discount, Intro, or Free
- 🔍 **Search Functionality** - Find deals quickly
- 👤 **Profile Management** - Bookmarks, history, and settings
- ⚡ **Fast Performance** - Built with Vite for lightning-fast development
- 🎯 **Type-Safe** - Full TypeScript coverage
- 🎨 **Tailwind CSS** - Utility-first styling with custom theme

## 🎨 Design Specifications

- **Primary Color**: #4c41e0 (Dark Blue/Purple)
- **Dark Mode**: Black background with dark gray cards
- **Light Mode**: White background with light gray cards
- **Mobile Optimized**: 375px - 428px viewport
- **Framework**: Tailwind CSS

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm/yarn
- Modern web browser

### Installation

1. **Clone the repository**
```bash
git clone git@github.com:ritabelo/10contos.git
cd 10contos
```

Or create from scratch:
```bash
npm create vite@latest 10contos -- --template react-ts
cd 10contos
```

2. **Install dependencies**
```bash
npm install
npm install react-router-dom lucide-react
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

3. **Follow the implementation guide**
   - See [`IMPLEMENTATION_GUIDE.md`](./IMPLEMENTATION_GUIDE.md) for detailed setup instructions
   - Copy all code examples from the guide
   - Configure Tailwind CSS as specified

4. **Start development server**
```bash
npm run dev
```

5. **Open in browser**
```
http://localhost:5173
```

## 📁 Project Structure

```
10contos/
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── ui/              # Reusable UI components
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   └── Badge.tsx
│   │   ├── layout/          # Layout components
│   │   │   ├── Header.tsx
│   │   │   └── BottomNavigation.tsx
│   │   └── deals/           # Deal-specific components
│   │       ├── DealCard.tsx
│   │       ├── DealList.tsx
│   │       └── CategoryFilter.tsx
│   ├── pages/               # Page components
│   │   ├── Deals.tsx
│   │   ├── Profile.tsx
│   │   └── Search.tsx
│   ├── context/             # React Context
│   │   └── ThemeContext.tsx
│   ├── types/               # TypeScript types
│   │   └── index.ts
│   ├── data/                # Mock data
│   │   └── mockDeals.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── ARCHITECTURE.md          # Architecture documentation
├── COMPONENT_DIAGRAM.md     # Component structure
├── IMPLEMENTATION_GUIDE.md  # Step-by-step guide
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── vite.config.ts
```

## 📖 Documentation

- **[ARCHITECTURE.md](./ARCHITECTURE.md)** - Complete architecture overview, design specs, and technical decisions
- **[COMPONENT_DIAGRAM.md](./COMPONENT_DIAGRAM.md)** - Component hierarchy, data flow, and visual diagrams
- **[IMPLEMENTATION_GUIDE.md](./IMPLEMENTATION_GUIDE.md)** - Step-by-step implementation with code examples

## 🎯 Key Components

### Pages
- **Deals/Home** - Main page with deal listings and category filters
- **Profile** - User profile with bookmarks, history, and settings
- **Search** - Search functionality for finding deals

### Core Components
- **DealCard** - Individual deal display with vendor, title, discount, and image
- **CategoryFilter** - Tab navigation for filtering deals
- **BottomNavigation** - Fixed bottom navigation bar
- **Header** - Top bar with title and theme toggle

### UI Components
- **Button** - Reusable button with variants
- **Card** - Container with dark/light mode support
- **Badge** - Display discount percentages

## 🎨 Theme System

The app supports both dark and light modes:

- **Automatic Detection** - Detects system preference on first load
- **Manual Toggle** - Sun/Moon icon in header to switch themes
- **Persistent** - Saves preference to localStorage
- **Smooth Transitions** - 300ms color transitions

### Color Palette

**Light Mode:**
- Background: White (#ffffff)
- Cards: Light gray (#f5f5f5)
- Text: Black (#000000)
- Secondary Text: Gray (#666666)

**Dark Mode:**
- Background: Black (#000000)
- Cards: Dark gray (#1a1a1a)
- Text: White (#ffffff)
- Secondary Text: Gray (#a0a0a0)

**Accent:**
- Primary: #4c41e0
- Primary Dark: #3d34b8
- Primary Light: #6b5ff5

## 🔧 Configuration

### Tailwind Config
```javascript
theme: {
  extend: {
    colors: {
      primary: {
        DEFAULT: '#4c41e0',
        dark: '#3d34b8',
        light: '#6b5ff5',
      },
    },
  },
}
```

### TypeScript Config
- Strict mode enabled
- Path aliases configured
- React JSX support

## 📱 Responsive Design

- **Mobile**: 375px - 428px (primary target)
- **Tablet**: 768px - 1024px (supported)
- **Desktop**: 1024px+ (supported)

All components are built mobile-first with responsive breakpoints.

## 🚀 Build & Deploy

### Development
```bash
npm run dev
```

### Production Build
```bash
npm run build
```

### Preview Production
```bash
npm run preview
```

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm run build
# Drag and drop 'dist' folder to Netlify
```

## 🔮 Future Enhancements

- [ ] Backend API integration
- [ ] User authentication
- [ ] Real bookmarks and history
- [ ] Push notifications
- [ ] Deal expiration tracking
- [ ] Share functionality
- [ ] Filter by price range
- [ ] Sort options (date, discount, popularity)
- [ ] Infinite scroll
- [ ] Pull-to-refresh
- [ ] Offline support with PWA

## 🛠️ Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **React Router** - Navigation
- **Lucide React** - Icons
- **Context API** - State management

## 📝 Development Guidelines

### Code Style
- Use functional components with hooks
- TypeScript strict mode
- Meaningful variable names
- Component composition over inheritance

### File Naming
- Components: PascalCase (e.g., `DealCard.tsx`)
- Utilities: camelCase (e.g., `helpers.ts`)
- Types: PascalCase (e.g., `Deal`, `Category`)

### Component Structure
```typescript
// 1. Imports
import React from 'react';

// 2. Types/Interfaces
interface Props {
  // ...
}

// 3. Component
export const Component: React.FC<Props> = ({ prop }) => {
  // 4. Hooks
  const [state, setState] = useState();
  
  // 5. Handlers
  const handleClick = () => {};
  
  // 6. Render
  return <div>...</div>;
};
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

MIT License - feel free to use this project for learning or commercial purposes.

## 👨‍💻 Author

Built with ❤️ using React, TypeScript, and Tailwind CSS

## 🙏 Acknowledgments

- Design inspiration from modern mobile apps
- Icons from Lucide React
- Built with Vite and React

---

**Ready to implement?** Follow the [`IMPLEMENTATION_GUIDE.md`](./IMPLEMENTATION_GUIDE.md) for step-by-step instructions with complete code examples.