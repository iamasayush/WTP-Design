import React from 'react';
import { CalcTable, TableBody, TableRow, TableCell, StandardTableHead } from '../../Shared/Table';
import { ValueDisplay, SectionBadge, CheckBadge } from '../../Shared/Values';

export const Section64 = ({ values }) => {
  return (
    <div id="s64" className="mb-6">
      <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
        <SectionBadge number="6.4" />
        <h2 className="text-2xl md:text-3xl font-semibold text-[#1F2937] dark:text-[#FFFFFF]">Clarifier</h2>
      </div>
      <CalcTable>
        <StandardTableHead />
        <TableBody>
          <TableRow>
            <TableCell isRowNum>1</TableCell>
            <TableCell isDesc>Volume of Clarifier</TableCell>
            <TableCell isComputed><ValueDisplay value={Math.max(values.clr_vol, 0)} isComputed /></TableCell>
            <TableCell isUnit>m³</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>2</TableCell>
            <TableCell isDesc>Min. Inner Diameter</TableCell>
            <TableCell isComputed><ValueDisplay value={values.clr_dia_min} isComputed /></TableCell>
            <TableCell isUnit>m</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>3</TableCell>
            <TableCell isDesc>Surface Loading</TableCell>
            <TableCell isComputed><ValueDisplay value={values.clr_sl} isComputed /></TableCell>
            <TableCell isUnit>m³/day/m²</TableCell>
          </TableRow>
          <TableRow isCheckRow>
            <TableCell isRowNum>✓</TableCell>
            <TableCell isDesc>Detention Period Check</TableCell>
            <TableCell isComputed>
              <CheckBadge value={values.clr_chk} min={120} max={150} suffix="min" />
            </TableCell>
            <TableCell isUnit><span className="text-xs italic">120–150</span></TableCell>
          </TableRow>
          <TableRow isCheckRow>
            <TableCell isRowNum>✓</TableCell>
            <TableCell isDesc>Surface Loading Check</TableCell>
            <TableCell isComputed>
              <CheckBadge value={values.clr_sl_chk} min={0} max={40} suffix="m³/day/m²" />
            </TableCell>
            <TableCell isUnit><span className="text-xs italic">&lt; 30–40</span></TableCell>
          </TableRow>
        </TableBody>
      </CalcTable>
    </div>
  );
};
