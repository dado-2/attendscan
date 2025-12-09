# AI Coding Agent Instructions for SAMS Smart Attendance

## Project Overview

**SAMS** (Smart Attendance Management System) is a React-based QR code attendance tracking application with teacher and student roles. Teachers generate attendance QR codes for subjects, students scan them to log attendance, and both roles can view logs.

**Tech Stack:**
- React 18.2 (ES modules)
- Vite 5 (dev server & build)
- Tailwind CSS 3 + PostCSS
- QR libraries: `qrcode.react` (generation), `qr-scanner` (decoding)

## Architecture & Data Flow

### Component Hierarchy
```
App (auth state: user/null)
├── AuthCard (login form)
└── Dashboard (main UI)
    ├── QRMaker (teachers only)
    ├── QRScanner (all users)
    └── AccountLogs (placeholder)
```

### Role-Based Access Pattern
- **Teacher**: `user.year === 'Teacher'` → Access to QRMaker & all features
- **Student**: Any other year (First/Second/Third/Fourth) → Limited to QRScanner & Logs
- Auth is client-side only via `AuthCard` which creates mock user objects: `{name, year, group}`

### QR Code Data Format
QRMaker encodes JSON into QR codes:
```javascript
JSON.stringify({ user: {name, year, group}, subject })
```
QRScanner captures raw data string; integration with backend is not yet implemented.

## Developer Workflows

### Setup & Running
```powershell
npm install                # Install dependencies
npm run dev               # Start Vite dev server (localhost:5173)
npm run build             # Production build
npm run preview           # Preview built output locally
```

### Key Build Configuration
- **Vite**: Minimal config in `vite.config.js` with React plugin only
- **Styling**: Tailwind compiled via `index.css` (@tailwind directives)
- **CSS Architecture**: All Tailwind layers in `src/index.css` (base, components, utilities)

### Tailwind Custom Layer Components
Located in `src/index.css` @layer components:
- `.container-app` – max-width wrapper with responsive padding
- `.card` – white rounded container with shadow/blur
- `.btn`, `.btn-primary`, `.btn-ghost` – button styles
- `.input`, `.select`, `.label` – form controls
- `.tabs`, `.tab`, `.tab-active` – tab navigation

## Code Patterns & Conventions

### Component Structure
- **Functional components only**, destructure props inline: `export default function ComponentName({prop})`
- **Minimal state**: Only UI state (page selection, input values) lives in components
- **Inline event handlers**: Arrow functions preferred (see `Dashboard.jsx` tab switching)
- **Ternary rendering**: Conditional UI via inline ternary operators, not separate render methods

### Styling Approach
- **Utility-first Tailwind**: All styling via classes; no separate CSS files per component
- **Responsive design**: Use Tailwind breakpoints (`sm:`, `lg:`) in component JSX
- **Color scheme**: Purple/indigo gradient background, primary color (CSS variable referenced as `primary`/`primaryDark`)
- **Example**: See `Dashboard.jsx` header layout: `<header className="flex items-center justify-between">`

### State Management Pattern
- **useState only**: No Context API or Redux
- **Props drilling**: User data passed down from App → Dashboard → children
- **Event callbacks**: Parent functions passed as `onXxx` props (e.g., `onLogin` in AuthCard)

### User Object Structure
```javascript
{
  name: string,      // User's full name
  year: string,      // 'First'|'Second'|'Third'|'Fourth'|'Teacher'
  group: string,     // Section identifier (e.g., 'A', 'B')
  isTeacher: boolean // Derived from year==='Teacher'
}
```
Note: `isTeacher` is computed in Dashboard but NOT stored in user object; recalculate when needed.

## Integration Points & Known Gaps

### QR Code Workflow (Incomplete)
1. **QRMaker**: Generates QR with `{user, subject}` but "Save/Share" button is non-functional
2. **QRScanner**: Successfully decodes QR data and displays as string, but no parsing/validation
3. **Missing Backend**: No HTTP calls to persist attendance logs; AccountLogs is a placeholder

### Refs & Direct DOM Access
- **QRScanner**: Uses `useRef` for video element and QrScanner instance (necessary for camera integration)
- Pattern: Refs for uncontrolled side effects (device camera, third-party libraries)

### Third-Party Library Integration
- **qrcode.react**: Render directly as JSX component
- **qr-scanner**: Manual lifecycle management in useEffect (start on mount, stop on unmount, handle async errors)

## Editing & Adding Features

### Adding a New Component
1. Create `.jsx` file in `src/components/`
2. Use functional component + destructured props
3. Import and wire into Dashboard tab logic
4. Add Tailwind classes for styling (no new CSS files)
5. Pass user data as prop if role-checking needed

### Modifying Styles
- Edit `src/index.css` only; DO NOT create component-specific CSS files
- Use Tailwind @layer directives to keep organization clean
- Add new utility classes in the @layer components block

### Backend Integration (When Ready)
- Add HTTP client (fetch or axios) for attendance log submission
- POST from QRScanner after successful scan: `{scannedData, timestamp, userId}`
- GET logs in AccountLogs component via useEffect + state

## Common Pitfalls & Notes

1. **AuthCard** has copy-paste remnants ("y tea", "ch", "h" characters) in JSX—clean up on refactor
2. **isTeacher flag**: Always derive from `user.year === 'Teacher'`, not stored in user object
3. **Tailwind colors**: Reference CSS variables `primary`/`primaryDark` in config (defined in `tailwind.config.cjs`)
4. **Camera permissions**: QRScanner requires HTTPS in production; test locally with `npm run dev`
5. **No persisted state**: Reload page clears login and all data; consider localStorage for user session if needed
