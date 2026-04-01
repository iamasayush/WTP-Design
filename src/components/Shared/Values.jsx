import React from 'react';

export const ValueDisplay = ({ value, isComputed = false, isInput = false }) => {
  if (value === null || isNaN(value) || !isFinite(value)) {
    return <span className="text-base md:text-lg text-[#9CA3AF] dark:text-[#9CA3AF]">–</span>;
  }
  
  const decimals = Math.abs(value) >= 100 ? 2 : Math.abs(value) >= 1 ? 3 : 6;
  const formatted = value.toFixed(decimals);
  
  const colorClass = isComputed 
    ? 'text-[#10B981] dark:text-[#39FF14] font-mono font-bold'
    : isInput
    ? 'text-[#9333EA] dark:text-[#00D9FF] font-mono font-bold'
    : 'text-[#1F2937] dark:text-[#FFFFFF] font-mono font-bold';
  
  return (
    <span className={colorClass}>
      {formatted}
    </span>
  );
};

export const CheckBadge = ({ value, min, max, suffix = '' }) => {
  if (value === null || isNaN(value)) {
    return <span className="text-base md:text-lg text-[#6B7280] dark:text-[#E0E0E0]">–</span>;
  }
  
  const isOk = value >= min && value <= max;
  const decimals = Math.abs(value) >= 100 ? 2 : Math.abs(value) >= 1 ? 3 : 6;
  
  return (
    <div className="flex items-center gap-2 md:gap-3">
      <span className="font-mono font-bold text-base md:text-lg text-[#1F2937] dark:text-[#FFFFFF]">
        {value.toFixed(decimals)} {suffix}
      </span>
      <span className={`px-3 py-1.5 text-base md:text-lg font-bold rounded-full shadow-md transition-all duration-200 whitespace-nowrap border-2 ${
        isOk 
          ? 'bg-green-50 dark:bg-green-900 dark:bg-opacity-20 text-[#10B981] dark:text-[#39FF14] border-[#10B981] dark:border-[#39FF14]'
          : 'bg-amber-50 dark:bg-amber-900 dark:bg-opacity-20 text-[#B45309] dark:text-[#FBBF24] border-[#D97706] dark:border-[#FCD34D]'
      }`}>
        {isOk ? '✓ OK' : '⚠ CHECK'}
      </span>
    </div>
  );
};

export const SectionBadge = ({ number }) => {
  return (
    <span className="
      inline-flex items-center justify-center
      w-12 h-12 md:w-14 md:h-14
      rounded-lg
      text-lg md:text-2xl font-bold
      shadow-lg
      transition-all duration-300
      hover:scale-110 hover:shadow-2xl
      border-2
      text-white
      bg-gradient-to-br from-[#9333EA] to-[#7B2CBF]
      dark:from-[#B500FF] dark:to-[#FF006E]
      border-[#7B2CBF] dark:border-[#FF006E]
    ">
      {number}
    </span>
  );
};

export const ConstantInput = ({ label, value, onChange, unit, step = 0.1 }) => {
  return (
    <div className="
      p-4 md:p-5
      border-r border-b
      last:border-r-0
      hover:opacity-90
      transition-colors duration-200
      cursor-pointer
      bg-white dark:bg-[#16213E]
      border-[#E5E7EB] dark:border-[#2D2D3D]
    ">
      <label className="
        text-base md:text-lg
        font-semibold
        mb-2 md:mb-3
        block
        leading-relaxed
        text-[#1F2937] dark:text-[#FFFFFF]
      ">
        {label}
      </label>
      <div className="flex items-center gap-2 md:gap-3">
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
          step={step}
          className="
            w-24 md:w-28
            px-3 py-2 md:py-3
            rounded-lg
            font-mono text-base md:text-lg
            font-bold
            focus:outline-none
            transition-all duration-200
            shadow-sm
            bg-purple-50 dark:bg-blue-950 dark:bg-opacity-30
            text-[#9333EA] dark:text-[#00D9FF]
            border-2 border-[#9333EA] dark:border-[#00D9FF]
            placeholder-[#9333EA] dark:placeholder-[#00D9FF]
          "
        />
        <span className="font-mono text-base md:text-lg font-semibold text-[#1F2937] dark:text-[#FFFFFF]">
          {unit}
        </span>
      </div>
    </div>
  );
};
