import React from 'react';
import { CalcTable, TableBody, TableRow, TableCell, StandardTableHead } from '../../Shared/Table';
import { ValueDisplay, SectionBadge, CheckBadge } from '../../Shared/Values';

export const Section63 = ({ values }) => {
  return (
    <div id="s63" className="mb-6">
      <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
        <SectionBadge number="6.3" />
        <h2 className="text-2xl md:text-3xl font-semibold text-[#1F2937] dark:text-[#FFFFFF]">Flocculator</h2>
      </div>
      <CalcTable>
        <StandardTableHead />
        <TableBody>
          <TableRow>
            <TableCell isRowNum>1</TableCell>
            <TableCell isDesc>Design Capacity</TableCell>
            <TableCell isComputed><ValueDisplay value={values.q_plus25} isComputed /></TableCell>
            <TableCell isUnit>m³/sec</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>2</TableCell>
            <TableCell isDesc>Volume Required</TableCell>
            <TableCell isComputed><ValueDisplay value={values.floc_vol_req} isComputed /></TableCell>
            <TableCell isUnit>m³</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>3</TableCell>
            <TableCell isDesc>Inside Area</TableCell>
            <TableCell isComputed><ValueDisplay value={values.floc_area} isComputed /></TableCell>
            <TableCell isUnit>m²</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>4</TableCell>
            <TableCell isDesc>Min. Inner Diameter</TableCell>
            <TableCell isComputed><ValueDisplay value={values.floc_dia_inner} isComputed /></TableCell>
            <TableCell isUnit>m</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>5</TableCell>
            <TableCell isDesc>Outer Diameter</TableCell>
            <TableCell isComputed><ValueDisplay value={values.floc_dia_outer} isComputed /></TableCell>
            <TableCell isUnit>m</TableCell>
          </TableRow>
          <TableRow isCheckRow>
            <TableCell isRowNum>✓</TableCell>
            <TableCell isDesc>Detention Period Check</TableCell>
            <TableCell isComputed>
              <CheckBadge value={values.floc_chk} min={30} max={40} suffix="min" />
            </TableCell>
            <TableCell isUnit><span className="text-xs italic">30–40</span></TableCell>
          </TableRow>
        </TableBody>
      </CalcTable>
    </div>
  );
};
