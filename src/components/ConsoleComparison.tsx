import React, { useState } from 'react';
import { ConsoleData } from '../types';
import { ConsoleSVG } from './ConsoleSVG';
import { GitCompare, TrendingUp, DollarSign, Calendar, Zap } from 'lucide-react';

interface ConsoleComparisonProps {
  consoles: ConsoleData[];
}

export const ConsoleComparison: React.FC<ConsoleComparisonProps> = ({ consoles }) => {
  const [consoleIdA, setConsoleIdA] = useState<string>(consoles[1]?.id || consoles[0]?.id || '');
  const [consoleIdB, setConsoleIdB] = useState<string>(consoles[13]?.id || consoles[0]?.id || '');

  const consoleA = consoles.find((c) => c.id === consoleIdA);
  const consoleB = consoles.find((c) => c.id === consoleIdB);

  if (!consoleA || !consoleB) return null;

  // Comparison helpers
  const newerConsole = consoleA.releaseYear > consoleB.releaseYear ? 'A' : consoleA.releaseYear < consoleB.releaseYear ? 'B' : 'Empate';
  const bestSeller = consoleA.unitsSold > consoleB.unitsSold ? 'A' : consoleA.unitsSold < consoleB.unitsSold ? 'B' : 'Empate';
  const cheaperLaunch = consoleA.launchPrice < consoleB.launchPrice ? 'A' : consoleA.launchPrice > consoleB.launchPrice ? 'B' : 'Empate';

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden" id="console-comparison-module">
      <div className="absolute top-0 left-0 w-64 h-64 bg-cyan-500/5 rounded-full filter blur-3xl -ml-20 -mt-20 pointer-events-none" />

      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-6 border-b border-slate-800 pb-4">
          <div className="p-2 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 rounded-lg">
            <GitCompare className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold">Comparador de Consolas Interactivo</h2>
            <p className="text-xs text-slate-400">Enfrenta dos bestias del hardware frente a frente y compara sus especificaciones.</p>
          </div>
        </div>

        {/* Selectors and SVGs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* Console A */}
          <div className="flex flex-col items-center p-4 bg-slate-950 rounded-xl border border-slate-800">
            <label className="text-[10px] uppercase font-mono tracking-wider text-slate-500 mb-2">Consola A</label>
            <select
              value={consoleIdA}
              onChange={(e) => setConsoleIdA(e.target.value)}
              className="bg-slate-900 border border-slate-800 rounded-lg text-slate-100 text-sm px-3 py-2 w-full focus:outline-none focus:ring-1 focus:ring-cyan-500"
              id="compare-select-a"
            >
              {consoles.map((c) => (
                <option key={c.id} value={c.id} disabled={c.id === consoleIdB}>
                  {c.name} ({c.releaseYear})
                </option>
              ))}
            </select>

            <div className="h-44 flex items-center justify-center my-4 w-full">
              <ConsoleSVG consoleId={consoleA.id} className="w-36 h-36 max-h-36" isBooted={true} />
            </div>
            
            <span className="text-base font-bold font-sans text-slate-200">{consoleA.name}</span>
            <span className="text-xs text-slate-400 mt-1 font-mono">{consoleA.brand}</span>
          </div>

          {/* Console B */}
          <div className="flex flex-col items-center p-4 bg-slate-950 rounded-xl border border-slate-800">
            <label className="text-[10px] uppercase font-mono tracking-wider text-slate-500 mb-2">Consola B</label>
            <select
              value={consoleIdB}
              onChange={(e) => setConsoleIdB(e.target.value)}
              className="bg-slate-900 border border-slate-800 rounded-lg text-slate-100 text-sm px-3 py-2 w-full focus:outline-none focus:ring-1 focus:ring-cyan-500"
              id="compare-select-b"
            >
              {consoles.map((c) => (
                <option key={c.id} value={c.id} disabled={c.id === consoleIdA}>
                  {c.name} ({c.releaseYear})
                </option>
              ))}
            </select>

            <div className="h-44 flex items-center justify-center my-4 w-full">
              <ConsoleSVG consoleId={consoleB.id} className="w-36 h-36 max-h-36" isBooted={true} />
            </div>

            <span className="text-base font-bold font-sans text-slate-200">{consoleB.name}</span>
            <span className="text-xs text-slate-400 mt-1 font-mono">{consoleB.brand}</span>
          </div>
        </div>

        {/* Technical Data Comparison Rows */}
        <div className="space-y-3 font-sans">
          <div className="text-xs text-slate-400 font-mono uppercase tracking-widest border-b border-slate-800 pb-2">Comparativa de Datos Clave</div>
          
          {/* Release Year Row */}
          <div className="grid grid-cols-3 items-center py-2 border-b border-slate-800/50 text-sm">
            <div className={`font-mono text-center ${newerConsole === 'A' ? 'text-cyan-400 font-bold' : 'text-slate-400'}`}>
              {consoleA.releaseYear} {newerConsole === 'A' && '🔥'}
            </div>
            <div className="text-xs text-slate-500 text-center uppercase tracking-wider font-semibold flex items-center justify-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              Año de Lanzamiento
            </div>
            <div className={`font-mono text-center ${newerConsole === 'B' ? 'text-cyan-400 font-bold' : 'text-slate-400'}`}>
              {consoleB.releaseYear} {newerConsole === 'B' && '🔥'}
            </div>
          </div>

          {/* Units Sold Row */}
          <div className="grid grid-cols-3 items-center py-2 border-b border-slate-800/50 text-sm">
            <div className={`font-mono text-center ${bestSeller === 'A' ? 'text-cyan-400 font-bold' : 'text-slate-400'}`}>
              {consoleA.unitsSold} Millones {bestSeller === 'A' && '🏆'}
            </div>
            <div className="text-xs text-slate-500 text-center uppercase tracking-wider font-semibold flex items-center justify-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" />
              Consolas vendidas
            </div>
            <div className={`font-mono text-center ${bestSeller === 'B' ? 'text-cyan-400 font-bold' : 'text-slate-400'}`}>
              {consoleB.unitsSold} Millones {bestSeller === 'B' && '🏆'}
            </div>
          </div>

          {/* Launch Price Row */}
          <div className="grid grid-cols-3 items-center py-2 border-b border-slate-800/50 text-sm">
            <div className={`font-mono text-center ${cheaperLaunch === 'A' ? 'text-cyan-400 font-bold' : 'text-slate-400'}`}>
              ${consoleA.launchPrice} {cheaperLaunch === 'A' && '🏷️'}
            </div>
            <div className="text-xs text-slate-500 text-center uppercase tracking-wider font-semibold flex items-center justify-center gap-1">
              <DollarSign className="w-3.5 h-3.5" />
              Precio Inicial (USD)
            </div>
            <div className={`font-mono text-center ${cheaperLaunch === 'B' ? 'text-cyan-400 font-bold' : 'text-slate-400'}`}>
              ${consoleB.launchPrice} {cheaperLaunch === 'B' && '🏷️'}
            </div>
          </div>

          {/* Generation Row */}
          <div className="grid grid-cols-3 items-center py-2 border-b border-slate-800/50 text-sm">
            <div className="text-slate-300 text-center font-mono">
              {consoleA.generation}ª Generación
            </div>
            <div className="text-xs text-slate-500 text-center uppercase tracking-wider font-semibold">
              Generación
            </div>
            <div className="text-slate-300 text-center font-mono">
              {consoleB.generation}ª Generación
            </div>
          </div>

          {/* Type Row */}
          <div className="grid grid-cols-3 items-center py-2 border-b border-slate-800/50 text-sm">
            <div className="text-slate-300 text-center font-medium">
              {consoleA.type}
            </div>
            <div className="text-xs text-slate-500 text-center uppercase tracking-wider font-semibold">
              Formato
            </div>
            <div className="text-slate-300 text-center font-medium">
              {consoleB.type}
            </div>
          </div>

          <div className="text-xs text-slate-400 font-mono uppercase tracking-widest pt-4 pb-2 border-b border-slate-800">Arquitectura de Procesadores</div>

          {/* CPU Row */}
          <div className="grid grid-cols-3 items-center py-2.5 border-b border-slate-800/50 text-xs">
            <div className="text-slate-300 text-center px-2 font-mono leading-relaxed">
              {consoleA.specs.cpu}
            </div>
            <div className="text-[10px] text-slate-500 text-center uppercase tracking-wider font-semibold flex items-center justify-center gap-1">
              <Zap className="w-3 h-3" />
              CPU / Procesador
            </div>
            <div className="text-slate-300 text-center px-2 font-mono leading-relaxed">
              {consoleB.specs.cpu}
            </div>
          </div>

          {/* GPU Row */}
          <div className="grid grid-cols-3 items-center py-2.5 border-b border-slate-800/50 text-xs">
            <div className="text-slate-300 text-center px-2 font-mono leading-relaxed">
              {consoleA.specs.gpu}
            </div>
            <div className="text-[10px] text-slate-500 text-center uppercase tracking-wider font-semibold flex items-center justify-center gap-1">
              GPU / Chip Gráfico
            </div>
            <div className="text-slate-300 text-center px-2 font-mono leading-relaxed">
              {consoleB.specs.gpu}
            </div>
          </div>

          {/* RAM Row */}
          <div className="grid grid-cols-3 items-center py-2.5 border-b border-slate-800/50 text-xs">
            <div className="text-slate-300 text-center font-mono">
              {consoleA.specs.ram}
            </div>
            <div className="text-[10px] text-slate-500 text-center uppercase tracking-wider font-semibold">
              Memoria RAM
            </div>
            <div className="text-slate-300 text-center font-mono">
              {consoleB.specs.ram}
            </div>
          </div>

          {/* Storage Row */}
          <div className="grid grid-cols-3 items-center py-2.5 border-b border-slate-800/50 text-xs">
            <div className="text-slate-300 text-center font-mono">
              {consoleA.specs.storage}
            </div>
            <div className="text-[10px] text-slate-500 text-center uppercase tracking-wider font-semibold">
              Almacenamiento
            </div>
            <div className="text-slate-300 text-center font-mono">
              {consoleB.specs.storage}
            </div>
          </div>

          {/* Media Format Row */}
          <div className="grid grid-cols-3 items-center py-2.5 border-b border-slate-800/50 text-xs">
            <div className="text-slate-300 text-center font-mono">
              {consoleA.specs.media}
            </div>
            <div className="text-[10px] text-slate-500 text-center uppercase tracking-wider font-semibold">
              Soporte Físico
            </div>
            <div className="text-slate-300 text-center font-mono">
              {consoleB.specs.media}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
