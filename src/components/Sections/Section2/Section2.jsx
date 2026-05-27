import React from 'react';
import { CalcTable, TableBody, TableRow, TableCell, StandardTableHead } from '../../Shared/Table';
import { ValueDisplay, SectionBadge } from '../../Shared/Values';

export const Section2 = ({ values }) => {
  return (
    <div id="s2" className="mb-6">
      <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
        <SectionBadge number="2" />
        <h2 className="text-2xl md:text-3xl font-semibold text-[#1F2937] dark:text-[#FFFFFF]">Aeration Fountain</h2>
      </div>
      <CalcTable>
        <StandardTableHead />
        <TableBody>
          <TableRow>
            <TableCell isRowNum>1</TableCell>
            <TableCell isDesc>Surface Area Reqd</TableCell>
            <TableCell isComputed><ValueDisplay value={values.aer_area} isComputed /></TableCell>
            <TableCell isUnit>m²</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>2</TableCell>
            <TableCell isDesc>Basin Diameter</TableCell>
            <TableCell isComputed><ValueDisplay value={values.aer_dia} isComputed /></TableCell>
            <TableCell isUnit>m</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>3</TableCell>
            <TableCell isDesc>Basin Area</TableCell>
            <TableCell isComputed><ValueDisplay value={values.aer_basin_area} isComputed /></TableCell>
            <TableCell isUnit>m²</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>4</TableCell>
            <TableCell isDesc>Shaft Diameter</TableCell>
            <TableCell isComputed><ValueDisplay value={values.aer_shaft_dia} isComputed /></TableCell>
            <TableCell isUnit>m</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>5</TableCell>
            <TableCell isDesc>Shaft Area</TableCell>
            <TableCell isComputed><ValueDisplay value={values.aer_shaft_area} isComputed /></TableCell>
            <TableCell isUnit>m²</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>6</TableCell>
            <TableCell isDesc>Total Area Available</TableCell>
            <TableCell isComputed><ValueDisplay value={values.aer_basin_area + values.aer_shaft_area} isComputed /></TableCell>
            <TableCell isUnit>m²</TableCell>
          </TableRow>
        </TableBody>
      </CalcTable>
    </div>
  );
};
