# Property Tracker - React Frontend

A modern React application built with Vite, React, and Tailwind CSS v4 for managing property records on Hyperledger Fabric blockchain.

## Features

- 🏠 **Property Management**: Add, view, edit, and search properties
- 🔍 **Advanced Search**: Search by Property ID or City name
- 📱 **Responsive Design**: Works on desktop, tablet, and mobile
- ⚡ **Fast Development**: Powered by Vite for lightning-fast builds
- 🎨 **Modern UI**: Beautiful interface with Tailwind CSS v3
- 🔄 **Real-time Updates**: Instant feedback and loading states

## Tech Stack

- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **Tailwind CSS v3** - Utility-first CSS framework
- **Lucide React** - Beautiful icons
- **ESLint** - Code linting and formatting

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- The Hyperledger Fabric API server running on port 3000

### Installation

1. **Install dependencies**:
   ```bash
   cd fabcar/fabcar-client-react
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser**:
   Navigate to `http://localhost:3001`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
src/
├── components/
│   ├── PropertyList.jsx      # Property listing and cards
│   ├── PropertyForm.jsx      # Add/Edit property form
│   └── SearchBar.jsx         # Search functionality
├── App.jsx                   # Main application component
├── main.jsx                  # React entry point
└── index.css                 # Global styles with Tailwind
```

## API Integration

The React app communicates with the Hyperledger Fabric API server through these endpoints:

- `GET /api/get-property` - Fetch all properties or search by ID
- `POST /api/create` - Create a new property
- `POST /api/update` - Update an existing property
- `GET /api/search-city` - Search properties by city

## Components

### PropertyList
Displays properties in a responsive grid layout with:
- Property cards showing all details
- Edit buttons for each property
- Loading states and empty states
- Search result indicators

### PropertyForm
Modal form for creating and editing properties with:
- Form validation
- Property type dropdown
- Responsive layout
- Loading states

### SearchBar
Dual search functionality:
- Search by Property ID
- Search by City name
- Clear search options
- Loading indicators

## Styling

The application uses Tailwind CSS v3 with PostCSS for:
- Custom color palette (primary blue theme)
- Responsive design patterns
- Modern component styling
- Hover and focus states
- Loading animations

### Tailwind CSS v3 Setup

This project uses the traditional Tailwind CSS v3 approach:
- PostCSS configuration in `postcss.config.js`
- `@tailwind` directives in `src/index.css`
- Compatible with Vite 4

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Code Style

The project uses ESLint with React-specific rules. Key configurations:
- React hooks rules enabled
- React refresh plugin for hot reloading
- Prop-types disabled (using modern React patterns)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Follow the existing code style
2. Use meaningful component and variable names
3. Add proper error handling
4. Test on multiple screen sizes
5. Ensure accessibility standards
