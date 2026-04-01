# Quick Start Guide

## 🎯 What's Been Done

Your WTP Design Calculator has been converted to **React** with **Tailwind CSS** and organized into a clean component structure!

## 📂 Folder Organization

```
src/
├── components/
│   ├── Header/          → Navigation header
│   ├── Sidebar/         → Section navigation
│   ├── ConstantsPanel/  → Input fields for design parameters
│   ├── Shared/          → Reusable components (Table, Badges, Inputs)
│   └── Sections/        → 12+ calculation sections
│       ├── Section1/    → Design Discharge
│       ├── Section3/    → Aeration Fountain
│       ├── Section4/    → Collecting Launder
│       ├── Section5/    → Raw Water Channel
│       ├── Section6/    → Flash Mixer
│       ├── Section7/    → Clarifocculator (with 7.1, 7.2, 7.4, 7.5)
│       ├── Section8/    → Rapid Gravity Filters (with 8.5)
│       ├── Section9/    → Wash Water Tank
│       ├── Section10/   → Chemical House
│       ├── Section11/   → Chlorination
│       └── Section12/   → Pure Water Sump
│
├── hooks/
│   └── useCalculations.js  → Manages all state & calculations
│
├── utils/
│   └── calculations.js     → All calculation logic (centralized)
│
└── App.js               → Main app component
```

## 🚀 Running the App

1. **Install dependencies** (if not done):
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm start
   ```

3. **Open browser**:
   - Visit `http://localhost:3000`

## ✨ Features

✅ **Real-time Calculations** - Everything updates instantly
✅ **Organized Structure** - Each section in its own folder
✅ **Tailwind CSS** - Modern, responsive design
✅ **Dark Theme** - Professional dark UI with proper contrast
✅ **Smart Components** - Reusable, clean code
✅ **Validation Badges** - Green (OK) or Amber (Review) status indicators

## 🔄 How to Modify

### To Change a Calculation:
1. Open `src/utils/calculations.js`
2. Find the calculation you want to change
3. Modify the formula
4. The component will auto-update! ✨

### To Add a New Input Field:
1. Open `src/components/ConstantsPanel/ConstantsPanel.jsx`
2. Add to the `constantsList` array:
   ```javascript
   { key: 'myNew_var', label: 'My New Variable', unit: 'm³', step: 0.1 }
   ```
3. Update the hook and calculations accordingly

### To Style a Component:
- Edit the Tailwind classes in the component's JSX
- No separate CSS files needed! 🎨

## 📊 Component Tree

```
App (main)
├── Header
├── Sidebar (navigation)
└── Main Content
    ├── ConstantsPanel
    ├── Section1
    ├── Section3
    ├── Section4
    ├── Section5
    ├── Section6
    ├── Section7
    │   ├── Section71
    │   ├── Section72
    │   ├── Section74
    │   └── Section75
    ├── Section8
    │   └── Section85
    ├── Section9
    ├── Section10
    ├── Section11
    └── Section12
```

## 🎨 Tailwind Customization

Colors used:
- **Dark backgrounds**: `bg-slate-900`, `bg-slate-800`, `bg-slate-700`
- **Computed values**: `text-green-400` ✓
- **Input values**: `text-blue-400` 🔵
- **Warnings**: `bg-amber-900`, `text-amber-300` ⚠️
- **Primary accent**: Blue (`#3b82f6`)

To customize, edit the Tailwind classes in any component file.

## 📱 Responsive Features

The app automatically adjusts to:
- **Desktop** (1024px+): Full layout with sidebar
- **Tablet** (640px-1023px): Adjusted grid columns
- **Mobile** (< 640px): Single column, stacked layout

## 🔗 Key Imports

```javascript
// Using calculation hook
import { useCalculations } from './hooks/useCalculations';
const { constants, values, updateConstant } = useCalculations();

// Using shared components
import { CalcTable, TableRow, ValueDisplay } from './components/Shared';

// Using a section
import { Section1 } from './components/Sections/Section1';
```

## 🐛 Debug Mode

To see all calculated values in console:
1. Open `src/hooks/useCalculations.js`
2. Add after line with `calculateAllValues`:
   ```javascript
   console.log('Calculated Values:', values);
   ```

## 📝 File Naming Convention

- **Components**: PascalCase (e.g., `Section1.jsx`)
- **Hooks**: camelCase with 'use' prefix (e.g., `useCalculations.js`)
- **Utils**: camelCase (e.g., `calculations.js`)
- **Folders**: Match component/file names

## 🎯 Next Steps

1. **Run the app**: `npm start`
2. **Test calculations** by changing constants
3. **Explore components** - they're well-organized!
4. **Customize** as needed for your project

## 📞 Quick Reference

| Task | Location |
|------|----------|
| Add input field | `src/components/ConstantsPanel/ConstantsPanel.jsx` |
| Change formula | `src/utils/calculations.js` |
| Modify styling | Component `.jsx` file (Tailwind classes) |
| Add new section | Create folder in `src/components/Sections/` |
| Update header | `src/components/Header/Header.jsx` |

---

**You're all set! Happy coding! 🚀**
