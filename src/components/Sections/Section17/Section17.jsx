import React from 'react';
import { CalcTable, TableBody, TableRow, TableCell, StandardTableHead } from '../../Shared/Table';
import { ValueDisplay, SectionBadge, CheckBadge } from '../../Shared/Values';

export const Section17 = ({ values }) => {
  return (
    <div id="s17" className="mb-6">
      <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
        <SectionBadge number="17" />
        <h2 className="text-2xl md:text-3xl font-semibold text-[#1F2937] dark:text-[#FFFFFF]">Port Holes in Central Shaft</h2>
      </div>
      <CalcTable>
        <StandardTableHead />
        <TableBody>
          <TableRow>
            <TableCell isRowNum>1</TableCell>
            <TableCell isDesc>Total Area of Port Holes</TableCell>
            <TableCell isComputed><ValueDisplay value={values.ph_total_area_port_holes} isComputed /></TableCell>
            <TableCell isUnit>m²</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>2</TableCell>
            <TableCell isDesc>Velocity through Port Holes</TableCell>
            <TableCell isComputed><ValueDisplay value={values.ph_velocity_through_port} isComputed /></TableCell>
            <TableCell isUnit>m/sec</TableCell>
          </TableRow>
          <TableRow isCheckRow>
            <TableCell isRowNum>✓</TableCell>
            <TableCell isDesc>Velocity Check (0.3-0.6 m/sec)</TableCell>
            <TableCell isComputed>
              <CheckBadge value={values.ph_velocity_through_port} min={0.3} max={0.6} />
            </TableCell>
            <TableCell isUnit><span className="text-xs italic">0.3–0.6</span></TableCell>
          </TableRow>
        </TableBody>
      </CalcTable>
    </div>
  );
};
