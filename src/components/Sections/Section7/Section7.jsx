import React from 'react';
import { CalcTable, TableBody, TableRow, TableCell, StandardTableHead } from '../../Shared/Table';
import { ValueDisplay, SectionBadge, CheckBadge } from '../../Shared/Values';

export const Section7 = ({ values }) => {
  return (
    <div id="s7" className="mb-6">
      <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
        <SectionBadge number="7" />
        <h2 className="text-2xl md:text-3xl font-semibold text-[#1F2937] dark:text-[#FFFFFF]">Rapid Gravity Filters</h2>
      </div>
      <CalcTable>
        <StandardTableHead />
        <TableBody>
          <TableRow>
            <TableCell isRowNum>1</TableCell>
            <TableCell isDesc>Design Discharge (Filter +3%)</TableCell>
            <TableCell isComputed><ValueDisplay value={values.filt_dd_m3hr} isComputed /></TableCell>
            <TableCell isUnit>m³/hr</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>2</TableCell>
            <TableCell isDesc>Area Required</TableCell>
            <TableCell isComputed><ValueDisplay value={values.filt_area_req} isComputed /></TableCell>
            <TableCell isUnit>m²</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>3</TableCell>
            <TableCell isDesc>No. of Sections (total)</TableCell>
            <TableCell isComputed><ValueDisplay value={values.filt_secs} isComputed /></TableCell>
            <TableCell isUnit>nos</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>4</TableCell>
            <TableCell isDesc>Area of Each Sectional Bed</TableCell>
            <TableCell isComputed><ValueDisplay value={values.filt_bed_area} isComputed /></TableCell>
            <TableCell isUnit>m²</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>5</TableCell>
            <TableCell isDesc>Width of Each Section</TableCell>
            <TableCell isComputed><ValueDisplay value={values.filt_sec_w} isComputed /></TableCell>
            <TableCell isUnit>m</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>6</TableCell>
            <TableCell isDesc>L/B Ratio</TableCell>
            <TableCell isComputed><ValueDisplay value={values.filt_lbr} isComputed /></TableCell>
            <TableCell isUnit></TableCell>
          </TableRow>
          <TableRow isCheckRow>
            <TableCell isRowNum>✓</TableCell>
            <TableCell isDesc>Filtration Rate Check (20% overload)</TableCell>
            <TableCell isComputed>
              <CheckBadge value={values.filt_chk} min={4.8} max={6.0} suffix="m³/hr/m²" />
            </TableCell>
            <TableCell isUnit><span className="text-xs italic">4.8–6.0</span></TableCell>
          </TableRow>
        </TableBody>
      </CalcTable>
    </div>
  );
};
