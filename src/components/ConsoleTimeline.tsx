import React from 'react';
import { motion } from 'motion/react';

interface ConsoleTimelineProps {
  selectedGeneration: number | null;
  onSelectGeneration: (gen: number | null) => void;
  selectedBrand: string | null;
  onSelectBrand: (brand: string | null) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

const GENERATIONS = [
  { gen: 2, name: '2ª Gen', years: '1976-1983', desc: 'Atari 2600, ColecoVision. Bits: 8 bits limitados, sprites simples.' },
  { gen: 3, name: '3ª Gen', years: '1983-1987', desc: 'NES, Master System. Era de los 8 bits, cruceta direccional y renacer del gaming.' },
  { gen: 4, name: '4ª Gen', years: '1987-1993', desc: 'Super Nintendo, Mega Drive. Época de oro de los 16 bits, Modo 7 y guerra de mascotas.' },
  { gen: 5, name: '5ª Gen', years: '1993-1998', desc: 'PlayStation, Nintendo 64. Salto a los 32/64 bits con gráficos poligonales 3D y CD-ROM.' },
  { gen: 6, name: '6ª Gen', years: '1998-2005', desc: 'PS2, GameCube, Xbox, Dreamcast. Los 128 bits, DVD, juego online y discos duros.' },
  { gen: 7, name: '7ª Gen', years: '2005-2012', desc: 'Xbox 360, PS3, Wii. Alta definición (HD), sensores de movimiento y auge digital.' },
  { gen: 9, name: '9ª Gen', years: '2017-Actualidad', desc: 'Switch, PS5, Xbox Series X. Tiempos de carga cero, almacenamiento SSD y juego híbrido.' }
];

const BRANDS = ['Nintendo', 'Sony', 'Sega', 'Microsoft', 'Atari'];

export const ConsoleTimeline: React.FC<ConsoleTimelineProps> = ({
  selectedGeneration,
  onSelectGeneration,
  selectedBrand,
  onSelectBrand,
  searchQuery,
  onSearchChange,
}) => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-8 text-white shadow-xl relative overflow-hidden" id="timeline-controls">
      {/* Background soft grid element */}
      <div className="absolute inset-0 opacity-5 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:14px_24px]" />

      <div className="relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-6">
          <div>
            <h2 className="text-xl font-bold tracking-tight font-sans text-slate-100 flex items-center gap-2">
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              Filtros de Exploración Histórica
            </h2>
            <p className="text-xs text-slate-400 mt-1">Explora la evolución tecnológica de las videoconsolas que marcaron tu infancia.</p>
          </div>

          {/* Search bar */}
          <div className="relative max-w-sm w-full">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Buscar consola o juego clásico..."
              className="w-full bg-slate-950 border border-slate-800 text-slate-100 text-sm rounded-xl pl-9 pr-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all placeholder:text-slate-500"
              id="search-input"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-500 hover:text-slate-300"
              >
                <span className="text-xs">✕</span>
              </button>
            )}
          </div>
        </div>

        {/* Brand selection buttons */}
        <div className="mb-6">
          <div className="text-xs text-slate-400 uppercase tracking-widest font-mono mb-2">Marcas de Consolas</div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => onSelectBrand(null)}
              className={`px-4 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                selectedBrand === null
                  ? 'bg-slate-100 text-slate-950 border-slate-200 font-semibold'
                  : 'bg-slate-950 text-slate-400 border-slate-850 hover:bg-slate-800 hover:text-slate-200'
              }`}
              id="brand-all"
            >
              Todas las marcas
            </button>
            {BRANDS.map((brand) => (
              <button
                key={brand}
                onClick={() => onSelectBrand(brand)}
                className={`px-4 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                  selectedBrand === brand
                    ? 'bg-emerald-500 text-slate-955 border-emerald-400 font-semibold shadow-md shadow-emerald-500/20'
                    : 'bg-slate-955 text-slate-400 border-slate-850 hover:bg-slate-800 hover:text-slate-200'
                }`}
                id={`brand-${brand.toLowerCase()}`}
              >
                {brand}
              </button>
            ))}
          </div>
        </div>

        {/* Generation timeline slider */}
        <div>
          <div className="text-xs text-slate-400 uppercase tracking-widest font-mono mb-3">Generaciones Tecnológicas</div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
            <button
              onClick={() => onSelectGeneration(null)}
              className={`px-3 py-3 rounded-xl border text-left transition-all ${
                selectedGeneration === null
                  ? 'bg-emerald-500 border-emerald-400 text-slate-950 shadow-md shadow-emerald-500/20'
                  : 'bg-slate-950 border-slate-850 text-slate-300 hover:border-slate-700 hover:bg-slate-850'
              }`}
              id="gen-all"
            >
              <div className="text-xs font-bold font-sans">Todas</div>
              <div className="text-[10px] opacity-75 font-mono">1977-Pres.</div>
            </button>
            {GENERATIONS.map((g) => {
              const isSelected = selectedGeneration === g.gen;
              return (
                <button
                  key={g.gen}
                  onClick={() => onSelectGeneration(g.gen)}
                  className={`px-3 py-3 rounded-xl border text-left transition-all group relative overflow-hidden ${
                    isSelected
                      ? 'bg-emerald-500 border-emerald-400 text-slate-950 shadow-lg shadow-emerald-500/20'
                      : 'bg-slate-955 border-slate-850 text-slate-300 hover:border-slate-700 hover:bg-slate-850'
                  }`}
                  id={`gen-${g.gen}`}
                  title={g.desc}
                >
                  <div className="text-xs font-bold font-sans flex items-center justify-between">
                    <span>{g.name}</span>
                    {isSelected && (
                      <motion.div
                        layoutId="activeGenDot"
                        className="w-1.5 h-1.5 rounded-full bg-slate-950"
                      />
                    )}
                  </div>
                  <div className="text-[10px] opacity-70 font-mono mt-0.5">{g.years}</div>
                  {g.gen && (
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-slate-100/10" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
