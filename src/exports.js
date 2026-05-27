// CENTRALIZED EXPORTS - All components, hooks, and utilities in one place

// Header
export { Header } from './components/Header/Header';

// Sidebar
export { Sidebar } from './components/Sidebar/Sidebar';

// ConstantsPanel
export { ConstantsPanel } from './components/ConstantsPanel/ConstantsPanel';

// About Us and Contact Us Pages
export { AboutUs } from './components/AboutUs/AboutUs';
export { ContactUs } from './components/ContactUs/ContactUs';

// Shared Components
export {
  CalcTable,
  TableHead,
  TableBody,
  TableRow,
  TableHeader,
  TableCell,
} from './components/Shared/Table';

export { StandardTableHead } from './components/Shared/Table';

export {
  ValueDisplay,
  CheckBadge,
  SectionBadge,
  ConstantInput,
} from './components/Shared/Values';

// Sections (fixed to match actual files)
export { Section1 } from './components/Sections/Section1/Section1';
export { Section2 } from './components/Sections/Section2/Section2';
export { Section3 } from './components/Sections/Section3/Section3';
export { Section4 } from './components/Sections/Section4/Section4';
export { Section5 } from './components/Sections/Section5/Section5';
export { Section6 } from './components/Sections/Section6/Section6';
export { Section61 } from './components/Sections/Section6/Section61';
export { Section62 } from './components/Sections/Section6/Section62';
export { Section63 } from './components/Sections/Section6/Section63';
export { Section64 } from './components/Sections/Section6/Section64';
export { Section7 } from './components/Sections/Section7/Section7';
export { Section71 } from './components/Sections/Section7/Section71';
export { Section8 } from './components/Sections/Section8/Section8';
export { Section9 } from './components/Sections/Section9/Section9';
export { Section10 } from './components/Sections/Section10/Section10';
export { Section11 } from './components/Sections/Section11/Section11';
export { Section12 } from './components/Sections/Section12/Section12';
export { Section13 } from './components/Sections/Section13/Section13';
export { Section14 } from './components/Sections/Section14/Section14';
export { Section15 } from './components/Sections/Section15/Section15';
export { Section16 } from './components/Sections/Section16/Section16';
export { Section17 } from './components/Sections/Section17/Section17';
export { Section18 } from './components/Sections/Section18/Section18';
export { Section19 } from './components/Sections/Section19/Section19';

// Hooks
export { useCalculations } from './hooks/useCalculations';

// Utilities
export { calculateAllValues, fmt, formatNumber } from './utils/calculations';
