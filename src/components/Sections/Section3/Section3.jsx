import React from 'react';
import { CalcTable, TableBody, TableRow, TableCell, StandardTableHead } from '../../Shared/Table';
import { ValueDisplay, SectionBadge } from '../../Shared/Values';

export const Section3 = ({ values }) => {
  return (
    <div id="s3" className="mb-6">
      <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
        <SectionBadge number="3" />
        <h2 className="text-2xl md:text-3xl font-semibold text-[#1F2937] dark:text-[#FFFFFF]">Collecting Launder</h2>
      </div>
      <CalcTable>
        <StandardTableHead />
        <TableBody>
          <TableRow>
            <TableCell isRowNum>1</TableCell>
            <TableCell isDesc>Number of Branches</TableCell>
            <TableCell isComputed><ValueDisplay value={2} isComputed /></TableCell>
            <TableCell isUnit>nos</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>2</TableCell>
            <TableCell isDesc>Flow Per Branch</TableCell>
            <TableCell isComputed><ValueDisplay value={values.cl_bf} isComputed /></TableCell>
            <TableCell isUnit>m³/sec</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>3</TableCell>
            <TableCell isDesc>Flow Velocity (Standard)</TableCell>
            <TableCell isComputed><ValueDisplay value={values.cl_vel_provided} isComputed /></TableCell>
            <TableCell isUnit>m/sec</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>4</TableCell>
            <TableCell isDesc>Area Required</TableCell>
            <TableCell isComputed><ValueDisplay value={values.cl_area} isComputed /></TableCell>
            <TableCell isUnit>m²</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>5</TableCell>
            <TableCell isDesc>Channel Width (Standard)</TableCell>
            <TableCell isComputed><ValueDisplay value={values.cl_w} isComputed /></TableCell>
            <TableCell isUnit>m</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>6</TableCell>
            <TableCell isDesc>Depth</TableCell>
            <TableCell isComputed><ValueDisplay value={values.cl_depth} isComputed /></TableCell>
            <TableCell isUnit>m</TableCell>
          </TableRow>
        </TableBody>
      </CalcTable>
    </div>
  );
};
