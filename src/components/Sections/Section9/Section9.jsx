import React from 'react';
import { CalcTable, TableBody, TableRow, TableCell, StandardTableHead } from '../../Shared/Table';
import { ValueDisplay, SectionBadge } from '../../Shared/Values';

export const Section9 = ({ values }) => {
  return (
    <div id="s9" className="mb-6">
      <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
        <SectionBadge number="9" />
        <h2 className="text-2xl md:text-3xl font-semibold text-[#1F2937] dark:text-[#FFFFFF]">Chemical House</h2>
      </div>
      <CalcTable>
        <StandardTableHead />
        <TableBody>
          <TableRow>
            <TableCell isRowNum>1</TableCell>
            <TableCell isDesc>Alum Tank Capacity (8hr, 10%)</TableCell>
            <TableCell isComputed><ValueDisplay value={values.alum_tank} isComputed /></TableCell>
            <TableCell isUnit>m³</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>2</TableCell>
            <TableCell isDesc>Lime Tank Capacity (8hr, 5%)</TableCell>
            <TableCell isComputed><ValueDisplay value={values.lime_tank} isComputed /></TableCell>
            <TableCell isUnit>m³</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>3</TableCell>
            <TableCell isDesc>Alum Required per Day</TableCell>
            <TableCell isComputed><ValueDisplay value={values.alum_day} isComputed /></TableCell>
            <TableCell isUnit>kg</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>4</TableCell>
            <TableCell isDesc>Total Alum for 90 days</TableCell>
            <TableCell isComputed><ValueDisplay value={values.alum_90} isComputed /></TableCell>
            <TableCell isUnit>kg</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>5</TableCell>
            <TableCell isDesc>Storage Space for Alum</TableCell>
            <TableCell isComputed><ValueDisplay value={values.alum_store} isComputed /></TableCell>
            <TableCell isUnit>m²</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>6</TableCell>
            <TableCell isDesc>Lime Required per Day</TableCell>
            <TableCell isComputed><ValueDisplay value={values.lime_day} isComputed /></TableCell>
            <TableCell isUnit>kg</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>7</TableCell>
            <TableCell isDesc>Total Lime for 90 days</TableCell>
            <TableCell isComputed><ValueDisplay value={values.lime_90} isComputed /></TableCell>
            <TableCell isUnit>kg</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>8</TableCell>
            <TableCell isDesc>Storage Space for Lime</TableCell>
            <TableCell isComputed><ValueDisplay value={values.lime_store} isComputed /></TableCell>
            <TableCell isUnit>m²</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>9</TableCell>
            <TableCell isDesc>Total Chemical Store Area</TableCell>
            <TableCell isComputed><ValueDisplay value={values.ch_total} isComputed /></TableCell>
            <TableCell isUnit>m²</TableCell>
          </TableRow>
        </TableBody>
      </CalcTable>
    </div>
  );
};
