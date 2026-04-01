import React from 'react';
import { CalcTable, TableBody, TableRow, TableCell, StandardTableHead } from '../../Shared/Table';
import { ValueDisplay, SectionBadge } from '../../Shared/Values';

export const Section14 = ({ values }) => {
  return (
    <div id="s14" className="mb-6">
      <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
        <SectionBadge number="14" />
        <h2 className="text-2xl md:text-3xl font-semibold text-[#1F2937] dark:text-[#FFFFFF]">Inlet Channel</h2>
      </div>
      <CalcTable>
        <StandardTableHead />
        <TableBody>
          <TableRow>
            <TableCell isRowNum>1</TableCell>
            <TableCell isDesc>Design Flow + 25% Overload</TableCell>
            <TableCell isComputed><ValueDisplay value={values.ic_flow_overload} isComputed /></TableCell>
            <TableCell isUnit>m³/sec</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>2</TableCell>
            <TableCell isDesc>Specific Water Depth (SWD)</TableCell>
            <TableCell isComputed><ValueDisplay value={values.ic_swd} isComputed /></TableCell>
            <TableCell isUnit>m</TableCell>
          </TableRow>
        </TableBody>
      </CalcTable>
    </div>
  );
};
