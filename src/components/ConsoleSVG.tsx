import React from 'react';

interface ConsoleSVGProps {
  consoleId: string;
  className?: string;
  isBooted?: boolean;
}

export const ConsoleSVG: React.FC<ConsoleSVGProps> = ({ consoleId, className = 'w-64 h-64', isBooted = false }) => {
  // Common container with responsive aspect-ratio and custom SVG elements
  switch (consoleId) {
    case 'atari2600':
      return (
        <svg viewBox="0 0 200 120" className={`${className} drop-shadow-xl`} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Main Body */}
          <rect x="10" y="25" width="180" height="75" rx="4" fill="#292524" />
          {/* Ridged/vent top section */}
          <rect x="15" y="30" width="170" height="25" fill="#1C1917" />
          <line x1="20" y1="35" x2="180" y2="35" stroke="#100F0D" strokeWidth="1" />
          <line x1="20" y1="40" x2="180" y2="40" stroke="#100F0D" strokeWidth="1" />
          <line x1="20" y1="45" x2="180" y2="45" stroke="#100F0D" strokeWidth="1" />
          <line x1="20" y1="50" x2="180" y2="50" stroke="#100F0D" strokeWidth="1" />
          
          {/* Wood Panel Band */}
          <rect x="10" y="70" width="180" height="15" fill="#B45309" />
          <line x1="10" y1="73" x2="190" y2="73" stroke="#D97706" strokeWidth="1" />
          <line x1="10" y1="77" x2="190" y2="77" stroke="#92400E" strokeWidth="1" />

          {/* Metal console face board */}
          <rect x="35" y="55" width="130" height="20" rx="1" fill="#44403C" stroke="#292524" strokeWidth="1" />
          <rect x="75" y="52" width="50" height="8" rx="1" fill="#1C1917" /> {/* Cartridge slot */}
          
          {/* Switches */}
          {/* Power */}
          <circle cx="48" cy="65" r="3" fill="#A8A29E" />
          <rect x="47" y="58" width="2" height="6" rx="1" fill="#FBBF24" className="transition-all duration-300" style={{ transform: isBooted ? 'translateY(2px)' : 'translateY(0)' }} />
          
          {/* Select / Reset / Difficulty switches */}
          <circle cx="60" cy="65" r="2.5" fill="#A8A29E" />
          <circle cx="140" cy="65" r="2.5" fill="#A8A29E" />
          <circle cx="152" cy="65" r="2.5" fill="#A8A29E" />

          {/* Logo */}
          <text x="92" y="73" fill="#FBBF24" fontSize="5" fontFamily="monospace" fontWeight="bold" letterSpacing="1">ATARI</text>

          {/* Controller ports at bottom or back shadow */}
          <rect x="25" y="100" width="150" height="5" fill="#1C1917" rx="1" />
        </svg>
      );

    case 'nes':
      return (
        <svg viewBox="0 0 200 120" className={`${className} drop-shadow-xl`} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Chassis shadow & lower dark grey section */}
          <rect x="10" y="60" width="180" height="40" rx="3" fill="#4B5563" />
          {/* Main light grey top section */}
          <rect x="10" y="20" width="180" height="42" rx="3" fill="#E5E7EB" />
          
          {/* Left dark grey stripe inset */}
          <rect x="10" y="20" width="45" height="42" fill="#9CA3AF" />
          {/* Black horizontal stripe */}
          <rect x="55" y="38" width="135" height="10" fill="#111827" />

          {/* Red Nintendo Entertainment System text */}
          <text x="60" y="45" fill="#EF4444" fontSize="4.5" fontWeight="bold" fontFamily="sans-serif" letterSpacing="0.3">Nintendo</text>
          
          {/* Cartridge loader door seam */}
          <line x1="55" y1="20" x2="55" y2="38" stroke="#9CA3AF" strokeWidth="1" />
          <line x1="165" y1="20" x2="165" y2="38" stroke="#9CA3AF" strokeWidth="1" />
          <line x1="55" y1="38" x2="165" y2="38" stroke="#9CA3AF" strokeWidth="1" />

          {/* Controller Ports on bottom half */}
          <rect x="30" y="72" width="18" height="12" rx="1" fill="#1F2937" />
          <circle cx="35" cy="78" r="1.5" fill="#9CA3AF" />
          <circle cx="43" cy="78" r="1.5" fill="#9CA3AF" />
          
          <rect x="60" y="72" width="18" height="12" rx="1" fill="#1F2937" />
          <circle cx="65" cy="78" r="1.5" fill="#9CA3AF" />
          <circle cx="73" cy="78" r="1.5" fill="#9CA3AF" />

          {/* Power / Reset Button plate on right */}
          <rect x="130" y="68" width="45" height="20" rx="1" fill="#D1D5DB" stroke="#9CA3AF" strokeWidth="1" />
          
          {/* Power Button */}
          <rect x="136" y="74" width="10" height="8" rx="0.5" fill={isBooted ? '#1F2937' : '#9CA3AF'} className="transition-colors duration-300" stroke="#111827" strokeWidth="0.5" />
          <text x="136" y="71" fill="#111827" fontSize="3" fontFamily="sans-serif">POWER</text>
          {/* Power LED */}
          <circle cx="151" cy="78" r="1.2" fill={isBooted ? '#EF4444' : '#111827'} className="transition-all duration-300" style={{ filter: isBooted ? 'drop-shadow(0 0 2px #ff0000)' : 'none' }} />

          {/* Reset Button */}
          <rect x="158" y="74" width="10" height="8" rx="0.5" fill="#9CA3AF" stroke="#111827" strokeWidth="0.5" />
          <text x="158" y="71" fill="#111827" fontSize="3" fontFamily="sans-serif">RESET</text>
        </svg>
      );

    case 'genesis':
      return (
        <svg viewBox="0 0 200 120" className={`${className} drop-shadow-xl`} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Main matte black box */}
          <rect x="10" y="20" width="180" height="80" rx="8" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
          
          {/* Iconic circular middle raised area */}
          <circle cx="100" cy="55" r="34" fill="#0F172A" stroke="#334155" strokeWidth="1" />
          
          {/* 16-BIT high contrast text */}
          <circle cx="100" cy="55" r="28" fill="#1E293B" />
          <text x="100" y="45" fill="#94A3B8" fontSize="6.5" fontFamily="sans-serif" fontWeight="900" textAnchor="middle">16-BIT</text>

          {/* Cartridge slot */}
          <rect x="65" y="52" width="70" height="10" rx="5" fill="#020617" />
          <line x1="70" y1="57" x2="130" y2="57" stroke="#1E293B" strokeWidth="1" />

          {/* Sega Genesis badge */}
          <rect x="75" y="75" width="50" height="10" rx="1" fill="#0F172A" />
          <text x="100" y="82" fill="#3B82F6" fontSize="5" fontFamily="monospace" fontWeight="bold" textAnchor="middle" letterSpacing="0.5">SEGA</text>

          {/* Power Slider (Left) */}
          <rect x="25" y="45" width="12" height="22" rx="2" fill="#0F172A" />
          <rect x="27" y={isBooted ? '47' : '57'} width="8" height="8" rx="1" fill={isBooted ? '#EF4444' : '#64748B'} className="transition-all duration-300" />
          <text x="31" y="40" fill="#94A3B8" fontSize="3" textAnchor="middle">ON</text>

          {/* Power LED Indicator */}
          <circle cx="43" cy="55" r="1.5" fill={isBooted ? '#EF4444' : '#1E293B'} className="transition-all duration-300" style={{ filter: isBooted ? 'drop-shadow(0 0 2px #ff0000)' : 'none' }} />

          {/* Reset Button (Right) */}
          <circle cx="165" cy="55" r="6" fill="#2563EB" stroke="#1D4ED8" strokeWidth="1" />
          <text x="165" y="65" fill="#94A3B8" fontSize="3" textAnchor="middle">RESET</text>

          {/* Volume Slider */}
          <rect x="25" y="78" width="16" height="6" rx="1" fill="#0F172A" />
          <rect x="30" y="77" width="3" height="8" rx="0.5" fill="#64748B" />

          {/* Controller ports */}
          <rect x="45" y="92" width="18" height="8" rx="1" fill="#0F172A" />
          <rect x="137" y="92" width="18" height="8" rx="1" fill="#0F172A" />
        </svg>
      );

    case 'snes':
      return (
        <svg viewBox="0 0 200 120" className={`${className} drop-shadow-xl`} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Main curved light grey box */}
          <rect x="15" y="20" width="170" height="80" rx="12" fill="#D1D5DB" stroke="#9CA3AF" strokeWidth="2" />
          
          {/* Dark grey center inset panel */}
          <rect x="35" y="28" width="130" height="52" rx="8" fill="#9CA3AF" />

          {/* Cartridge Slot in center */}
          <rect x="45" y="38" width="110" height="15" rx="2" fill="#374151" />
          <rect x="50" y="42" width="100" height="4" fill="#1F2937" />

          {/* EJECT button */}
          <rect x="90" y="58" width="20" height="12" rx="2" fill="#D1D5DB" stroke="#9CA3AF" strokeWidth="1" />
          <text x="100" y="66" fill="#4B5563" fontSize="4.5" textAnchor="middle" fontWeight="bold">EJECT</text>

          {/* Power Switch (Left side) */}
          <rect x="25" y="35" width="12" height="24" rx="2" fill="#4B5563" />
          <rect x="27" y={isBooted ? '37' : '47'} width="8" height="10" rx="1" fill="#7C3AED" className="transition-all duration-300" />
          <text x="31" y="31" fill="#4B5563" fontSize="3" textAnchor="middle">POWER</text>

          {/* Power LED Indicator */}
          <circle cx="31" cy="68" r="1.5" fill={isBooted ? '#EF4444' : '#374151'} className="transition-colors duration-300" />

          {/* Reset Switch (Right side) */}
          <rect x="163" y="35" width="12" height="24" rx="2" fill="#4B5563" />
          <rect x="165" y="47" width="8" height="10" rx="1" fill="#7C3AED" />
          <text x="169" y="31" fill="#4B5563" fontSize="3" textAnchor="middle">RESET</text>

          {/* Controller ports */}
          <rect x="45" y="85" width="45" height="12" rx="4" fill="#9CA3AF" stroke="#6B7280" strokeWidth="1" />
          <circle cx="55" cy="91" r="2.5" fill="#374151" />
          <circle cx="65" cy="91" r="2.5" fill="#374151" />
          <circle cx="75" cy="91" r="2.5" fill="#374151" />

          <rect x="110" y="85" width="45" height="12" rx="4" fill="#9CA3AF" stroke="#6B7280" strokeWidth="1" />
          <circle cx="120" cy="91" r="2.5" fill="#374151" />
          <circle cx="130" cy="91" r="2.5" fill="#374151" />
          <circle cx="140" cy="91" r="2.5" fill="#374151" />
        </svg>
      );

    case 'ps1':
      return (
        <svg viewBox="0 0 200 120" className={`${className} drop-shadow-xl`} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Main light gray-purple chassis */}
          <rect x="15" y="20" width="170" height="80" rx="10" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="1.5" />
          
          {/* Large circular CD disc lid in center */}
          <circle cx="100" cy="58" r="32" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="1.5" />
          <circle cx="100" cy="58" r="26" fill="#94A3B8" opacity="0.3" />
          
          {/* CD drive spindle details */}
          <circle cx="100" cy="58" r="8" fill="#475569" />

          {/* POWER button (Left) */}
          <circle cx="34" cy="40" r="9" fill="#94A3B8" stroke="#64748B" strokeWidth="1" />
          <circle cx="34" cy="40" r="6" fill={isBooted ? '#1E293B' : '#CBD5E1'} className="transition-all duration-300" />
          <text x="34" y="54" fill="#475569" fontSize="3.5" textAnchor="middle" fontWeight="bold">POWER</text>
          
          {/* Green power LED next to button */}
          <circle cx="47" cy="40" r="1" fill={isBooted ? '#22C55E' : '#475569'} className="transition-all duration-300" style={{ filter: isBooted ? 'drop-shadow(0 0 1px #22c55e)' : 'none' }} />

          {/* OPEN button (Right) */}
          <circle cx="166" cy="40" r="9" fill="#94A3B8" stroke="#64748B" strokeWidth="1" />
          <circle cx="166" cy="40" r="6" fill="#CBD5E1" />
          <text x="166" y="54" fill="#475569" fontSize="3.5" textAnchor="middle" fontWeight="bold">OPEN</text>

          {/* Controller and Memory Card Slots at bottom */}
          <rect x="35" y="80" width="60" height="15" rx="2" fill="#94A3B8" />
          <rect x="40" y="82" width="20" height="3" rx="0.5" fill="#475569" /> {/* Slot 1 MC */}
          <rect x="40" y="88" width="20" height="5" rx="1" fill="#1E293B" /> {/* Port 1 */}

          <rect x="105" y="80" width="60" height="15" rx="2" fill="#94A3B8" />
          <rect x="110" y="82" width="20" height="3" rx="0.5" fill="#475569" /> {/* Slot 2 MC */}
          <rect x="110" y="88" width="20" height="5" rx="1" fill="#1E293B" /> {/* Port 2 */}

          {/* Sony branding */}
          <text x="35" y="32" fill="#334155" fontSize="4.5" fontWeight="bold" fontFamily="sans-serif">SONY</text>
          <text x="135" y="32" fill="#334155" fontSize="4" fontFamily="sans-serif">PlayStation</text>
        </svg>
      );

    case 'n64':
      return (
        <svg viewBox="0 0 200 120" className={`${className} drop-shadow-xl`} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Curved dark grey charcoal chassis */}
          <path d="M 15,40 Q 15,22 40,22 L 160,22 Q 185,22 185,40 L 185,95 Q 185,100 175,100 L 25,100 Q 15,100 15,95 Z" fill="#334155" stroke="#1E293B" strokeWidth="2" />
          
          {/* Cartridge slot bump */}
          <path d="M 45,22 L 155,22 L 145,34 L 55,34 Z" fill="#1E293B" />
          <rect x="65" y="24" width="70" height="5" rx="1" fill="#0F172A" />

          {/* Power Switch (Left) */}
          <rect x="30" y="35" width="12" height="16" rx="2" fill="#1E293B" />
          <rect x="32" y={isBooted ? '36' : '44'} width="8" height="6" rx="1" fill="#0F172A" className="transition-all duration-300" />
          <text x="36" y="55" fill="#94A3B8" fontSize="3" textAnchor="middle">POWER</text>

          {/* Red Indicator LED in center of front */}
          <polygon points="100,60 98,64 102,64" fill={isBooted ? '#EF4444' : '#1E293B'} className="transition-all duration-300" style={{ filter: isBooted ? 'drop-shadow(0 0 2px #ff0000)' : 'none' }} />

          {/* Reset Switch (Right) */}
          <circle cx="165" cy="42" r="5" fill="#64748B" stroke="#1E293B" />
          <text x="165" y="52" fill="#94A3B8" fontSize="3" textAnchor="middle">RESET</text>

          {/* Controller ports on the front face */}
          <rect x="25" y="70" width="150" height="20" rx="3" fill="#1E293B" />
          
          {/* Port 1, 2, 3, 4 */}
          <circle cx="40" cy="80" r="4.5" fill="#475569" stroke="#64748B" strokeWidth="0.5" />
          <circle cx="40" cy="80" r="2.5" fill="#0F172A" />
          
          <circle cx="80" cy="80" r="4.5" fill="#475569" stroke="#64748B" strokeWidth="0.5" />
          <circle cx="80" cy="80" r="2.5" fill="#0F172A" />

          <circle cx="120" cy="80" r="4.5" fill="#475569" stroke="#64748B" strokeWidth="0.5" />
          <circle cx="120" cy="80" r="2.5" fill="#0F172A" />

          <circle cx="160" cy="80" r="4.5" fill="#475569" stroke="#64748B" strokeWidth="0.5" />
          <circle cx="160" cy="80" r="2.5" fill="#0F172A" />

          {/* 3D red-blue-yellow logo icon */}
          <g transform="translate(93, 38)">
            <rect x="0" y="0" width="14" height="14" rx="2" fill="#0F172A" />
            <text x="7" y="10" fill="#EF4444" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">N</text>
          </g>
        </svg>
      );

    case 'ps2':
      return (
        <svg viewBox="0 0 200 120" className={`${className} drop-shadow-xl`} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Vertical Monolith base stand */}
          <rect x="85" y="95" width="30" height="15" rx="1" fill="#1E3A8A" opacity="0.4" />
          {/* Monolithic stacked grid chassis */}
          <rect x="65" y="15" width="70" height="85" rx="2" fill="#090D16" stroke="#1E293B" strokeWidth="1" />
          
          {/* Horizontal structural ridges */}
          <line x1="65" y1="25" x2="135" y2="25" stroke="#1E293B" strokeWidth="1" />
          <line x1="65" y1="35" x2="135" y2="35" stroke="#1E293B" strokeWidth="1" />
          <line x1="65" y1="45" x2="135" y2="45" stroke="#1E293B" strokeWidth="1" />
          <line x1="65" y1="55" x2="135" y2="55" stroke="#1E293B" strokeWidth="1" />
          <line x1="65" y1="65" x2="135" y2="65" stroke="#1E293B" strokeWidth="1" />
          <line x1="65" y1="75" x2="135" y2="75" stroke="#1E293B" strokeWidth="1" />
          <line x1="65" y1="85" x2="135" y2="85" stroke="#1E293B" strokeWidth="1" />

          {/* Blue PlayStation 2 text vertically aligned or nicely styled */}
          <text x="100" y="55" fill="#2563EB" fontSize="10" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle" transform="rotate(-90 100 55)" style={{ letterSpacing: '2px', filter: isBooted ? 'drop-shadow(0 0 4px #2563eb)' : 'none' }}>PS2</text>

          {/* Disc Tray details */}
          <rect x="75" y="27" width="50" height="5" fill="#1E293B" rx="0.5" />
          
          {/* Power and Open buttons */}
          <rect x="127" y="21" width="5" height="3" rx="0.5" fill="#FBBF24" /> {/* Reset button */}
          <rect x="127" y="28" width="5" height="3" rx="0.5" fill="#3B82F6" /> {/* Eject button */}
          
          {/* Status LEDs */}
          <circle cx="124" cy="22.5" r="0.7" fill={isBooted ? '#EF4444' : '#111827'} className="transition-colors duration-300" />
          <circle cx="124" cy="29.5" r="0.7" fill={isBooted ? '#10B981' : '#111827'} className="transition-colors duration-300" />

          {/* Controller ports */}
          <rect x="75" y="68" width="22" height="6" rx="1" fill="#111827" />
          <rect x="103" y="68" width="22" height="6" rx="1" fill="#111827" />
          <rect x="75" y="76" width="22" height="4" rx="0.5" fill="#1F2937" /> {/* Memory Card slot */}
          <rect x="103" y="76" width="22" height="4" rx="0.5" fill="#1F2937" />
        </svg>
      );

    case 'gamecube':
      return (
        <svg viewBox="0 0 200 120" className={`${className} drop-shadow-xl`} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Main isometric/flat front purple cube */}
          <rect x="40" y="20" width="120" height="85" rx="15" fill="#4F46E5" stroke="#312E81" strokeWidth="2.5" />
          
          {/* Front controller circle layout panel */}
          <rect x="52" y="42" width="96" height="48" rx="8" fill="#9CA3AF" stroke="#4F46E5" strokeWidth="2" />

          {/* 4 circular controller ports */}
          {/* Port 1 */}
          <circle cx="68" cy="54" r="6" fill="#4B5563" />
          <circle cx="68" cy="54" r="3" fill="#1F2937" />
          
          {/* Port 2 */}
          <circle cx="90" cy="54" r="6" fill="#4B5563" />
          <circle cx="90" cy="54" r="3" fill="#1F2937" />

          {/* Port 3 */}
          <circle cx="112" cy="54" r="6" fill="#4B5563" />
          <circle cx="112" cy="54" r="3" fill="#1F2937" />

          {/* Port 4 */}
          <circle cx="134" cy="54" r="6" fill="#4B5563" />
          <circle cx="134" cy="54" r="3" fill="#1F2937" />

          {/* Memory card slots under controller ports */}
          <rect x="70" y="72" width="20" height="5" rx="1" fill="#1F2937" />
          <rect x="110" y="72" width="20" height="5" rx="1" fill="#1F2937" />

          {/* Nintendo GameCube logo circular print on top edge */}
          <circle cx="100" cy="30" r="5" fill="#1F2937" />
          <circle cx="100" cy="30" r="3.5" fill="#4F46E5" />

          {/* Power LED on top */}
          <circle cx="100" cy="12" r="1.5" fill={isBooted ? '#F59E0B' : '#1F2937'} className="transition-all duration-300" style={{ filter: isBooted ? 'drop-shadow(0 0 2px #f59e0b)' : 'none' }} />
          
          {/* Eject / Power buttons showing on the top rounded curve */}
          <rect x="48" y="14" width="15" height="4" rx="1" fill="#1F2937" />
          <rect x="137" y="14" width="15" height="4" rx="1" fill="#1F2937" />
        </svg>
      );

    case 'xbox':
      return (
        <svg viewBox="0 0 200 120" className={`${className} drop-shadow-xl`} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Big heavy black chassis with aggressive ridges */}
          <rect x="15" y="20" width="170" height="80" rx="8" fill="#18181B" stroke="#09090B" strokeWidth="2" />
          
          {/* X shaped grooves on the top plate */}
          <line x1="25" y1="25" x2="175" y2="95" stroke="#09090B" strokeWidth="3" opacity="0.6" />
          <line x1="175" y1="25" x2="25" y2="95" stroke="#09090B" strokeWidth="3" opacity="0.6" />

          {/* Giant glowing green central circular jewel */}
          <circle cx="100" cy="55" r="22" fill="#09090B" stroke="#10B981" strokeWidth="1" />
          <circle cx="100" cy="55" r="17" fill={isBooted ? '#10B981' : '#047857'} className="transition-all duration-300" style={{ filter: isBooted ? 'drop-shadow(0 0 6px #10b981)' : 'none' }} />
          <text x="100" y="59" fill="#09090B" fontSize="10" fontWeight="900" fontFamily="sans-serif" textAnchor="middle" fontStyle="italic">X</text>

          {/* Front silver controller plates */}
          <rect x="35" y="78" width="40" height="15" rx="2" fill="#27272A" />
          <circle cx="47" cy="85" r="3.5" fill="#18181B" />
          <circle cx="63" cy="85" r="3.5" fill="#18181B" />

          <rect x="125" y="78" width="40" height="15" rx="2" fill="#27272A" />
          <circle cx="137" cy="85" r="3.5" fill="#18181B" />
          <circle cx="153" cy="85" r="3.5" fill="#18181B" />

          {/* Disc Tray on front face */}
          <rect x="65" y="32" width="70" height="6" fill="#27272A" rx="1" stroke="#09090B" />
          <text x="100" y="36.5" fill="#52525B" fontSize="4.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">XBOX</text>

          {/* Small power buttons */}
          <circle cx="100" cy="92" r="2.5" fill="#27272A" />
          {/* Ring of power LED */}
          <circle cx="100" cy="92" r="1" fill={isBooted ? '#10B981' : '#52525B'} className="transition-colors duration-300" />
        </svg>
      );

    case 'wii':
      return (
        <svg viewBox="0 0 200 120" className={`${className} drop-shadow-xl`} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Angled vertical stand base */}
          <polygon points="65,110 135,110 145,95 55,95" fill="#D1D5DB" stroke="#9CA3AF" />
          
          {/* White elegant vertical main console */}
          <polygon points="75,20 125,12 125,95 75,95" fill="#F9FAFB" stroke="#E5E7EB" strokeWidth="1" />
          
          {/* Blue LED Slot drive glow */}
          <polygon points="98,28 102,27.5 102,80 98,80" fill={isBooted ? '#0EA5E9' : '#1F2937'} className="transition-all duration-300" style={{ filter: isBooted ? 'drop-shadow(0 0 3px #0ea5e9)' : 'none' }} />
          
          {/* Small details on the face */}
          {/* Power button */}
          <circle cx="85" cy="28" r="2.5" fill="#9CA3AF" />
          <circle cx="85" cy="28" r="1" fill={isBooted ? '#10B981' : '#EF4444'} className="transition-colors duration-300" />
          
          {/* SD slot flap or button */}
          <rect x="83" y="45" width="4" height="15" fill="#D1D5DB" rx="0.5" />

          {/* Red/Blue logo stamp */}
          <text x="105" y="90" fill="#9CA3AF" fontSize="6.5" fontWeight="bold" fontFamily="sans-serif">Wii</text>
        </svg>
      );

    case 'xbox360':
      return (
        <svg viewBox="0 0 200 120" className={`${className} drop-shadow-xl`} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Concave white towers */}
          <path d="M 80,15 C 83,40 83,80 80,105 L 120,105 C 117,80 117,40 120,15 Z" fill="#F3F4F6" stroke="#D1D5DB" strokeWidth="1.5" />
          
          {/* Silver disc tray */}
          <path d="M 83,38 C 84,45 84,55 83,62 L 117,62 C 116,55 116,45 117,38 Z" fill="#9CA3AF" />
          <text x="100" y="52" fill="#E5E7EB" fontSize="4" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">XBOX 360</text>

          {/* Ring of Light Power Button */}
          <circle cx="100" cy="85" r="10" fill="#E5E7EB" stroke="#D1D5DB" strokeWidth="1" />
          <circle cx="100" cy="85" r="7" fill="#1F2937" />
          {/* Glowing Green Quadrants (Ring of Light) */}
          <circle cx="100" cy="85" r="4.5" fill="none" stroke={isBooted ? '#22C55E' : '#374151'} strokeWidth="1.5" strokeDasharray="3 1" className="transition-all duration-300" />
          <circle cx="100" cy="85" r="1.5" fill="#D1D5DB" />

          {/* Memory slot ports and USB flap */}
          <rect x="91" y="98" width="18" height="3" rx="0.5" fill="#D1D5DB" />
        </svg>
      );

    case 'ps3':
      return (
        <svg viewBox="0 0 200 120" className={`${className} drop-shadow-xl`} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Curved gloss black body */}
          <path d="M 25,25 Q 100,15 175,25 L 175,90 Q 100,85 25,90 Z" fill="#18181B" stroke="#27272A" strokeWidth="1.5" />
          
          {/* Chrome strip on top ridge */}
          <path d="M 25,32 Q 100,22 175,32" stroke="#94A3B8" strokeWidth="1.5" fill="none" />

          {/* PlayStation 3 Spider-Man font lettering */}
          <text x="100" y="52" fill="#E2E8F0" fontSize="5" fontFamily="sans-serif" fontWeight="900" textAnchor="middle" letterSpacing="2.5" style={{ opacity: 0.8 }}>PLAYSTATION 3</text>

          {/* Blue disc load indicator and Red/Green status */}
          <circle cx="155" cy="78" r="1.5" fill={isBooted ? '#00E5FF' : '#18181B'} className="transition-all duration-300" />
          <circle cx="165" cy="78" r="1.5" fill={isBooted ? '#00FF66' : '#EF4444'} className="transition-all duration-300" />

          {/* Front loader slot */}
          <path d="M 45,62 Q 100,56 155,62" stroke="#111827" strokeWidth="2.5" fill="none" />

          {/* USB ports and design bevel at bottom */}
          <rect x="40" y="80" width="8" height="3" rx="0.5" fill="#27272A" />
          <rect x="52" y="80" width="8" height="3" rx="0.5" fill="#27272A" />
        </svg>
      );

    case 'switch':
      return (
        <svg viewBox="0 0 200 120" className={`${className} drop-shadow-xl`} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Grey center bezel */}
          <rect x="45" y="25" width="110" height="70" rx="6" fill="#1F2937" stroke="#111827" strokeWidth="2.5" />
          {/* Screen area */}
          <rect x="52" y="30" width="96" height="60" rx="2" fill={isBooted ? '#020617' : '#111827'} className="transition-colors duration-500" />
          
          {/* Switch wallpaper mock if booted */}
          {isBooted && (
            <g>
              <rect x="52" y="30" width="96" height="60" fill="#EF4444" opacity="0.15" />
              <text x="100" y="62" fill="#EF4444" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">NINTENDO</text>
              <text x="100" y="70" fill="#06B6D4" fontSize="6.5" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">SWITCH</text>
              <circle cx="100" cy="45" r="6" fill="none" stroke="#EF4444" strokeWidth="1.5" />
              <path d="M 97,45 C 97,42 103,42 103,45" stroke="#EF4444" strokeWidth="1.5" fill="none" />
            </g>
          )}

          {/* Left Joy-Con (Neon Blue) */}
          <path d="M 23,37 C 23,29 45,25 45,25 L 45,95 C 45,95 23,91 23,83 Z" fill="#06B6D4" stroke="#0891B2" strokeWidth="1.5" />
          {/* Analog stick */}
          <circle cx="34" cy="42" r="5" fill="#1F2937" stroke="#111827" strokeWidth="1" />
          <circle cx="34" cy="42" r="3.5" fill="#374151" />
          {/* D-Pad Buttons */}
          <circle cx="34" cy="58" r="2" fill="#1F2937" />
          <circle cx="29" cy="63" r="2" fill="#1F2937" />
          <circle cx="39" cy="63" r="2" fill="#1F2937" />
          <circle cx="34" cy="68" r="2" fill="#1F2937" />
          {/* Minus Button */}
          <rect x="37" y="30" width="4" height="1.5" fill="#1F2937" />

          {/* Right Joy-Con (Neon Red) */}
          <path d="M 177,37 C 177,29 155,25 155,25 L 155,95 C 155,95 177,91 177,83 Z" fill="#EF4444" stroke="#DC2626" strokeWidth="1.5" />
          {/* ABXY buttons */}
          <circle cx="166" cy="42" r="2" fill="#1F2937" />
          <circle cx="161" cy="47" r="2" fill="#1F2937" />
          <circle cx="171" cy="47" r="2" fill="#1F2937" />
          <circle cx="166" cy="52" r="2" fill="#1F2937" />
          {/* Analog stick */}
          <circle cx="166" cy="66" r="5" fill="#1F2937" stroke="#111827" strokeWidth="1" />
          <circle cx="166" cy="66" r="3.5" fill="#374151" />
          {/* Plus Button */}
          <path d="M 160,30 L 164,30 M 162,28 L 162,32" stroke="#1F2937" strokeWidth="1.5" />
        </svg>
      );

    case 'ps5':
      return (
        <svg viewBox="0 0 200 120" className={`${className} drop-shadow-xl`} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Blue Neon interior backlight curve */}
          <path d="M 85,25 C 93,45 93,75 85,95 L 115,95 C 107,75 107,45 115,25 Z" fill="#1E1B4B" />
          {/* Neon side light lines */}
          <path d="M 86,25 C 94,45 94,75 86,95" stroke={isBooted ? '#38BDF8' : '#312E81'} strokeWidth="1.5" className="transition-all duration-300" style={{ filter: isBooted ? 'drop-shadow(0 0 3px #38bdf8)' : 'none' }} />
          <path d="M 114,25 C 106,45 106,75 114,95" stroke={isBooted ? '#38BDF8' : '#312E81'} strokeWidth="1.5" className="transition-all duration-300" style={{ filter: isBooted ? 'drop-shadow(0 0 3px #38bdf8)' : 'none' }} />

          {/* Central glossy black core unit */}
          <path d="M 90,20 C 97,45 97,75 90,100 L 110,100 C 103,75 103,45 110,20 Z" fill="#030712" />

          {/* Curved white overlapping outer collar wings */}
          {/* Left Wing */}
          <path d="M 83,12 C 92,35 90,80 77,105 L 90,102 C 95,75 95,40 85,14 Z" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="0.5" />
          {/* Right Wing */}
          <path d="M 117,12 C 108,35 110,80 123,105 L 110,102 C 105,75 105,40 115,14 Z" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="0.5" />

          {/* Digital disc loader bezel (very thin gloss slot on black core) */}
          <rect x="99" y="55" width="2" height="30" fill="#1F2937" rx="0.5" />

          {/* Small silver power and eject buttons on black core */}
          <rect x="97" y="92" width="1" height="3" fill="#6B7280" />
          <rect x="102" y="92" width="1" height="3" fill="#6B7280" />

          {/* High speed USB interfaces */}
          <circle cx="100" cy="40" r="1" fill="#38BDF8" />
        </svg>
      );

    case 'xboxseriesx':
      return (
        <svg viewBox="0 0 200 120" className={`${className} drop-shadow-xl`} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* 3D-angled black monolith cuboid block */}
          {/* Left front face */}
          <polygon points="70,18 100,24 100,104 70,98" fill="#18181B" stroke="#09090B" strokeWidth="1" />
          {/* Right side face */}
          <polygon points="100,24 130,18 130,98 100,104" fill="#09090B" />

          {/* Top fan grid cover */}
          <polygon points="70,18 100,12 130,18 100,24" fill="#27272A" />

          {/* Top green glowing holes (illusion effect) */}
          <ellipse cx="100" cy="18" rx="18" ry="4" fill="#09090B" stroke={isBooted ? '#22C55E' : '#14532D'} strokeWidth="1" />
          {isBooted && (
            <g>
              {/* Green vent light core */}
              <ellipse cx="100" cy="18" rx="10" ry="2.5" fill="#22C55E" opacity="0.6" style={{ filter: 'blur(1px)' }} />
              {/* Hotspots */}
              <circle cx="95" cy="17" r="1" fill="#4ADE80" />
              <circle cx="102" cy="19" r="0.8" fill="#4ADE80" />
              <circle cx="106" cy="17.5" r="1.2" fill="#4ADE80" />
            </g>
          )}

          {/* Front white glowing Xbox logo power button */}
          <circle cx="82" cy="38" r="2.5" fill={isBooted ? '#FFFFFF' : '#3F3F46'} className="transition-all duration-300" style={{ filter: isBooted ? 'drop-shadow(0 0 2px #ffffff)' : 'none' }} />
          {isBooted && (
            <path d="M 80.5,38 L 83.5,38 M 82,36.5 L 82,39.5" stroke="#18181B" strokeWidth="0.5" />
          )}

          {/* Disc slot */}
          <rect x="76" y="60" width="1.5" height="24" fill="#09090B" rx="0.5" />
          {/* Eject button */}
          <circle cx="77" cy="87" r="0.8" fill="#3F3F46" />

          {/* USB input */}
          <rect x="91" y="90" width="1.5" height="3" fill="#3F3F46" />
        </svg>
      );

    default:
      // Fallback retro gamepad icon
      return (
        <svg viewBox="0 0 200 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="15" y="25" width="170" height="70" rx="20" fill="#374151" stroke="#1F2937" strokeWidth="3" />
          <circle cx="50" cy="60" r="15" fill="#1F2937" />
          <path d="M 45,60 L 55,60 M 50,55 L 50,65" stroke="#9CA3AF" strokeWidth="4" strokeLinecap="round" />
          
          <circle cx="140" cy="65" r="8" fill="#EF4444" />
          <circle cx="160" cy="50" r="8" fill="#F59E0B" />
          
          <rect x="85" y="70" width="12" height="4" rx="2" fill="#9CA3AF" />
          <rect x="103" y="70" width="12" height="4" rx="2" fill="#9CA3AF" />
        </svg>
      );
  }
};
