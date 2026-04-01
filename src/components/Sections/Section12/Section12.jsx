import React from 'react';
import { CalcTable, TableBody, TableRow, TableCell, StandardTableHead } from '../../Shared/Table';
import { ValueDisplay, SectionBadge } from '../../Shared/Values';

export const Section12 = ({ values }) => {
  return (
    <div id="s12" className="mb-6">
      <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
        <SectionBadge number="12" />
        <h2 className="text-2xl md:text-3xl font-semibold text-[#1F2937] dark:text-[#FFFFFF]">Cascade Aerator</h2>
      </div>
      <CalcTable>
        <StandardTableHead />
        <TableBody>
          <TableRow>
            <TableCell isRowNum>1</TableCell>
            <TableCell isDesc>Flow Rate</TableCell>
            <TableCell isComputed><ValueDisplay value={values.cas_flow_m3hr} isComputed /></TableCell>
            <TableCell isUnit>m³/hr</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>2</TableCell>
            <TableCell isDesc>Flow Rate</TableCell>
            <TableCell isComputed><ValueDisplay value={values.cas_flow_m3s} isComputed /></TableCell>
            <TableCell isUnit>m³/sec</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>3</TableCell>
            <TableCell isDesc>Surface Area Required</TableCell>
            <TableCell isComputed><ValueDisplay value={values.cas_surface_area_req} isComputed /></TableCell>
            <TableCell isUnit>m²</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>4</TableCell>
            <TableCell isDesc>Area of Shaft</TableCell>
            <TableCell isComputed><ValueDisplay value={values.cas_area_of_shaft} isComputed /></TableCell>
            <TableCell isUnit>m²</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>5</TableCell>
            <TableCell isDesc>Total Surface Area</TableCell>
            <TableCell isComputed><ValueDisplay value={values.cas_total_surface_area} isComputed /></TableCell>
            <TableCell isUnit>m²</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>6</TableCell>
            <TableCell isDesc>Required Diameter</TableCell>
            <TableCell isComputed><ValueDisplay value={values.cas_required_dia} isComputed /></TableCell>
            <TableCell isUnit>m</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>7</TableCell>
            <TableCell isDesc>Provided Diameter</TableCell>
            <TableCell isComputed><ValueDisplay value={values.cas_provided_dia} isComputed /></TableCell>
            <TableCell isUnit>m</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>8</TableCell>
            <TableCell isDesc>Total Drop</TableCell>
            <TableCell isComputed><ValueDisplay value={values.cas_total_drop} isComputed /></TableCell>
            <TableCell isUnit>m</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>9</TableCell>
            <TableCell isDesc>Design Overload</TableCell>
            <TableCell isComputed><ValueDisplay value={values.cas_design_overload} isComputed /></TableCell>
            <TableCell isUnit>m³/sec</TableCell>
          </TableRow>
          <TableRow>
            <TableCell isRowNum>10</TableCell>
            <TableCell isDesc>Surface Loading Obtained</TableCell>
            <TableCell isComputed><ValueDisplay value={values.cas_surface_loading_obtained} isComputed /></TableCell>
            <TableCell isUnit>m²/m³/hr</TableCell>
          </TableRow>
        </TableBody>
      </CalcTable>
    </div>
  );
};
