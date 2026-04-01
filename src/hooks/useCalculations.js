import { useState, useMemo } from 'react';
import { calculateAllValues } from '../utils/calculations';

export const useCalculations = () => {
  const [constants, setConstants] = useState({
    mld: 5.2,
    hrs: 22,
    fm_det: 60,
    fm_depth: 2,
    fm_dia: 1.2,
    floc_det: 30,
    floc_swd: 4,
    clr_swd: 3.58,
    clr_det: 150,
    clr_dia: 17.75,
    filt_rate: 5,
    filt_beds: 2,
    filt_w: 3.6,
    filt_l: 4.5,
    wash_rate: 30,
    alum_dose: 50,
    lime_dose: 25,
    sump_det: 45,
    cl_dose: 5,
    aer_sal: 0.03,
    // Component 12: Cascade Aerator
    cas_num_cascades: 4,
    cas_outer_dia: 0.6,
    cas_sal: 0.03,
    // Component 13: Hydraulic Mixing Unit
    hmu_vel_launder: 0.53,
    hmu_launder_w: 0.3,
    // Component 14: Inlet Channel
    ic_vel: 0.7,
    ic_width: 0.75,
    // Component 15: Parshall Flume
    pf_weir_width: 0.5,
    // Component 17: Port Holes
    ph_depth: 0.3,
    ph_width: 0.28,
    ph_num: 3,
    // Component 19: Collection Launder
    col_vel_launder: 0.7,
    col_width: 0.4
  });

  const values = useMemo(() => calculateAllValues(constants), [constants]);

  const updateConstant = (key, value) => {
    setConstants(prev => ({
      ...prev,
      [key]: parseFloat(value) || 0
    }));
  };

  return {
    constants,
    values,
    updateConstant
  };
};
