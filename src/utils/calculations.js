// Formatting utilities
export const fmt = (n, d = 3) => {
  if (n === null || isNaN(n)) return '–';
  return n.toFixed(d);
};

export const formatNumber = (n, dp = 3) => {
  if (isNaN(n) || !isFinite(n)) return '–';
  const decimals = Math.abs(n) >= 100 ? 2 : Math.abs(n) >= 1 ? 3 : 6;
  return n.toFixed(decimals);
};

// ============================================================================
// CALCULATION ENGINE - WATER TREATMENT PLANT DESIGN
// Based on Banda WTP Design Document
// ============================================================================

export const calculateAllValues = (constants) => {
  const {
    // Inputs - Section 1
    mld, hrs,
    // Inputs - Section 5 (Flash Mixer)
    fm_det, fm_depth, fm_dia,
    // Inputs - Section 6.3 (Flocculator)
    floc_det, floc_swd,
    // Inputs - Section 6.4 (Clarifier)
    clr_swd, clr_det, clr_dia,
    // Inputs - Section 7 (Filters)
    filt_rate, filt_beds, filt_w, filt_l,
    // Inputs - Section 8 (Wash Water)
    wash_rate,
    // Inputs - Section 9 (Chemical House)
    alum_dose, lime_dose,
    // Inputs - Section 11 (Sump)
    sump_det,
    // Inputs - Section 10 (Chlorination)
    cl_dose,
    // Inputs - Section 2 (Aeration)
    aer_sal,
    // Component Inputs
    cas_num_cascades = 4, cas_outer_dia = 0.6, cas_sal = 0.03,
    hmu_vel_launder = 0.53, hmu_launder_w = 0.3,
    ic_vel = 0.7, ic_width = 0.75,
    pf_weir_width = 0.5,
    ph_depth = 0.3, ph_width = 0.28, ph_num = 3,
    col_vel_launder = 0.7, col_width = 0.4
  } = constants;

  // ========== SECTION 1: DESIGN DISCHARGE ==========
  const q_des_mld = (mld * 24 * 1.03) / hrs;
  const q_m3hr = q_des_mld * 1000 / 24;
  const q_m3s = q_m3hr / 3600;
  const q_plus5 = q_m3s * 1.05;
  const q_plus3 = q_m3s * 1.03;
  const q_plus25 = q_m3s * 1.25;

  // ========== SECTION 2: AERATION FOUNTAIN ==========
  const aer_area = (q_plus3 * 3600) * aer_sal;
  const aer_dia = 5.1;
  const aer_basin_area = 0.7854 * aer_dia * aer_dia;
  const aer_shaft_dia = 0.2;
  const aer_shaft_area = 0.7854 * aer_shaft_dia * aer_shaft_dia;

  // ========== SECTION 3: COLLECTING LAUNDER ==========
  const cl_bf = q_plus25 / 2;
  const cl_vel_provided = 0.53;
  const cl_area = cl_bf / cl_vel_provided;
  const cl_w = 0.30;
  const cl_depth = cl_area / cl_w;

  // ========== SECTION 4: RAW WATER CHANNEL ==========
  const rw_vel = 0.70;
  const rw_w = 0.75;
  const rw_swd = q_plus25 / (rw_vel * rw_w);
  const rw_L = 0.500;
  const rw_head = Math.pow(q_plus25 / (1.76 * rw_L), 2/3);

  // ========== SECTION 5: FLASH MIXER ==========
  const fm_vol = q_plus5 * (fm_det * 60);
  const fm_area_req = fm_vol / fm_depth;
  const fm_dia_min = Math.sqrt(4 * fm_area_req / Math.PI);
  const fm_ratio = fm_depth / fm_dia;
  const fm_vol_prov = Math.PI * (fm_dia / 2) * (fm_dia / 2) * fm_depth;
  const fm_det_obtained = fm_vol_prov / (q_plus25 * 60);

  // ========== SECTION 6.1: INLET PIPE ==========
  const ip_vel = 0.60;
  const ip_area = q_plus25 / ip_vel;
  const ip_dia_min = Math.sqrt(4 * ip_area / Math.PI);

  // ========== SECTION 6.2: CENTRAL SHAFT ==========
  const cs_dia = 0.4;
  const cs_area = 0.7854 * cs_dia * cs_dia;
  const cs_vel = q_plus25 / cs_area;

  // ========== SECTION 6.3: FLOCCULATOR ==========
  const floc_vol_req = q_plus25 * (floc_det * 60);
  const cs_vol = cs_area * floc_swd;
  const floc_vol_total = floc_vol_req + cs_vol;
  const floc_area = floc_vol_total / floc_swd;
  const floc_dia_inner = Math.sqrt(4 * floc_area / Math.PI);
  const floc_dia_outer = floc_dia_inner + 0.30;
  const floc_vol_prov = 0.7854 * floc_dia_inner * floc_dia_inner * floc_swd;
  const floc_det_obtained = floc_vol_prov / (q_plus25 * 60);

  // ========== SECTION 6.4: CLARIFIER ==========
  const clf_outer_area = 0.7854 * floc_dia_outer * floc_dia_outer;
  const floc_vol_in_clf = clf_outer_area * clr_swd;
  const clr_vol_req = q_m3s * (clr_det * 60);
  const clr_area_req = (clr_vol_req - floc_vol_in_clf) / clr_swd;
  const clf_inner_area = 0.7854 * clr_dia * clr_dia;
  const clr_vol_prov = (clf_inner_area - clf_outer_area) * clr_swd;
  const clr_sl = (q_m3s * 86400) / (0.7854 * clr_dia * clr_dia);
  const clr_chk = clr_vol_prov / (q_plus25 * 60);
  const clr_sl_chk = (q_plus25 * 3600 * 24) / (0.7854 * clr_dia * clr_dia);

  // ========== SECTION 7: RAPID GRAVITY FILTERS ==========
  const filt_dd_m3hr = q_plus3 * 3600;
  const filt_area_req = filt_dd_m3hr / filt_rate;
  const filt_secs = filt_beds * 2;
  const filt_bed_area = (filt_w / 2) * filt_l;
  const filt_sec_w = filt_w / 2;
  const filt_total_area = filt_secs * filt_bed_area;
  const filt_lbr = filt_l / filt_sec_w;
  const filt_rate_check = (q_plus3 * 1.20 * 3600) / filt_total_area;

  // ========== SECTION 7.1: AIR SCOUR ==========
  const air_req_m3min = 45 * filt_bed_area;
  const air_vel = 18;
  const air_dia_min = Math.sqrt(4 * (air_req_m3min / 60) / (Math.PI * air_vel));
  const blower_capacity = air_req_m3min * 1000;

  // ========== SECTION 8: WASH WATER TANK ==========
  const wt_cap = wash_rate * filt_bed_area / 6;
  const wt_extra = (wt_cap + 3.056 + 2.55) * 0.05;
  const wt_total = wt_cap + 3.056 + 2.55 + wt_extra;

  // ========== SECTION 9: CHEMICAL HOUSE ==========
  // ALUM
  const alum_req_hr = q_m3hr * alum_dose / 1e6;
  const alum_req_8hr = alum_req_hr * 8;
  const alum_tank_cap = (alum_req_8hr * 1000) / 100;
  const alum_day = q_m3hr * 24 * alum_dose / 1000;
  const alum_90 = alum_day * 90;
  const alum_store_required = alum_90 / (980 * 2);

  // LIME
  const lime_req_hr = q_m3hr * lime_dose / 1e6;
  const lime_req_8hr = lime_req_hr * 8;
  const lime_tank_cap = (lime_req_8hr * 1000) / 50;
  const lime_day = q_m3hr * 24 * lime_dose / 1000;
  const lime_90 = lime_day * 90;
  const lime_store_required = lime_90 / (1350 * 2);

  const ch_total = (alum_store_required + lime_store_required) * 1.10;

  // ========== SECTION 10: CHLORINATION ==========
  const cl2_rate_min = q_m3hr * cl_dose / 1e6;
  const cl2_per_day = q_m3hr * 24 * cl_dose / 1000;
  const cl2_month = cl2_per_day * 30;

  // ========== SECTION 11: PURE WATER SUMP ==========
  const sump_cap = q_m3s * (sump_det * 60);
  const sump_depth = 3;
  const sump_dia = Math.sqrt(4 * sump_cap / (Math.PI * sump_depth));

  // ===== COMPONENT 12: CASCADE AERATOR =====
  const cas_flow_m3hr = mld * 1000 / 24;
  const cas_flow_m3s = cas_flow_m3hr / 3600;
  const cas_surface_area_req = cas_flow_m3hr * cas_sal;
  const cas_area_shaft = 0.7854 * cas_outer_dia * cas_outer_dia;
  const cas_total_surface_area = cas_surface_area_req + (cas_area_shaft * cas_num_cascades);
  const cas_required_dia = Math.sqrt(4 * cas_total_surface_area / Math.PI);
  const cas_provided_dia = 0.3 + (cas_num_cascades * 2 * cas_outer_dia);
  const cas_total_drop = 0.45 * cas_num_cascades;
  const cas_design_overload = cas_flow_m3s * 1.2;

  // ===== COMPONENT 13: HYDRAULIC MIXING UNIT =====
  const hmu_branch_flow = (q_m3s * 1.25) / 2;
  const hmu_area_required = hmu_branch_flow / hmu_vel_launder;
  const hmu_depth_branch_flow = hmu_area_required / hmu_launder_w;

  // ===== COMPONENT 14: INLET CHANNEL =====
  const ic_swd = (q_m3s * 1.25) / (ic_vel * ic_width);

  // ===== COMPONENT 15: PARSHALL FLUME =====
  const pf_head_over_weir = Math.pow(q_m3s / (1.76 * pf_weir_width), 2/3);

  // ===== COMPONENT 16: INLET PIPE TO CLARIFLOCCULATOR =====
  const ip_min_dia_pipe = Math.sqrt(4 * ((q_m3s * 1.25) / 0.6) / Math.PI);
  const ip_vel_through_shaft = (q_m3s * 1.25) / cs_area;

  // ===== COMPONENT 17: PORT HOLES IN CENTRAL SHAFT =====
  const ph_total_area_port_holes = ph_num * ph_depth * ph_width;
  const ph_velocity_through_port = q_m3s / ph_total_area_port_holes;

  // ===== COMPONENT 18: CLARIFLOCCULATOR =====
  const clf_volume_required = (q_m3s * 1.25) * (30 * 60);
  const clf_cs_volume = cs_area * floc_swd;
  const clf_total_vol = clf_volume_required + clf_cs_volume;
  const clf_inside_area = clf_total_vol / floc_swd;
  const clf_min_inner_dia = Math.sqrt(4 * clf_inside_area / Math.PI);
  const clf_outer_dia = clf_min_inner_dia + 0.60;
  const clf_actual_volume = (0.7854 * clf_min_inner_dia * clf_min_inner_dia * floc_swd) - clf_cs_volume;
  const clf_detention_obtained = (clf_actual_volume / 60) / (q_m3s * 1.25);
  const clf_surface_loading = (q_m3s * 3600 * 24) / ((0.7854 * clr_dia * clr_dia) - (0.7854 * clf_outer_dia * clf_outer_dia));
  const clf_clarifier_volume = ((0.7854 * clr_dia * clr_dia) - (0.7854 * clf_outer_dia * clf_outer_dia)) * clr_swd;
  const clf_detention_clarifier = (clf_clarifier_volume / (q_m3s * 1.25 * 60));

  // ===== COMPONENT 19: COLLECTION LAUNDER =====
  const col_branch_flow = (q_m3s * 1.25) / 2;
  const col_area_launder = col_branch_flow / col_vel_launder;
  const col_depth_of_flow = col_area_launder / col_width;

  return {
    // SECTION 1 - Base Flows (used in all sections)
    q_mld: mld,
    q_hrs: hrs,
    q_des_mld,
    q_m3hr,
    q_m3s,
    q_plus5,
    q_plus3,
    q_plus25,

    // SECTION 2
    aer_sal_provided: aer_sal,
    aer_area,
    aer_dia,
    aer_basin_area,
    aer_shaft_dia,
    aer_shaft_area,

    // SECTION 3
    cl_bf,
    cl_vel_provided,
    cl_area,
    cl_w,
    cl_depth,

    // SECTION 4
    rw_dd: q_plus25,
    rw_vel,
    rw_w,
    rw_swd,
    rw_L,
    rw_head,

    // SECTION 5
    fm_dd: q_plus5,
    fm_vol,
    fm_area_req,
    fm_dia_min,
    fm_ratio,
    fm_vol_prov,
    fm_det_obtained,
    fm_chk: fm_det_obtained,

    // SECTION 6.1
    ip_vel,
    ip_area,
    ip_dia_min,

    // SECTION 6.2
    cs_dia,
    cs_area,
    cs_vel,

    // SECTION 6.3
    floc_vol_req,
    cs_vol,
    floc_vol_total,
    floc_area,
    floc_dia_inner,
    floc_dia_outer,
    floc_vol_prov,
    floc_det_obtained,
    floc_chk: floc_det_obtained,

    // SECTION 6.4
    clf_outer_area,
    floc_vol_in_clf,
    clr_vol_req,
    clr_area_req,
    clf_inner_area,
    clr_vol_prov,
    clr_vol: clr_vol_prov,
    clr_sl,
    clr_dia_min: Math.sqrt(4 * clf_inner_area / Math.PI),
    clr_chk,
    clr_sl_chk,

    // SECTION 7
    filt_dd_m3hr,
    filt_area_req,
    filt_secs,
    filt_bed_area,
    filt_sec_w,
    filt_total_area,
    filt_lbr,
    filt_rate_check,
    filt_chk: filt_rate_check,

    // SECTION 7.1
    air_req_m3min,
    air_req: air_req_m3min,
    air_vel,
    air_dia_min,
    blower_capacity,
    blower: blower_capacity,

    // SECTION 8
    wt_cap,
    wt_extra,
    wt_total,

    // SECTION 9
    alum_req_hr,
    alum_req_8hr,
    alum_tank_cap,
    alum_tank: alum_tank_cap,
    alum_day,
    alum_90,
    alum_store_required,
    alum_store: alum_store_required,
    lime_req_hr,
    lime_req_8hr,
    lime_tank_cap,
    lime_tank: lime_tank_cap,
    lime_day,
    lime_90,
    lime_store_required,
    lime_store: lime_store_required,
    ch_total,

    // SECTION 10
    cl2_rate_min,
    cl2_rate: cl2_rate_min,
    cl2_per_day,
    cl2_month,

    // SECTION 11
    sump_cap,
    sump_dia,

    // COMPONENT 12
    cas_flow_m3hr,
    cas_flow_m3s,
    cas_surface_area_req,
    cas_area_shaft,
    cas_area_of_shaft: cas_area_shaft,
    cas_total_surface_area,
    cas_required_dia,
    cas_provided_dia,
    cas_total_drop,
    cas_design_overload,
    cas_surface_loading_obtained: cas_design_overload,

    // COMPONENT 13
    hmu_flow_overload: q_plus25,
    hmu_branch_flow,
    hmu_area_required,
    hmu_depth_branch_flow,
    hmu_freeboard: 0.3,

    // COMPONENT 14
    ic_flow_overload: q_plus25,
    ic_swd,

    // COMPONENT 15
    pf_weir_width_m: pf_weir_width,
    pf_head_over_weir,

    // COMPONENT 16
    ip_flow_overload: q_plus25,
    ip_min_dia_pipe,
    ip_provided_dia: 0.1,
    ip_vel_through_shaft,

    // COMPONENT 17
    ph_total_area_port_holes,
    ph_velocity_through_port,

    // COMPONENT 18
    clf_design_capacity: q_m3s,
    clf_volume_required,
    clf_cs_volume,
    clf_total_vol,
    clf_inside_area,
    clf_min_inner_dia,
    clf_outer_dia,
    clf_actual_volume,
    clf_detention_obtained,
    clf_surface_loading,
    clf_clarifier_volume,
    clf_detention_clarifier,

    // COMPONENT 19
    col_flow_overload: q_plus25,
    col_branch_flow,
    col_area_launder,
    col_depth_of_flow
  };
};
