import React from 'react';
import { CalcTable, TableBody, TableRow, TableCell, StandardTableHead } from '../../Shared/Table';
import { ValueDisplay, SectionBadge } from '../../Shared/Values';

export const Section8 = ({ values }) => {
  return (
    <div id="s8" className="mb-6">
      <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
        <SectionBadge number="8" />
        <h2 className="text-2xl md:text-3xl font-semibold text-[#1F2937] dark:text-[#FFFFFF]">Wash Water Tank</h2>
      </div>
      <CalcTable>
        <StandardTableHead />
        <TableBody>
          <TableRow>
            <TableCell isRowNum>1</TableCell>
            <TableCell isDesc>Capacity for 10 min Wash</TableCell>
            <TableCell isComputed><ValueDisplay value={values.wt_cap} isComputed /></TableCell>
            <TableCell isUnit>m³</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>2</TableCell>
            <TableCell isDesc>5% Extra for Utilities</TableCell>
            <TableCell isComputed><ValueDisplay value={values.wt_extra} isComputed /></TableCell>
            <TableCell isUnit>m³</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>3</TableCell>
            <TableCell isDesc>Total Backwash Tank Capacity</TableCell>
            <TableCell isComputed><ValueDisplay value={values.wt_total} isComputed /></TableCell>
            <TableCell isUnit>m³</TableCell>
          </TableRow>
        </TableBody>
      </CalcTable>
    </div>
  );
};
