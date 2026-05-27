import React from 'react';
import { CalcTable, TableBody, TableRow, TableCell, StandardTableHead } from '../../Shared/Table';
import { ValueDisplay, SectionBadge } from '../../Shared/Values';

export const Section10 = ({ values }) => {
  return (
    <div id="s10" className="mb-6">
      <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
        <SectionBadge number="10" />
        <h2 className="text-2xl md:text-3xl font-semibold text-[#1F2937] dark:text-[#FFFFFF]">Chlorination</h2>
      </div>
      <CalcTable>
        <StandardTableHead />
        <TableBody>
          <TableRow>
            <TableCell isRowNum>1</TableCell>
            <TableCell isDesc>Chlorinator Rating</TableCell>
            <TableCell isComputed><ValueDisplay value={values.cl2_rate} isComputed /></TableCell>
            <TableCell isUnit>kg/hr</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>2</TableCell>
            <TableCell isDesc>Chlorine Requirement (1 month)</TableCell>
            <TableCell isComputed><ValueDisplay value={values.cl2_month} isComputed /></TableCell>
            <TableCell isUnit>kg</TableCell>
          </TableRow>
        </TableBody>
      </CalcTable>
    </div>
  );
};
