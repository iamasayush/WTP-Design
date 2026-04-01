import React from 'react';
import { CalcTable, TableBody, TableRow, TableCell, StandardTableHead } from '../../Shared/Table';
import { ValueDisplay, SectionBadge } from '../../Shared/Values';

export const Section16 = ({ values }) => {
  return (
    <div id="s16" className="mb-6">
      <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
        <SectionBadge number="16" />
        <h2 className="text-2xl md:text-3xl font-semibold text-[#1F2937] dark:text-[#FFFFFF]">Inlet Pipe to Clariflocculator</h2>
      </div>
      <CalcTable>
        <StandardTableHead />
        <TableBody>
          <TableRow>
            <TableCell isRowNum>1</TableCell>
            <TableCell isDesc>Design Flow + 25% Overload</TableCell>
            <TableCell isComputed><ValueDisplay value={values.ip_flow_overload} isComputed /></TableCell>
            <TableCell isUnit>m³/sec</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>2</TableCell>
            <TableCell isDesc>Minimum Diameter of Pipe</TableCell>
            <TableCell isComputed><ValueDisplay value={values.ip_min_dia_pipe} isComputed /></TableCell>
            <TableCell isUnit>m</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>3</TableCell>
            <TableCell isDesc>Provided Diameter</TableCell>
            <TableCell isComputed><ValueDisplay value={values.ip_provided_dia} isComputed /></TableCell>
            <TableCell isUnit>m</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>4</TableCell>
            <TableCell isDesc>Velocity through Shaft</TableCell>
            <TableCell isComputed><ValueDisplay value={values.ip_vel_through_shaft} isComputed /></TableCell>
            <TableCell isUnit>m/sec</TableCell>
          </TableRow>
        </TableBody>
      </CalcTable>
    </div>
  );
};
