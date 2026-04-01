import { ConstantInput } from '../Shared/Values';
 
export const ConstantsPanel = ({ constants, onUpdate }) => {
  const constantsList = [
    { key: 'mld', label: 'Design Discharge (MLD)', unit: 'MLD', step: 0.1 },
    { key: 'hrs', label: 'Operating Hours per Day', unit: 'hr', step: 0.5 },
    { key: 'fm_det', label: 'Flash Mixer — Detention Period', unit: 'sec', step: 5 },
    { key: 'fm_depth', label: 'Flash Mixer — Water Depth', unit: 'm', step: 0.1 },
    { key: 'fm_dia', label: 'Flash Mixer — Provided Dia', unit: 'm', step: 0.1 },
    { key: 'floc_det', label: 'Flocculator — Detention Period', unit: 'min', step: 1 },
    { key: 'floc_swd', label: 'Flocculator — SWD', unit: 'm', step: 0.5 },
    { key: 'clr_swd', label: 'Clarifier — SWD', unit: 'm', step: 0.1 },
    { key: 'clr_det', label: 'Clarifier — Detention Period', unit: 'min', step: 5 },
    { key: 'clr_dia', label: 'Clarifier — Provided Inner Dia', unit: 'm', step: 0.25 },
    { key: 'filt_rate', label: 'Filter — Rate of Filtration', unit: 'm³/hr/m²', step: 0.5 },
    { key: 'filt_beds', label: 'Filter — No. of Beds', unit: 'nos', step: 1 },
    { key: 'filt_w', label: 'Filter — Section Width', unit: 'm', step: 0.1 },
    { key: 'filt_l', label: 'Filter — Section Length', unit: 'm', step: 0.5 },
    { key: 'wash_rate', label: 'Wash Rate', unit: 'm/hr', step: 1 },
    { key: 'alum_dose', label: 'Alum Max Dose', unit: 'mg/L', step: 5 },
    { key: 'lime_dose', label: 'Lime Max Dose', unit: 'mg/L', step: 5 },
    { key: 'sump_det', label: 'Pure Water Sump — Detention', unit: 'min', step: 5 },
    { key: 'cl_dose', label: 'Chlorine Dose', unit: 'PPM', step: 0.5 },
    { key: 'aer_sal', label: 'Aeration — Surface Area Loading', unit: 'm²/m³/hr', step: 0.005 },
    // Component 12: Cascade Aerator
    { key: 'cas_num_cascades', label: 'Cascade Aerator — No. of Cascades', unit: 'nos', step: 1 },
    { key: 'cas_outer_dia', label: 'Cascade Aerator — Outer Dia of Shaft', unit: 'm', step: 0.1 },
    { key: 'cas_sal', label: 'Cascade Aerator — Surface Area Loading', unit: 'm²/m³/hr', step: 0.005 },
    // Component 13: Hydraulic Mixing Unit
    { key: 'hmu_vel_launder', label: 'Hydraulic Mixing Unit — Velocity in Launder', unit: 'm/sec', step: 0.1 },
    { key: 'hmu_launder_w', label: 'Hydraulic Mixing Unit — Launder Width', unit: 'm', step: 0.05 },
    // Component 14: Inlet Channel
    { key: 'ic_vel', label: 'Inlet Channel — Velocity', unit: 'm/sec', step: 0.1 },
    { key: 'ic_width', label: 'Inlet Channel — Width', unit: 'm', step: 0.1 },
    // Component 15: Parshall Flume
    { key: 'pf_weir_width', label: 'Parshall Flume — Weir Width', unit: 'm', step: 0.1 },
    // Component 17: Port Holes
    { key: 'ph_depth', label: 'Port Holes — Depth', unit: 'm', step: 0.05 },
    { key: 'ph_width', label: 'Port Holes — Width', unit: 'm', step: 0.05 },
    { key: 'ph_num', label: 'Port Holes — Number', unit: 'nos', step: 1 },
    // Component 19: Collection Launder
    { key: 'col_vel_launder', label: 'Collection Launder — Velocity', unit: 'm/sec', step: 0.1 },
    { key: 'col_width', label: 'Collection Launder — Width', unit: 'm', step: 0.1 },
  ];

  return (
    <div id="constants" className="
      bg-gradient-to-br from-white to-gray-50
      dark:from-slate-800 dark:to-slate-900
      border-2 border-purple-200 dark:border-slate-700
      rounded-2xl mb-8 overflow-hidden
      shadow-lg dark:shadow-2xl
      transition-all duration-300
      hover:shadow-xl dark:hover:shadow-2xl
      ring-1 ring-purple-200 dark:ring-purple-500/20
    ">
      <div className="
        px-4 md:px-6 py-4 md:py-6
        bg-gradient-to-r from-purple-50 via-pink-50 to-amber-50
        dark:from-purple-900/40 dark:via-pink-900/40 dark:to-amber-900/20
        border-b-2 border-purple-300 dark:border-slate-700
        flex flex-col md:flex-row items-start md:items-center gap-3 md:gap-4
      ">
        <span className="text-4xl md:text-5xl animate-pulse">⚙️</span>
        <div className="flex-1">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-1">
            Design Constants
          </h2>
          <p className="text-base md:text-lg text-gray-600 dark:text-gray-300">
            Change these to update all calculations instantly ↓
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-0">
        {constantsList.map(item => (
          <ConstantInput
            key={item.key}
            label={item.label}
            value={constants[item.key]}
            onChange={(val) => onUpdate(item.key, val)}
            unit={item.unit}
            step={item.step}
          />
        ))}
      </div>
    </div>
  );
};
