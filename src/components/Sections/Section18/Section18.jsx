import React from 'react';
import { CalcTable, TableBody, TableRow, TableCell, StandardTableHead } from '../../Shared/Table';
import { ValueDisplay, SectionBadge, CheckBadge } from '../../Shared/Values';

export const Section18 = ({ values }) => {
  return (
    <div id="s18" className="mb-6">
      <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
        <SectionBadge number="18" />
        <h2 className="text-2xl md:text-3xl font-semibold text-[#1F2937] dark:text-[#FFFFFF]">Clariflocculator</h2>
      </div>
      <CalcTable>
        <StandardTableHead />
        <TableBody>
          <TableRow>
            <TableCell isRowNum>1</TableCell>
            <TableCell isDesc>Design Capacity</TableCell>
            <TableCell isComputed><ValueDisplay value={values.clf_design_capacity} isComputed /></TableCell>
            <TableCell isUnit>m³/sec</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>2</TableCell>
            <TableCell isDesc>Volume Required</TableCell>
            <TableCell isComputed><ValueDisplay value={values.clf_volume_required} isComputed /></TableCell>
            <TableCell isUnit>m³</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>3</TableCell>
            <TableCell isDesc>Inside Area</TableCell>
            <TableCell isComputed><ValueDisplay value={values.clf_inside_area} isComputed /></TableCell>
            <TableCell isUnit>m²</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>4</TableCell>
            <TableCell isDesc>Minimum Inner Diameter</TableCell>
            <TableCell isComputed><ValueDisplay value={values.clf_min_inner_dia} isComputed /></TableCell>
            <TableCell isUnit>m</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>5</TableCell>
            <TableCell isDesc>Outer Diameter</TableCell>
            <TableCell isComputed><ValueDisplay value={values.clf_outer_dia} isComputed /></TableCell>
            <TableCell isUnit>m</TableCell>
          </TableRow>
          <TableRow isCheckRow>
            <TableCell isRowNum>✓</TableCell>
            <TableCell isDesc>Detention Obtained (90-120 min)</TableCell>
            <TableCell isComputed>
              <CheckBadge value={values.clf_detention_obtained} min={90} max={120} suffix="min" />
            </TableCell>
            <TableCell isUnit><span className="text-xs italic">90–120</span></TableCell>
          </TableRow>
          <TableRow isCheckRow>
            <TableCell isRowNum>✓</TableCell>
            <TableCell isDesc>Surface Loading (10-15 m³/day/m²)</TableCell>
            <TableCell isComputed>
              <CheckBadge value={values.clf_surface_loading} min={10} max={15} suffix="m³/day/m²" />
            </TableCell>
            <TableCell isUnit><span className="text-xs italic">10–15</span></TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>8</TableCell>
            <TableCell isDesc>Detention in Clarifier</TableCell>
            <TableCell isComputed><ValueDisplay value={values.clf_detention_clarifier} isComputed /></TableCell>
            <TableCell isUnit>min</TableCell>
          </TableRow>
        </TableBody>
      </CalcTable>
    </div>
  );
};
