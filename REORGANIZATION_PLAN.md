/**
 * Excel Structure Mapping (from Banda_WTP_Design (14) - Copy.xlsm)
 * 
 * CORRECT STRUCTURE:
 * Section 1: Design Discharge
 * Section 3: Aeration Fountain
 * Section 4: Collecting Launder
 * Section 5: Raw Water Channel with Weir
 * Section 6: Flash Mixer
 * Section 7: Clariflocculator (with 11 subsections)
 *   - 7.1: Inlet Pipe from F.M.
 *   - 7.2: Central Shaft
 *   - 7.3: Port Holes
 *   - 7.4: Flocculator
 *   - 7.5: Clarifier
 *   - 7.6-7.11: Various checks and components
 * Section 8: R.G. Filters (with 11 subsections)
 *   - 8.1-8.11: Various filter components
 * Section 9: Wash Water Tank
 * Section 10: Chemical House
 *   - 10.1: Solution Tank
 *   - 10.2: Chemical Store Area
 * Section 11: Chlorination
 *   - 11.1: Chlorinators
 *   - 11.2: Chlorine Cylinders
 * Section 12: Pure Water Sump
 * Section 13: Pump House over Sump
 */

// CURRENT APP SECTIONS (to be reorganized):
// Section 1: Design Discharge ✓
// Section 2: Aeration → DELETE (moves to Section 3)
// Section 3: Collecting Launder → Rename to Section 4
// Section 4: Raw Water Channel → Rename to Section 5
// Section 5: Flash Mixer → Rename to Section 6
// Section 6: Clariflocculator (subsections 61-64) → INTO Section 7
// Section 7: Rapid Gravity Filters (subsections 71,8) → INTO Section 8
// Section 8: Wash Water Tank → Rename to Section 9
// Section 9: Chemical House → Rename to Section 10
// Section 10: Chlorination → Rename to Section 11
// Section 11: Pure Water Sump → Rename to Section 12
// Section 12-19: Components → Merge into appropriate sections

// MERGE PLAN:
// - Section 12 (Cascade Aerator) → DELETE or merge into Section 3
// - Section 13 (Hydraulic Mixing Unit) → INTO Section 4 (Collecting Launder) 
// - Section 14 (Inlet Channel) → INTO Section 5 (Raw Water Channel)
// - Section 15 (Parshall Flume) → INTO Section 5 (Raw Water Channel)
// - Section 16 (Inlet Pipe) → INTO Section 7.1 (Inlet Pipe from F.M.)
// - Section 17 (Port Holes) → INTO Section 7.3 (Port Holes)
// - Section 18 (Clariflocculator) → INTO Section 7.4-7.5 (Flocculator/Clarifier)
// - Section 19 (Collection Launder) → INTO Section 7.7 (Launder of CLF) or Section 8
