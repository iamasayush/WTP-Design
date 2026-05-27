import React from 'react';
import { CalcTable, TableBody, TableRow, TableCell, StandardTableHead } from '../../Shared/Table';
import { ValueDisplay, SectionBadge } from '../../Shared/Values';

export const Section4 = ({ values }) => {
  return (
    <div id="s4" className="mb-6">
      <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
        <SectionBadge number="4" />
        <h2 className="text-2xl md:text-3xl font-semibold text-[#1F2937] dark:text-[#FFFFFF]">Raw Water Channel with Weir</h2>
      </div>
      <CalcTable>
        <StandardTableHead />
        <TableBody>
          <TableRow>
            <TableCell isRowNum>1</TableCell>
            <TableCell isDesc>Design Discharge (25% overload)</TableCell>
            <TableCell isComputed><ValueDisplay value={values.rw_dd} isComputed /></TableCell>
            <TableCell isUnit>m³/sec</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>2</TableCell>
            <TableCell isDesc>Static Water Depth</TableCell>
            <TableCell isComputed><ValueDisplay value={values.rw_swd} isComputed /></TableCell>
            <TableCell isUnit>m</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>3</TableCell>
            <TableCell isDesc>Head over Weir</TableCell>
            <TableCell isComputed><ValueDisplay value={values.rw_head} isComputed /></TableCell>
            <TableCell isUnit>m</TableCell>
          </TableRow>
        </TableBody>
      </CalcTable>
    </div>
  );
};
