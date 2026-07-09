import React from 'react';
import { ConsoleData } from '../types';
import { Cpu, Disc, Database, Award, Info, Tag, TrendingUp, Compass } from 'lucide-react';
import { motion } from 'motion/react';

interface ConsoleSpecsProps {
  console: ConsoleData;
}

export const ConsoleSpecs: React.FC<ConsoleSpecsProps> = ({ console }) => {
  return (
    <div className="text-white space-y-6" id={`specs-container-${console.id}`}>
      {/* Bento Grid layout of stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {/* Release Year */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 flex flex-col justify-between" id="stat-year">
          <div className="text-slate-500 font-mono text-[10px] uppercase tracking-wider flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5" />
            Lanzamiento
          </div>
          <div className="text-2xl font-bold mt-2 font-mono text-emerald-400">
            {console.releaseYear}
          </div>
          <div className="text-[10px] text-slate-400 mt-1">Lanzamiento mundial</div>
        </div>

        {/* Units sold */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 flex flex-col justify-between" id="stat-sales">
          <div className="text-slate-500 font-mono text-[10px] uppercase tracking-wider flex items-center gap-1.5">
            <TrendingUp className="w-3.5 h-3.5" />
            Unidades vendidas
          </div>
          <div className="text-2xl font-bold mt-2 font-mono text-emerald-400">
            {console.unitsSold} M
          </div>
          <div className="text-[10px] text-slate-400 mt-1">Millones de consolas</div>
        </div>

        {/* Launch Price */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 flex flex-col justify-between" id="stat-price">
          <div className="text-slate-500 font-mono text-[10px] uppercase tracking-wider flex items-center gap-1.5">
            <Tag className="w-3.5 h-3.5" />
            Precio inicial
          </div>
          <div className="text-2xl font-bold mt-2 font-mono text-emerald-400">
            ${console.launchPrice}
          </div>
          <div className="text-[10px] text-slate-400 mt-1">Dólares (USD) de la época</div>
        </div>

        {/* Generation */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 flex flex-col justify-between" id="stat-gen">
          <div className="text-slate-500 font-mono text-[10px] uppercase tracking-wider flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5" />
            Generación
          </div>
          <div className="text-2xl font-bold mt-2 font-mono text-emerald-400">
            {console.generation}ª
          </div>
          <div className="text-[10px] text-slate-400 mt-1">Generación de consolas</div>
        </div>

        {/* Console Type */}
        <div className="bg-slate-900/80 border border-slate-800 col-span-2 md:col-span-1 rounded-xl p-4 flex flex-col justify-between" id="stat-type">
          <div className="text-slate-500 font-mono text-[10px] uppercase tracking-wider flex items-center gap-1.5">
            <Info className="w-3.5 h-3.5" />
            Tipo
          </div>
          <div className="text-lg font-bold mt-2 text-emerald-400">
            {console.type}
          </div>
          <div className="text-[10px] text-slate-400 mt-1">Formato de hardware</div>
        </div>
      </div>

      {/* Main Specs Section */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 relative overflow-hidden" id="hardware-specs">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full filter blur-3xl -mr-20 -mt-20 pointer-events-none" />
        
        <h3 className="text-sm font-semibold uppercase tracking-widest font-mono text-slate-400 mb-4 flex items-center gap-2">
          <Cpu className="w-4 h-4 text-emerald-500" />
          Especificaciones de Hardware
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-4">
            {/* CPU */}
            <div className="border-b border-slate-800/80 pb-3">
              <div className="text-xs text-slate-400 font-medium">Procesador (CPU)</div>
              <div className="text-sm text-slate-100 font-mono mt-1">{console.specs.cpu}</div>
            </div>

            {/* GPU */}
            <div className="border-b border-slate-800/80 pb-3">
              <div className="text-xs text-slate-400 font-medium">Gráficos (GPU)</div>
              <div className="text-sm text-slate-100 font-mono mt-1">{console.specs.gpu}</div>
            </div>

            {/* RAM */}
            <div className="border-b border-slate-800/80 md:border-none pb-3 md:pb-0">
              <div className="text-xs text-slate-400 font-medium">Memoria (RAM)</div>
              <div className="text-sm text-slate-100 font-mono mt-1">{console.specs.ram}</div>
            </div>
          </div>

          <div className="space-y-4">
            {/* Storage */}
            <div className="border-b border-slate-800/80 pb-3">
              <div className="text-xs text-slate-400 font-medium">Almacenamiento</div>
              <div className="text-sm text-slate-100 font-mono mt-1">{console.specs.storage}</div>
            </div>

            {/* Media */}
            <div className="border-b border-slate-800/80 pb-3">
              <div className="text-xs text-slate-400 font-medium">Soporte físico / Media</div>
              <div className="text-sm text-slate-100 font-mono mt-1 flex items-center gap-1.5">
                <Disc className="w-3.5 h-3.5 text-emerald-500/70" />
                {console.specs.media}
              </div>
            </div>

            {/* Brand/Manufactor */}
            <div>
              <div className="text-xs text-slate-400 font-medium">Fabricante original</div>
              <div className="text-sm text-emerald-400 font-semibold mt-1">{console.brand}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Fun Fact */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 flex gap-4 items-start" id="fun-fact">
        <div className="p-2.5 bg-emerald-500/10 border border-emerald-500/20 rounded-lg text-emerald-400 shrink-0">
          <Info className="w-5 h-5" />
        </div>
        <div>
          <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold">¿Sabías que...?</h4>
          <p className="text-sm text-slate-300 mt-1.5 leading-relaxed">{console.funFact}</p>
        </div>
      </div>

      {/* Top Games List */}
      <div className="space-y-3" id="top-games">
        <h3 className="text-sm font-semibold uppercase tracking-widest font-mono text-slate-400 flex items-center gap-2">
          <Database className="w-4 h-4 text-emerald-500" />
          Juegos Legendarios
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {console.topGames.map((game, i) => (
            <motion.div
              key={game.title}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-slate-900/60 hover:bg-slate-900 border border-slate-800 rounded-xl p-4 transition-all"
              id={`game-${i}`}
            >
              <div className="flex justify-between items-start gap-2">
                <h4 className="font-bold text-slate-100 text-sm leading-snug">{game.title}</h4>
                <span className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono text-[10px] px-2 py-0.5 rounded shrink-0">
                  {game.sales}M u.
                </span>
              </div>
              <div className="text-[10px] text-slate-500 font-mono mt-1">Año {game.year}</div>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">{game.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
