import React from 'react';

const defaultColumns = [
  { label: "S.No.", align: "left", width: "15%" },
  { label: "Description", align: "left", width: "50%" },
  { label: "Value", align: "right", width: "20%" },
  { label: "Unit", align: "right", width: "15%" },
];

// ✅ MAIN TABLE WRAPPER
export const CalcTable = ({ children }) => {
  return (
    <div
      className="
        w-full rounded-xl overflow-hidden
        shadow-lg dark:shadow-2xl hover:shadow-xl dark:hover:shadow-2xl
        transition-all duration-300
        bg-white dark:bg-[#1E293B]
        border border-[#E5E7EB] dark:border-[#334155]
      "
    >
      <table
        className="w-full border-collapse text-lg md:text-xl"
        style={{ tableLayout: 'fixed' }}
      >
        {children}
      </table>
    </div>
  );
};

// ✅ BASE HEAD
export const TableHead = ({ children }) => {
  return (
    <thead>
      <tr>{children}</tr>
    </thead>
  );
};

// ✅ STANDARD HEADER (REUSABLE)
export const StandardTableHead = () => {
  return (
    <TableHead>
      {defaultColumns.map((col, index) => (
        <TableHeader key={index} align={col.align} width={col.width}>
          {col.label}
        </TableHeader>
      ))}
    </TableHead>
  );
};

// ✅ HEADER CELL
export const TableHeader = ({ children, align = 'center', width = 'auto' }) => {
  const alignClass =
    align === 'left'
      ? 'text-left'
      : align === 'right'
      ? 'text-right'
      : 'text-center';

  return (
    <th
      className={`
        px-4 md:px-5 py-3 md:py-4
        text-base md:text-lg font-semibold text-white
        uppercase tracking-wide
        border-b border-[#7B2CBF] dark:border-[#00A8CC]
        bg-[#9333EA] dark:bg-[#00D9FF]
        ${alignClass}
      `}
    >
      {children}
    </th>
  );
};

// ✅ BODY
export const TableBody = ({ children }) => {
  return <tbody>{children}</tbody>;
};

// ✅ ROW
export const TableRow = ({ children, isCheckRow = false }) => {
  return (
    <tr
      className={`
        border-b border-[#E5E7EB] dark:border-[#2D2D3D]
        transition-colors duration-200
        hover:bg-opacity-75 dark:hover:bg-opacity-75
        ${isCheckRow ? 'bg-green-50 dark:bg-green-900 dark:bg-opacity-20' : 'bg-white dark:bg-[#16213E]'}
        hover:${isCheckRow ? 'bg-green-100 dark:bg-green-900 dark:bg-opacity-30' : 'bg-gray-50 dark:bg-[#1F3A52]'}
      `}
    >
      {children}
    </tr>
  );
};

// ✅ CELL
export const TableCell = ({
  children,
  isNumber = false,
  isComputed = false,
  isInput = false,
  isRowNum = false,
  isUnit = false,
  isDesc = false,
  width = 'auto',
}) => {
  let className = 'px-4 md:px-5 py-3 md:py-4 border-r border-[#E5E7EB] dark:border-[#2D2D3D] transition-colors duration-300 text-base md:text-lg ';
  let inlineStyles = { width };

  if (isRowNum) {
    className += 'font-mono font-bold text-[#6B7280] dark:text-[#E0E0E0] bg-[#F8FAFC] dark:bg-[#0F2736] dark:bg-opacity-50';
  } else if (isDesc) {
    className += 'font-semibold text-[#1F2937] dark:text-[#FFFFFF]';
  } else if (isNumber || isComputed || isInput) {
    className += 'font-mono font-bold text-right';

    if (isComputed) {
      className += ' text-[#10B981] dark:text-[#39FF14] bg-green-50 dark:bg-green-950 dark:bg-opacity-20';
    } else if (isInput) {
      className += ' text-[#9333EA] dark:text-[#00D9FF] bg-purple-50 dark:bg-blue-950 dark:bg-opacity-20';
    } else {
      className += ' text-[#1F2937] dark:text-[#FFFFFF]';
    }
  } else if (isUnit) {
    className += 'font-mono text-right text-[#6B7280] dark:text-[#E0E0E0]';
  } else {
    className += 'text-[#1F2937] dark:text-[#FFFFFF]';
  }

  return (
    <td 
      className={className}
      style={inlineStyles}
    >
      {children}
    </td>
  );
};
