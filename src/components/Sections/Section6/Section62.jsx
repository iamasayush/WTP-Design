import React from 'react';
import { CalcTable, TableBody, TableRow, TableCell, StandardTableHead } from '../../Shared/Table';
import { ValueDisplay, SectionBadge } from '../../Shared/Values';

export const Section62 = ({ values }) => {
  return (
    <div id="s62" className="mb-6">
      <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
        <SectionBadge number="6.2" />
        <h2 className="text-2xl md:text-3xl font-semibold text-[#1F2937] dark:text-[#FFFFFF]">Central Shaft</h2>
      </div>
      <CalcTable>
        <StandardTableHead />
        <TableBody>
          <TableRow>
            <TableCell isRowNum>1</TableCell>
            <TableCell isDesc>Velocity Through Shaft</TableCell>
            <TableCell isComputed><ValueDisplay value={values.cs_vel} isComputed /></TableCell>
            <TableCell isUnit>m/sec</TableCell>
          </TableRow>
        </TableBody>
      </CalcTable>
    </div>
  );
};
