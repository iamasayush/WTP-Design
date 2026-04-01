import React, { useState } from 'react';

export const Sidebar = ({ onNavigate }) => {
  const [activeSection, setActiveSection] = useState('constants');

  const sections = [
    { id: 'constants', label: '⚙ Constants', num: null },
    { id: 's1', label: '1. Design Discharge', num: '1' },
    { id: 's2', label: '2. Aeration Fountain', num: '2' },
    { id: 's3', label: '3. Collecting Launder', num: '3' },
    { id: 's4', label: '4. Raw Water Channel', num: '4' },
    { id: 's5', label: '5. Flash Mixer', num: '5' },
    { id: 's6', label: '6. Clariflocculator', num: '6' },
    { id: 's61', label: '6.1 Inlet Pipe', num: '6.1' },
    { id: 's62', label: '6.2 Central Shaft', num: '6.2' },
    { id: 's63', label: '6.3 Flocculator', num: '6.3' },
    { id: 's64', label: '6.4 Clarifier', num: '6.4' },
    { id: 's7', label: '7. RG Filters', num: '7' },
    { id: 's71', label: '7.1 Air Scour', num: '7.1' },
    { id: 's8', label: '8. Wash Water Tank', num: '8' },
    { id: 's9', label: '9. Chemical House', num: '9' },
    { id: 's10', label: '10. Chlorination', num: '10' },
    { id: 's11', label: '11. Pure Water Sump', num: '11' },
    { id: 's12', label: '12. Cascade Aerator', num: '12' },
    { id: 's13', label: '13. Hydraulic Mixing Unit', num: '13' },
    { id: 's14', label: '14. Inlet Channel', num: '14' },
    { id: 's15', label: '15. Parshall Flume', num: '15' },
    { id: 's16', label: '16. Inlet Pipe to Clariflocculator', num: '16' },
    { id: 's17', label: '17. Port Holes in Central Shaft', num: '17' },
    { id: 's18', label: '18. Clariflocculator', num: '18' },
    { id: 's19', label: '19. Collection Launder', num: '19' }
  ];

  const handleClick = (id) => {
    setActiveSection(id);
    onNavigate(id);
  };

  return (
    <nav className="hidden md:flex w-72 lg:w-80 flex-shrink-0 bg-white dark:bg-[#16213E] border-r border-[#E5E7EB] dark:border-[#2D2D3D] transition-colors duration-300">
      <div className="w-full overflow-y-auto px-2 py-3 sticky top-16 h-[calc(100vh-64px)] flex flex-col">
        <div className="px-3 py-2 mb-2 text-lg md:text-xl font-semibold uppercase tracking-wider text-[#6B7280] dark:text-[#E0E0E0]">
          Sections
        </div>
        <div className="space-y-1 flex-1 overflow-y-auto">
          {sections.map(section => (
            <button
              key={section.id}
              onClick={() => handleClick(section.id)}
              className={`w-full text-left px-3 md:px-4 py-2 md:py-3 text-lg md:text-xl rounded-md transition-all duration-150 font-medium ${
                activeSection === section.id
                  ? 'border-l-4 bg-purple-50 dark:bg-[#0F2736] dark:bg-opacity-80 text-[#9333EA] dark:text-[#00D9FF] border-l-[#9333EA] dark:border-l-[#00D9FF]'
                  : 'border-l-2 border-l-transparent text-[#6B7280] dark:text-[#E0E0E0] hover:bg-gray-50 dark:hover:bg-[#1F3A52]'
              }`}
            >
              {section.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};
