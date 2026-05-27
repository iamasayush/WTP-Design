import React from 'react';
import { CalcTable, TableBody, TableRow, TableCell, StandardTableHead } from '../../Shared/Table';
import { ValueDisplay, SectionBadge } from '../../Shared/Values';

export const Section11 = ({ values }) => {
  return (
    <div id="s11" className="mb-6">
      <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
        <SectionBadge number="11" />
        <h2 className="text-2xl md:text-3xl font-semibold text-[#1F2937] dark:text-[#FFFFFF]">Pure Water Sump</h2>
      </div>
      <CalcTable>
        <StandardTableHead />
        <TableBody>
          <TableRow>
            <TableCell isRowNum>1</TableCell>
            <TableCell isDesc>Capacity Required</TableCell>
            <TableCell isComputed><ValueDisplay value={values.sump_cap} isComputed /></TableCell>
            <TableCell isUnit>m³</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>2</TableCell>
            <TableCell isDesc>Required Sump Diameter</TableCell>
            <TableCell isComputed><ValueDisplay value={values.sump_dia} isComputed /></TableCell>
            <TableCell isUnit>m</TableCell>
          </TableRow>
        </TableBody>
      </CalcTable>
    </div>
  );
};
