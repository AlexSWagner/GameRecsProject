# 🎮 GameRecs - Dual-Framework Game Discovery Platform

A sophisticated, dual-framework web application showcasing modern development practices across React and Angular ecosystems. GameRecs combines personalized game recommendations with powerful discovery tools, all powered by real data from the RAWG Video Games Database.

## 📋 Project Overview

GameRecs demonstrates advanced web development skills through two interconnected applications:

- **🎯 React Frontend (gamerecs-ui)**: Sleek user dashboard for personalized game recommendations
- **🔍 Angular Discovery Engine (gamerecs-discovery)**: Advanced data exploration and collection management

### 🌟 Key Features

#### React Application (gamerecs-ui)
- **User Authentication**: Sign-up/sign-in with localStorage persistence
- **Personalized Dashboard**: Genre-based game filtering and recommendations
- **Game Collections**: Favorites system with localStorage integration
- **Responsive Design**: Mobile-first approach with dark gaming theme
- **Real-time Filtering**: Dynamic genre selection with instant results

#### Angular Application (gamerecs-discovery)
- **Advanced Search Engine**: Multi-parameter filtering (search, genres, platforms, year ranges)
- **Reactive Forms**: Real-time filtering using RxJS and combineLatest
- **Collection Management**: Create, rename, delete custom game collections
- **Material Design**: Themed Angular Material components
- **TypeScript Architecture**: Full type safety with interfaces and services

### 🎨 Design System

Both applications share a consistent dark gaming theme:
- **Colors**: `#121212` (primary), `#1E1E1E` (secondary), `#00FF85` (green accent), `#7B61FF` (purple accent)
- **Typography**: Inter (body text), Poppins (headings)
- **Responsive**: Mobile-first design with 768px breakpoints
- **Animations**: Smooth CSS transitions and hover effects

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- RAWG API Key (free at [rawg.io/apidocs](https://rawg.io/apidocs))

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/AlexSWagner/GameRecsProject.git
   cd GameRecsProject
   ```

2. **Set up your RAWG API key**
   
   Create a `.env` file in the project root:
   ```env
   RAWG_API_KEY=your_rawg_api_key_here
   ```

3. **Fetch real game data**
   ```bash
   npm install
   node fetch_data.js
   ```
   
   This downloads 200+ games with metadata and images from RAWG API to both applications.

4. **Install dependencies for both apps**
   ```bash
   # React app
   cd gamerecs-ui
   npm install
   
   # Angular app  
   cd ../gamerecs-discovery
   npm install
   ```

### Running the Applications

#### React App (Port 3000)
```bash
cd gamerecs-ui
npm start
```

#### Angular App (Port 4200)
```bash
cd gamerecs-discovery
ng serve
```

Both apps will be available at:
- React: http://localhost:3000
- Angular: http://localhost:4200

## 🏗️ Architecture & Technical Highlights

### React Architecture
- **Context API**: Professional authentication state management
- **Custom Hooks**: Reusable logic for data fetching and localStorage
- **Component Composition**: Modular, reusable UI components
- **Performance**: Lazy loading, memoization, and optimized renders

### Angular Architecture
- **Standalone Components**: Modern Angular 20 architecture
- **Reactive Programming**: RxJS streams for real-time data flow
- **Service-Driven**: Clean separation of concerns with injectable services
- **Type Safety**: Full TypeScript interfaces and strict typing

### Shared Data Layer
- **localStorage Integration**: Cross-application data synchronization
- **Consistent Schema**: Shared data structures between frameworks
- **Real Game Data**: 200+ games from RAWG API with rich metadata
- **Image Assets**: Locally stored game cover art for offline access

## 🎯 Portfolio Highlights

This project demonstrates:

### Modern React Development
- ✅ **React 19** with latest features and hooks
- ✅ **Context API** for state management
- ✅ **Custom Hooks** for reusable logic
- ✅ **Responsive Design** with CSS Grid/Flexbox
- ✅ **Performance Optimization** techniques

### Advanced Angular Development  
- ✅ **Angular 20** with standalone components
- ✅ **Reactive Forms** with validation
- ✅ **RxJS** for reactive programming
- ✅ **Angular Material** with custom theming
- ✅ **TypeScript** best practices

### Full-Stack Capabilities
- ✅ **API Integration** with RAWG Video Games Database
- ✅ **Data Management** across multiple applications
- ✅ **Authentication Systems** with localStorage
- ✅ **Cross-Framework** data synchronization
- ✅ **Responsive Design** principles

### Professional Development Practices
- ✅ **Clean Code** architecture and patterns
- ✅ **Accessibility** (ARIA labels, keyboard navigation)
- ✅ **Error Handling** and loading states
- ✅ **Version Control** with meaningful commits
- ✅ **Documentation** and README best practices

## 📊 Data Attribution

**Game data and images provided by [RAWG Video Games Database API](https://rawg.io/apidocs)**

RAWG is the largest video game database and game discovery service. All game information, ratings, release dates, platforms, genres, and cover images are sourced from their comprehensive database.

## 🌐 Deployment

### GitHub Pages Preparation

1. **Build both applications**
   ```bash
   # React build
   cd gamerecs-ui
   npm run build
   
   # Angular build
   cd ../gamerecs-discovery  
   ng build
   ```

2. **Configure for deployment**
   - React build outputs to `build/`
   - Angular build outputs to `dist/`
   - Both configured for relative asset paths

### Environment Setup

- All data is self-contained (no runtime API calls)
- localStorage handles all user data
- Static assets served from public directories

## 🔧 Development Notes

### Performance Optimizations
- **Lazy Loading**: Route-based code splitting
- **Image Optimization**: Compressed game cover art  
- **Caching**: localStorage for persistent data
- **Bundle Optimization**: Tree-shaking and minification

### Accessibility Features
- **ARIA Labels**: Screen reader support throughout
- **Keyboard Navigation**: Full keyboard accessibility
- **Focus Management**: Proper focus trapping in modals
- **Color Contrast**: WCAG compliant color schemes

### Cross-Browser Compatibility
- Modern browser support (Chrome, Firefox, Safari, Edge)
- Progressive enhancement for older browsers
- CSS Grid/Flexbox fallbacks

## 📁 Project Structure

```
GameRecsProject/
├── README.md                     # This file
├── fetch_data.js                 # RAWG API data fetcher
├── .env                         # API keys (not in repo)
├── package.json                 # Root dependencies
│
├── gamerecs-ui/                 # React Application
│   ├── src/
│   │   ├── components/          # Reusable UI components
│   │   ├── contexts/           # React Context providers
│   │   ├── utils/              # Utility functions
│   │   └── App.js              # Main application
│   ├── public/
│   │   ├── games.json          # Game data
│   │   └── assets/images/      # Game cover art
│   └── package.json
│
└── gamerecs-discovery/          # Angular Application
    ├── src/
    │   └── app/
    │       ├── pages/          # Route components
    │       ├── shared/         # Shared components
    │       ├── services/       # Angular services
    │       └── utils/          # Utility services
    ├── public/
    │   ├── games.json          # Game data (copy)
    │   └── assets/images/      # Game images (copy)
    └── package.json
```

## 🤝 Contributing

This project is designed as a portfolio piece demonstrating modern web development practices across React and Angular ecosystems.

## 📄 License

This project is created for educational and portfolio purposes. Game data provided by RAWG Video Games Database API.

---

**Built with ❤️ to showcase modern web development skills**

*This project demonstrates expertise in React, Angular, TypeScript, responsive design, API integration, and professional development practices.*
