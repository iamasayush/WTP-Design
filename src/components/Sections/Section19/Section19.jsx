import React from 'react';
import { CalcTable, TableBody, TableRow, TableCell, StandardTableHead } from '../../Shared/Table';
import { ValueDisplay, SectionBadge } from '../../Shared/Values';

export const Section19 = ({ values }) => {
  return (
    <div id="s19" className="mb-6">
      <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
        <SectionBadge number="19" />
        <h2 className="text-2xl md:text-3xl font-semibold text-[#1F2937] dark:text-[#FFFFFF]">Collection Launder</h2>
      </div>
      <CalcTable>
        <StandardTableHead />
        <TableBody>
          <TableRow>
            <TableCell isRowNum>1</TableCell>
            <TableCell isDesc>Design Flow + 25% Overload</TableCell>
            <TableCell isComputed><ValueDisplay value={values.col_flow_overload} isComputed /></TableCell>
            <TableCell isUnit>m³/sec</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>2</TableCell>
            <TableCell isDesc>Branch Flow</TableCell>
            <TableCell isComputed><ValueDisplay value={values.col_branch_flow} isComputed /></TableCell>
            <TableCell isUnit>m³/sec</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>3</TableCell>
            <TableCell isDesc>Area of Launder</TableCell>
            <TableCell isComputed><ValueDisplay value={values.col_area_launder} isComputed /></TableCell>
            <TableCell isUnit>m²</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>4</TableCell>
            <TableCell isDesc>Depth of Flow</TableCell>
            <TableCell isComputed><ValueDisplay value={values.col_depth_of_flow} isComputed /></TableCell>
            <TableCell isUnit>m</TableCell>
          </TableRow>
        </TableBody>
      </CalcTable>
    </div>
  );
};
