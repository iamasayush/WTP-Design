import { CalcTable, TableBody, TableRow, TableCell, StandardTableHead } from '../../Shared/Table';
import { ValueDisplay, SectionBadge } from '../../Shared/Values';

export const Section1 = ({ values }) => {
  return (
    <div id="s1" className="mb-10 fade-in">
      <div className="flex items-center gap-4 md:gap-6 mb-4 md:mb-6">
        <SectionBadge number="1" />
        <h2 className="text-3xl md:text-4xl font-extrabold text-[#9333EA] dark:text-[#00D9FF] drop-shadow-lg tracking-wide">
          <span className="text-2xl md:text-3xl font-semibold text-[#1F2937] dark:text-[#FFFFFF]">
            Design Discharge
          </span>
        </h2>
      </div>
      <div className="rounded-2xl shadow-xl bg-gradient-to-br from-purple-50 via-pink-50 to-amber-50 dark:from-slate-800 dark:via-slate-900 dark:to-slate-950 border-2 border-purple-200 dark:border-[#2D2D3D]">
        <CalcTable>
          <StandardTableHead />
          <TableBody>
            <TableRow>
              <TableCell isRowNum>1</TableCell>
              <TableCell isDesc>Design Discharge</TableCell>
              <TableCell isInput><ValueDisplay value={values.q_mld} isInput /></TableCell>
              <TableCell isUnit>MLD</TableCell>
            </TableRow>
            <TableRow>
              <TableCell isRowNum>2</TableCell>
              <TableCell isDesc>Operating Hours</TableCell>
              <TableCell isInput><ValueDisplay value={values.q_hrs} isInput /></TableCell>
              <TableCell isUnit>hrs</TableCell>
            </TableRow>
            <TableRow>
              <TableCell isRowNum>3</TableCell>
              <TableCell isDesc>Design Discharge @ Operating Hours</TableCell>
              <TableCell isComputed><ValueDisplay value={values.q_des_mld} isComputed /></TableCell>
              <TableCell isUnit>MLD</TableCell>
            </TableRow>
            <TableRow>
              <TableCell isRowNum>4</TableCell>
              <TableCell isDesc>Flow Rate</TableCell>
              <TableCell isComputed><ValueDisplay value={values.q_m3hr} isComputed /></TableCell>
              <TableCell isUnit>m³/hr</TableCell>
            </TableRow>
            <TableRow>
              <TableCell isRowNum>5</TableCell>
              <TableCell isDesc>Flow Rate</TableCell>
              <TableCell isComputed><ValueDisplay value={values.q_m3s} isComputed /></TableCell>
              <TableCell isUnit>m³/sec</TableCell>
            </TableRow>
            <TableRow>
              <TableCell isRowNum>6</TableCell>
              <TableCell isDesc>Flow + 5% Overload</TableCell>
              <TableCell isComputed><ValueDisplay value={values.q_plus5} isComputed /></TableCell>
              <TableCell isUnit>m³/sec</TableCell>
            </TableRow>
            <TableRow>
              <TableCell isRowNum>7</TableCell>
              <TableCell isDesc>Flow + 3% Overload</TableCell>
              <TableCell isComputed><ValueDisplay value={values.q_plus3} isComputed /></TableCell>
              <TableCell isUnit>m³/sec</TableCell>
            </TableRow>
            <TableRow>
              <TableCell isRowNum>8</TableCell>
              <TableCell isDesc>Flow + 25% Overload</TableCell>
              <TableCell isComputed><ValueDisplay value={values.q_plus25} isComputed /></TableCell>
              <TableCell isUnit>m³/sec</TableCell>
            </TableRow>
          </TableBody>
        </CalcTable>
      </div>
    </div>
  );
};
