# Design Guidelines: Interactive Saudi Arabia Map Explorer

## Design Approach

**Selected Approach:** Design System + Reference-Based Hybrid
- Primary Reference: Google Maps, Mapbox interface patterns
- Secondary Reference: Apple Maps for clean aesthetics
- Principle: Map-first interface with minimal chrome, maximum clarity

**Key Design Principles:**
1. Map as Canvas: The map occupies the primary visual space
2. Unobtrusive Controls: UI elements enhance without blocking map content
3. Cultural Sensitivity: Arabic-first text hierarchy with English support
4. Progressive Disclosure: Information revealed through interaction, not upfront

---

## Core Design Elements

### A. Typography

**Primary Font Stack:** 'Cairo' (Google Fonts) - excellent Arabic readability
- Headline/Large Text: 700 weight, 24-32px
- Body/Popup Text: 400 weight, 16-18px
- UI Controls/Labels: 600 weight, 14-16px
- Small Text/Metadata: 400 weight, 12-14px

**Text Direction:**
- All popups and labels: RTL for Arabic with LTR fallback
- Mixed content: Arabic text right-aligned, English left-aligned in same popup
- Button labels: Center-aligned

### B. Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 8, 12, 16
- Map padding from edges: p-4
- Control panels internal spacing: p-4 with gap-4 between elements
- Popup padding: p-8
- Button spacing: px-8 py-4
- Icon-to-text spacing: gap-2

**Layout Structure:**
- Full viewport map container (w-screen h-screen)
- Floating control panels positioned absolutely
- Top-right: Navigation controls cluster (gap-4 between buttons)
- Bottom-left: Attribution and zoom controls
- Top-left: Reset button
- Popups: Center-anchored to markers, max-width of 320px

### C. Component Library

**Map Container:**
- Full screen with no borders
- Clean edges, no rounded corners
- Allows map controls to extend to viewport edges

**Navigation Control Panel (Top-Right):**
- Vertical stack of quick-jump buttons
- Semi-transparent backdrop (backdrop-blur)
- Rounded-2xl container
- Internal structure: p-4, gap-3 between buttons
- Each button: Full width within panel, text-right for Arabic

**Reset Button (Top-Left):**
- Single prominent button
- Rounded-xl
- Icon (circular arrow) + "عرض العالم" text
- px-6 py-3

**Map Markers:**
- Three distinct marker styles with clear visual hierarchy:
  1. **Country Level (Saudi Arabia):** Flag icon or national emblem, scale: 1.5x
  2. **City Level (Al Jubail):** Building/skyline icon, scale: 1.2x
  3. **Landmark Level (Al-Tawiya Tower):** Tower icon, scale: 1.0x
- Marker drop shadow for depth
- Pulse animation on initial load (subtle, 2 iterations)
- Scale transformation on hover: scale(1.1)

**Popup Windows:**
- Rounded-2xl container
- Generous padding: p-8
- Two-line structure: 
  - Title: Large, bold, Arabic first
  - Subtitle/Description: Medium weight, supporting text
- Close button (×): Absolute positioned top-left, p-2
- Drop shadow for elevation
- Fade-in animation (200ms) on appear
- Arrow pointer centered on marker

**Button Styles:**
- Consistent height: h-12
- Rounded-xl
- Backdrop blur applied
- Text weight: 600
- Icon + text layouts: gap-2, items-center
- Full touch target size for mobile (min 44px height)

**Control Cluster Patterns:**
- Group related controls with shared backdrop
- Internal dividers: border-t with spacing of my-4
- Consistent border-radius across all panels: rounded-2xl

### D. Animations & Transitions

**Map Zoom Animations:**
- Duration: 1.5s for country level, 1.2s for city, 1s for landmark
- Easing: ease-in-out curve
- Fly animation (not instant jump)

**Marker Animations:**
- Initial appear: Drop animation from above (300ms, ease-out)
- Hover state: Scale up to 1.1 (150ms, ease-in-out)
- Click feedback: Brief scale down to 0.95 then return (100ms)

**Popup Animations:**
- Entry: Fade + scale from 0.9 to 1.0 (200ms)
- Exit: Fade + scale to 0.95 (150ms)

**Button Interactions:**
- Hover: Scale(1.05) + increased backdrop blur (150ms)
- Active/Click: Scale(0.98) (100ms)

**Hover Effects:**
- Saudi Arabia region: Subtle border highlight with 2px stroke when polygon hovered
- Glow effect on hover (outer shadow, subtle)

---

## Responsive Behavior

**Desktop (lg and above):**
- Control panel: Right-aligned, width of 240px
- All controls visible simultaneously
- Popup max-width: 320px

**Tablet (md):**
- Control panel: Compact mode, width of 180px
- Smaller text (14px base)
- Popup max-width: 280px

**Mobile (base):**
- Control panel: Bottom sheet style, full width
- Horizontal scroll for quick-jump buttons if needed
- Larger touch targets (min h-12)
- Popup: 90% viewport width, max 300px
- Simplified marker icons (smaller scale)

---

## Interactive States

**Map Interaction:**
- Default: Draggable, zoomable with scroll
- During animation: Interaction disabled, cursor indicates loading
- Marker hover: Cursor changes to pointer

**Country Border Highlight (Saudi Arabia):**
- Default: Subtle border
- Hover: Thicker border (2px → 4px), enhanced opacity
- Active/Selected: Filled overlay with reduced opacity

**Buttons:**
- Default: Semi-transparent backdrop
- Hover: Increased blur, slight elevation
- Active: Pressed state with reduced scale
- Disabled (during animation): Reduced opacity 50%, no hover effects

---

## Spatial Hierarchy

**Z-Index Layering:**
1. Base Map: z-0
2. GeoJSON Country Borders: z-10
3. Markers: z-20
4. Popups: z-30
5. Control Panels: z-40
6. Reset Button: z-40

**Visual Weight Distribution:**
- Primary focus: Map canvas (100% attention weight)
- Secondary: Active popup when open (30% attention)
- Tertiary: Control panels (10% attention, recede into background)

---

## Arabic Language Integration

**Bidirectional Support:**
- All text containers support dir="rtl" and dir="ltr"
- Icon placement: Icons on left for RTL text
- Alignment: Right-aligned for Arabic primary, left-aligned for English secondary

**Font Loading:**
- Preload Cairo font weights: 400, 600, 700
- Fallback stack: Cairo, 'Traditional Arabic', Arial, sans-serif

---

## Accessibility Considerations

- All interactive elements keyboard navigable
- Focus states: 2px ring on all controls
- ARIA labels for icon-only buttons
- Popup close button: Large touch target (44×44px minimum)
- Sufficient contrast on semi-transparent controls
- Screen reader announcements for zoom level changes

---

## No Images Required

This application does not use hero images or decorative imagery. The map itself serves as the primary visual content, with custom marker icons being the only graphical elements beyond the map tiles.