# Calculation Flow & Architecture Guide

## 🔄 How Calculations Work

### Flow Diagram
```
User modifies Constants (ConstantsPanel)
         ↓
updateConstant() called
         ↓
State updated in useCalculations hook
         ↓
useMemo detects change
         ↓
calculateAllValues(constants) executed
         ↓
All computed values returned
         ↓
Components re-render with new values
         ↓
User sees updated results instantly ✨
```

## 📍 Key Files

### 1. **useCalculations Hook** (`src/hooks/useCalculations.js`)
**Purpose**: Manages state and memoization

```javascript
export const useCalculations = () => {
  // State for all constants
  const [constants, setConstants] = useState({...});
  
  // Memoized calculations - only runs when constants change
  const values = useMemo(() => calculateAllValues(constants), [constants]);
  
  // Update function
  const updateConstant = (key, value) => { ... };
  
  return { constants, values, updateConstant };
};
```

**Usage in App.js**:
```javascript
const { constants, values, updateConstant } = useCalculations();
// Pass to components that need them
```

### 2. **Calculations Utility** (`src/utils/calculations.js`)
**Purpose**: Pure calculation functions

**Structure**:
```
calculateAllValues(constants)
└─ Takes all constants as input
└─ Performs all calculations
└─ Returns object with all computed values
```

**Example calculation**:
```javascript
// Section 1: Design Discharge
const q_des_mld = mld * 24 / hrs;  // Design at operating hours
const q_m3hr = q_des_mld * 1000 / 24;  // Convert to m³/hr
const q_m3s = q_m3hr / 3600;  // Convert to m³/sec
```

### 3. **Components** (Sections, Tables, Values)
**Purpose**: Display calculations

**Pattern**:
```javascript
export const Section1 = ({ values }) => {
  return (
    <div>
      <ValueDisplay value={values.q_mld} isInput />
      <ValueDisplay value={values.q_m3s} isComputed />
    </div>
  );
};
```

## 🧮 Calculation Hierarchy

### Level 1: Basic Conversions
```javascript
q_des_mld = mld * 24 / hrs  // MLD at operating hours
q_m3hr = q_des_mld * 1000 / 24  // Convert to m³/hr
q_m3s = q_m3hr / 3600  // Convert to m³/sec
```

### Level 2: Derived Values
```javascript
q_plus5 = q_m3s * 1.05  // +5% design flow
q_plus3 = q_m3s * 1.03  // +3% design flow
q_plus25 = q_m3s * 1.25  // +25% design flow
```

### Level 3: Component Sizing
```javascript
// Flash Mixer Sizing
fm_vol = fm_dd * fm_det  // Volume needed
fm_area_req = fm_vol / fm_depth  // Area required
fm_dia_min = Math.sqrt(4 * fm_area_req / Math.PI)  // Min diameter
```

### Level 4: Validation Checks
```javascript
// Check if design meets criteria
fm_vol_prov = Math.PI * (fm_dia/2)**2 * fm_depth
fm_chk = fm_vol_prov / q_plus25  // Actual detention time
setCheck('r_fm_chk', fm_chk, 30, 9999)  // Min 30 sec
```

## 📊 Adding a New Calculation

### Step 1: Identify the Constants Needed
```javascript
const { mld, hrs, some_new_param } = constants;
```

### Step 2: Write the Calculation
```javascript
const my_result = some_new_param * mld / hrs;
```

### Step 3: Return the Value
```javascript
return {
  // ... existing values
  my_result,
};
```

### Step 4: Display in Component
```javascript
<ValueDisplay value={values.my_result} isComputed />
```

## 🎯 Understanding Value Types

### Input Values (User-provided)
```javascript
<ValueDisplay value={mld} isInput />
// Shows in BLUE, indicates user can change
```

### Computed Values (Calculated)
```javascript
<ValueDisplay value={q_m3s} isComputed />
// Shows in GREEN, indicates automatically calculated
```

### Check Badges (Validation)
```javascript
<CheckBadge value={fm_chk} min={30} max={9999} suffix="sec" />
// Shows OK (green) or REVISE (amber) with value
```

### Static Values (Fixed)
```javascript
<ValueDisplay value={0.53} />
// Shows in default color, fixed value
```

## 🔧 Common Calculations

### Circular Geometry
```javascript
// Area from diameter
area = Math.PI * (diameter/2)**2

// Diameter from area
diameter = Math.sqrt(4 * area / Math.PI)

// Circumference
circumference = Math.PI * diameter
```

### Flow & Detention
```javascript
// Volume needed for detention time
volume = flow_rate * detention_time

// Detention time from volume
detention_time = volume / flow_rate
```

### Sizing Formulas
```javascript
// Velocity-based sizing
area = flow / velocity
diameter = Math.sqrt(4 * area / Math.PI)

// Weir formula
head = Math.pow(discharge / (1.76 * length), 2/3)
```

