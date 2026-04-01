import React from 'react';
import { CalcTable, TableBody, TableRow, TableCell, StandardTableHead } from '../../Shared/Table';
import { ValueDisplay, SectionBadge } from '../../Shared/Values';

export const Section71 = ({ values }) => {
  return (
    <div id="s71" className="mb-6">
      <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
        <SectionBadge number="7.1" />
        <h2 className="text-2xl md:text-3xl font-semibold text-[#1F2937] dark:text-[#FFFFFF]">Air Scour</h2>
      </div>
      <CalcTable>
        <StandardTableHead />
        <TableBody>
          <TableRow>
            <TableCell isRowNum>1</TableCell>
            <TableCell isDesc>Air Required for One Bed</TableCell>
            <TableCell isComputed><ValueDisplay value={values.air_req} isComputed /></TableCell>
            <TableCell isUnit>m³/min</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>2</TableCell>
            <TableCell isDesc>Min. Diameter of Air Pipe</TableCell>
            <TableCell isComputed><ValueDisplay value={values.air_dia_min} isComputed /></TableCell>
            <TableCell isUnit>m</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>3</TableCell>
            <TableCell isDesc>Blower Capacity @ 0.35 kg/m²</TableCell>
            <TableCell isComputed><ValueDisplay value={values.blower} isComputed /></TableCell>
            <TableCell isUnit>LPM</TableCell>
          </TableRow>
        </TableBody>
      </CalcTable>
    </div>
  );
};
