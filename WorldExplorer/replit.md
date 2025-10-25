# Saudi Arabia Map Explorer

## Overview
An interactive world map application showcasing Saudi Arabia, Al Jubail, and the historic Al-Tawiya Tower. Built with React, Leaflet.js, and featuring beautiful Arabic typography and smooth animations.

## Features
- **Interactive World Map**: Initial world view with OpenStreetMap tiles
- **Smooth Zoom Navigation**: Fly-to animations between locations (1.5s duration)
- **Three Levels of Detail**:
  1. Saudi Arabia (Country) - Zoom level 6
  2. Al Jubail (City) - Zoom level 12
  3. Al-Tawiya Tower (Landmark) - Zoom level 16
- **GeoJSON Integration**: Saudi Arabia border highlighting with hover effects
- **Custom Markers**: Distinct icons for country, city, and landmark levels
- **Bilingual Support**: Arabic (primary) and English text throughout
- **Quick Navigation**: Control panel with jump-to buttons for each location
- **Reset Functionality**: Return to world view with single click
- **Responsive Design**: Mobile-friendly with adapted controls
- **Smooth Animations**: Marker drop animations, popup fades, hover effects

## Recent Changes
- **2025-10-25**: Initial implementation
  - Installed Leaflet and React-Leaflet packages
  - Created MapExplorer component with full interactivity
  - Added Cairo font for Arabic text support
  - Implemented GeoJSON border highlighting
  - Built custom popup styling with RTL support
  - Added quick navigation controls
  - Implemented mobile-responsive design

## Project Architecture
- **Frontend**: React with TypeScript
- **Mapping Library**: Leaflet.js with React-Leaflet
- **Styling**: Tailwind CSS with shadcn/ui components
- **Typography**: Cairo font for Arabic text
- **Data**: Static GeoJSON for Saudi Arabia borders
- **State Management**: React hooks (useState, useRef)

## Location Data
```typescript
{
  'saudi-arabia': {
    coordinates: [24.7136, 46.6753],
    zoom: 6,
    type: 'country'
  },
  'al-jubail': {
    coordinates: [27.0173, 49.6570],
    zoom: 12,
    type: 'city'
  },
  'al-tawiya-tower': {
    coordinates: [27.0093, 49.6520],
    zoom: 16,
    type: 'landmark'
  }
}
```

## Design System
- **Primary Colors**: Green tones (--primary: 150 60% 35%)
- **Typography**: Cairo font family with weights 400, 600, 700
- **Spacing**: Consistent 4-unit spacing system
- **Borders**: Rounded corners with 1rem radius for cards
- **Shadows**: Multi-level shadow system for depth
- **Animations**: 
  - Map zoom: 1.5s fly-to with easeLinearity 0.25
  - Marker drop: 0.6s cubic-bezier bounce
  - Popup fade: 0.3s ease-out
  - Hover transitions: 0.15s ease-in-out

## User Experience
- **Initial State**: World view showing all continents
- **Interaction Flow**: 
  1. User clicks Saudi Arabia (or quick nav button) → Zooms to country level
  2. User clicks Al Jubail button → Zooms to city level
  3. User clicks Al-Tawiya Tower button → Zooms to landmark level
  4. User clicks Reset → Returns to world view
- **Hover Effects**: Saudi Arabia border highlights on hover with increased opacity
- **Markers**: Drop animation on load, scale on hover, clickable for popups
- **Popups**: Bilingual content with Arabic primary, English secondary

## Mobile Responsiveness
- Quick navigation controls move to bottom on mobile
- Icon-only buttons on small screens
- Popup max-width adjusts for viewport
- Touch-friendly button sizes (min 44px)
- Zoom controls positioned above bottom navigation

## File Structure
```
client/src/
  ├── pages/
  │   └── MapExplorer.tsx (Main map component)
  ├── data/
  │   └── saudi-arabia.json (GeoJSON border data)
  └── App.tsx (Router configuration)
shared/
  └── schema.ts (Location data and types)
```

## Dependencies
- leaflet: ^1.9.4
- react-leaflet: ^4.x
- lucide-react: Icons
- @radix-ui: UI primitives
- tailwindcss: Styling

## Future Enhancements
- Add more Saudi Arabian cities and landmarks
- Implement search functionality
- Add photo galleries in popups
- Create detailed information panel
- URL parameter support for sharing locations
- Dark mode optimization
- Offline map tiles support
