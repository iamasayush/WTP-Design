# WTP Design Calculator - React + Tailwind CSS

A comprehensive Water Treatment Plant (WTP) design calculator built with **React** and **Tailwind CSS**. This application provides real-time calculations for all components of a 13.60 MLD water treatment system in Khandwa.

## 📁 Project Structure

```
src/
├── components/
│   ├── Header/
│   │   ├── Header.jsx
│   │   └── index.js
│   ├── Sidebar/
│   │   ├── Sidebar.jsx
│   │   └── index.js
│   ├── ConstantsPanel/
│   │   ├── ConstantsPanel.jsx
│   │   └── index.js
│   ├── Shared/
│   │   ├── Table.jsx           # Table components (CalcTable, TableHead, etc.)
│   │   ├── Values.jsx          # Value display, badges, inputs
│   │   └── index.js
│   └── Sections/
│       ├── Section1/           # Design Discharge
│       ├── Section3/           # Aeration Fountain
│       ├── Section4/           # Collecting Launder
│       ├── Section5/           # Raw Water Channel
│       ├── Section6/           # Flash Mixer
│       ├── Section7/           # Clarifocculator (main)
│       │   ├── Section7.jsx
│       │   ├── Section71.jsx   # Inlet Pipe
│       │   ├── Section72.jsx   # Central Shaft
│       │   ├── Section74.jsx   # Flocculator
│       │   ├── Section75.jsx   # Clarifier
│       │   └── index.js
│       ├── Section8/           # Rapid Gravity Filters
│       │   ├── Section8.jsx
│       │   ├── Section85.jsx   # Air Scour
│       │   └── index.js
│       ├── Section9/           # Wash Water Tank
│       ├── Section10/          # Chemical House
│       ├── Section11/          # Chlorination
│       ├── Section12/          # Pure Water Sump
│       └── ... (and more)
├── hooks/
│   ├── useCalculations.js      # Main calculations hook
│   └── index.js
├── utils/
│   └── calculations.js         # All calculation logic
├── App.js                      # Main app component
├── App.css                     # Tailwind directives
└── index.js

public/
├── index.html
└── ...
```

## 🎯 Features

✅ **Live Calculations** - All values update instantly as you modify constants
✅ **Organized by Sections** - Each calculation section in its own component
✅ **Responsive Design** - Works on desktop, tablet, and mobile
✅ **Validation Checks** - Green/amber badges for design validation
✅ **Clean UI** - Dark theme with Tailwind CSS (slate/blue color scheme)
✅ **Smooth Navigation** - Sidebar with smooth scrolling to sections

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Ensure Tailwind CSS is set up** (should already be configured):
   - Tailwind is imported in `src/index.css`
   - `tailwind.config.js` is configured with content paths

3. **Start the development server**:
   ```bash
   npm start
   ```

4. **Open your browser**:
   - Navigate to `http://localhost:3000`

## 🔧 How It Works

### Constants Panel
Modify design parameters that automatically update all calculations:
- Design Discharge (MLD)
- Operating Hours
- Detention Periods
- Dimensions (diameters, depths, lengths)
- Dose rates (alum, lime, chlorine)
- Filter parameters
- And more...

### Calculations
All calculations are centralized in `src/utils/calculations.js`:
- `calculateAllValues(constants)` - Processes all inputs and returns computed values
- Used by the `useCalculations` hook for state management
- React's `useMemo` ensures calculations only run when constants change

### Component Architecture

**Header** → Displays project info and status
**Sidebar** → Navigation to all sections
**ConstantsPanel** → Input fields for design parameters
**Sections** → Individual calculation tables
  - Each section displays results in formatted tables
  - Uses shared components: `CalcTable`, `ValueDisplay`, `CheckBadge`

## 📊 Sections Included

| Section | Component | Purpose |
|---------|-----------|---------|
| Constants | ConstantsPanel | Design parameter inputs |
| 1 | Section1 | Design discharge calculations |
| 3 | Section3 | Aeration fountain design |
| 4 | Section4 | Collecting launder design |
| 5 | Section5 | Raw water channel with weir |
| 6 | Section6 | Flash mixer design |
| 7 | Section7 | Clarifocculator overview |
| 7.1 | Section71 | Inlet pipe sizing |
| 7.2 | Section72 | Central shaft velocity |
| 7.4 | Section74 | Flocculator sizing |
| 7.5 | Section75 | Clarifier sizing |
| 8 | Section8 | Rapid gravity filters |
| 8.5 | Section85 | Air scour system |
| 9 | Section9 | Wash water tank capacity |
| 10 | Section10 | Chemical house storage |
| 11 | Section11 | Chlorination system |
| 12 | Section12 | Pure water sump sizing |

## 🎨 Styling with Tailwind CSS

The project uses Tailwind CSS with a custom dark theme:
- **Colors**: Slate, Blue, Green (for status), Amber (for warnings)
- **Layout**: Flexbox for responsive design
- **Typography**: IBM Plex fonts (via Tailwind defaults + any custom fonts)

Key Tailwind classes used:
- `bg-slate-*` - Dark theme backgrounds
- `text-slate-*` - Text colors
- `border-slate-*` - Borders
- `gap-*` - Spacing
- `grid` - Responsive grid layouts
- `rounded-*` - Rounded corners

## 🔄 State Management

Uses **React Hooks**:
- `useState` - Manages constants in `useCalculations` hook
- `useMemo` - Memoizes calculations for performance
- `useRef` - Reference to main content area for scroll behavior

## 📝 Modifying Calculations

To modify calculation logic:

1. Edit `src/utils/calculations.js`
2. Update the `calculateAllValues()` function
3. Add new return values
4. Update `useCalculations.js` if needed
5. Update the section component to display new values

Example:
```javascript
// In calculations.js
const new_value = some_constant * another_constant;

// Return from calculateAllValues()
return {
  // ... other values
  new_value,
};

// In your section component
<ValueDisplay value={values.new_value} isComputed />
```

## 🛠️ Building for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

## 📱 Responsive Design

The app is fully responsive:
- **Desktop**: Full sidebar + multi-column constants panel
- **Tablet**: Sidebar collapses, constants in 2-3 columns
- **Mobile**: Sidebar as drawer/dropdown, single-column layout

Tailwind's responsive prefixes (`sm:`, `md:`, `lg:`, `xl:`) handle this automatically.

## 🐛 Troubleshooting

**Issue**: Calculations not updating
- Solution: Check that `constants` are changing, `useMemo` should recalculate

**Issue**: Styling looks broken
- Solution: Ensure Tailwind CSS is imported in `src/App.css` and `src/index.css`

**Issue**: Components not rendering
- Solution: Check console for import errors, verify file paths in import statements

## 📦 Dependencies

- **react**: UI framework
- **tailwindcss**: Utility-first CSS framework
- **postcss**: CSS transformation tool

## 📄 License

This project is for CMR Infrastructure - Khandwa WSS design calculations.

## 👤 Author

Created as a React conversion of the WTP design calculator.

---

**Happy Calculating! 🎯**