### Chemical Dosing
```javascript
// Daily requirement in kg
daily_kg = flow_m3hr * 24 * dose_mg_L / 1000

// Tank capacity (8 hours, 10% concentration)
tank_m3 = flow_m3hr * 8 * dose_mg_L / 1e6 * 1000 / concentration
```

## 📈 Data Flow Example: Flash Mixer

```
User inputs:
├─ fm_depth: 2 m (depth of water)
├─ fm_det: 60 sec (detention period)
├─ fm_dia: 1.2 m (provided diameter)
└─ q_plus5: 0.525 m³/sec (from calculation)

Flow:
│
├─ volume = 0.525 * 60 = 31.5 m³
│
├─ area = 31.5 / 2 = 15.75 m²
│
├─ diameter_min = √(4 * 15.75 / π) = 4.48 m
│
├─ ratio = 2 / 1.2 = 1.67 (OK - within 1:1 to 3:1)
│
└─ volume_provided = π * (1.2/2)² * 2 = 2.26 m³

Results displayed:
├─ Design Discharge: 0.525 m³/sec (COMPUTED)
├─ Water Depth: 2 m (INPUT)
├─ Detention Period: 60 sec (INPUT)
├─ Volume Required: 31.5 m³ (COMPUTED)
├─ Area Required: 15.75 m² (COMPUTED)
├─ Min Diameter: 4.48 m (COMPUTED)
├─ Provided Diameter: 1.2 m (INPUT)
├─ H/D Ratio: 1.67 (COMPUTED)
└─ Check: 4.3 sec ⚠️ REVISE (< 30 sec minimum)
```

## 🐛 Debugging Calculations

### Check Calculation Results
1. Open Developer Tools (F12)
2. Add console log in `useCalculations.js`:
   ```javascript
   const values = useMemo(() => {
     const result = calculateAllValues(constants);
     console.log('Values:', result);  // Debug
     return result;
   }, [constants]);
   ```

### Validate Against Original
Compare with original HTML calculator values:
- Original: Check developer console values
- React: Check console log from above
- Should be identical!

### Check Data Types
```javascript
console.log(typeof values.q_m3s);  // Should be 'number'
console.log(isFinite(values.q_m3s));  // Should be true
```

## 🔗 Dependency Chain

```
mld, hrs
  ↓
q_des_mld → q_m3hr → q_m3s
                       ↓
                  q_plus5, q_plus3, q_plus25
                       ↓
        ┌──────────────┼──────────────┐
        ↓              ↓              ↓
   (All Sections)  Flash Mixer    Filters
   use these       uses q_plus5   use q_plus3
```

## 📝 Formula Reference

### Section 1 - Design Discharge
- $q_{des,MLD} = q_{MLD} \times \frac{24}{hrs}$
- $q_{m3/hr} = q_{des,MLD} \times \frac{1000}{24}$
- $q_{m3/s} = q_{m3/hr} \times \frac{1}{3600}$

### Section 6 - Flash Mixer
- $V = Q \times t_{det}$ (Volume)
- $A = \frac{V}{d}$ (Area)
- $D_{min} = \sqrt{\frac{4A}{\pi}}$ (Min Diameter)

### Section 7.5 - Clarifier
- $SL = \frac{Q \times 86400}{\pi(D/2)^2}$ (Surface Loading)
- $t_{det} = \frac{V}{Q}$ (Detention Time)

### Section 8 - Filters
- $A_{req} = \frac{Q_{design}}{Rate_{filt}}$ (Area Required)
- $Sections = Beds \times 2$

### Section 10 - Chemical House
- $Daily = Q \times 24 \times C / 1000$ (kg/day)
- $90days = Daily \times 90$
- $Storage = \frac{90days}{density \times height}$

## ✅ Validation Rules

### Detention Time Checks
```javascript
// Flash Mixer: > 30 seconds
setCheck('r_fm_chk', fm_chk, 30, 9999)

// Flocculator: 30-40 minutes
setCheck('r_floc_chk', floc_chk, 30, 40)

// Clarifier: 120-150 minutes
setCheck('r_clr_chk', clr_chk, 120, 150)
```

### Surface Loading Checks
```javascript
// Aeration: 0.015-0.045
setCheck('r_aer_chk', aer_chk_val / 1000 * 3600, 0.015, 0.045)

// Clarifier Surface Loading: < 30-40
setCheck('r_clr_sl_chk', clr_sl_chk, 0, 40)
```

### Filtration Rate Checks
```javascript
// Filter Rate: 4.8-6.0 m³/hr/m²
setCheck('r_filt_chk', filt_chk, 4.8, 6.0)
```

---

**Master the calculations and customize with confidence! 🎯**
