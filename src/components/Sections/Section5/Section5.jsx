import React from 'react';
import { CalcTable, TableBody, TableRow, TableCell, StandardTableHead } from '../../Shared/Table';
import { ValueDisplay, SectionBadge, CheckBadge } from '../../Shared/Values';

export const Section5 = ({ values }) => {
  return (
    <div id="s5" className="mb-6">
      <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
        <SectionBadge number="5" />
        <h2 className="text-2xl md:text-3xl font-semibold text-[#1F2937] dark:text-[#FFFFFF]">Flash Mixer</h2>
      </div>
      <CalcTable>
        <StandardTableHead />
        <TableBody>
          <TableRow>
            <TableCell isRowNum>1</TableCell>
            <TableCell isDesc>Design Discharge</TableCell>
            <TableCell isComputed><ValueDisplay value={values.fm_dd} isComputed /></TableCell>
            <TableCell isUnit>m³/sec</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>2</TableCell>
            <TableCell isDesc>Volumetric Capacity Required</TableCell>
            <TableCell isComputed><ValueDisplay value={values.fm_vol} isComputed /></TableCell>
            <TableCell isUnit>m³</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>3</TableCell>
            <TableCell isDesc>Area Required</TableCell>
            <TableCell isComputed><ValueDisplay value={values.fm_area_req} isComputed /></TableCell>
            <TableCell isUnit>m²</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>4</TableCell>
            <TableCell isDesc>Min. Diameter</TableCell>
            <TableCell isComputed><ValueDisplay value={values.fm_dia_min} isComputed /></TableCell>
            <TableCell isUnit>m</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>5</TableCell>
            <TableCell isDesc>H/D Ratio</TableCell>
            <TableCell isComputed><ValueDisplay value={values.fm_ratio} isComputed /></TableCell>
            <TableCell isUnit></TableCell>
          </TableRow>
          <TableRow isCheckRow>
            <TableCell isRowNum>✓</TableCell>
            <TableCell isDesc>Detention Period Check</TableCell>
            <TableCell isComputed>
              <CheckBadge value={values.fm_chk} min={30} max={9999} suffix="sec" />
            </TableCell>
            <TableCell isUnit><span className="text-xs italic">&gt; 30 sec</span></TableCell>
          </TableRow>
        </TableBody>
      </CalcTable>
    </div>
  );
};
