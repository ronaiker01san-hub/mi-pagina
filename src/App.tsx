import React, { useState, useMemo } from 'react';
import { CONSOLES_DATA } from './data';
import { ConsoleData } from './types';
import { ConsoleSVG } from './components/ConsoleSVG';
import { ConsoleTimeline } from './components/ConsoleTimeline';
import { ConsoleSpecs } from './components/ConsoleSpecs';
import { ConsoleComparison } from './components/ConsoleComparison';
import { ConsoleQuiz } from './components/ConsoleQuiz';
import { VirtualConsole } from './components/VirtualConsole';
import { ConsoleStore } from './components/ConsoleStore';
import { Gamepad2, Layers, Award, Sparkles, BookOpen, GitCompare, Trophy, Tv, RefreshCw, ShoppingCart, Library } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [currentMode, setCurrentMode] = useState<'museum' | 'store'>('museum');
  const [selectedConsoleId, setSelectedConsoleId] = useState<string>(CONSOLES_DATA[13].id); // Default to Switch
  const [selectedGeneration, setSelectedGeneration] = useState<number | null>(null);
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Dashboard tab state
  const [activeTab, setActiveTab] = useState<'details' | 'arcade' | 'compare' | 'quiz'>('details');


  // Filter consoles dataset
  const filteredConsoles = useMemo(() => {
    return CONSOLES_DATA.filter((console) => {
      const matchesGen = selectedGeneration === null || console.generation === selectedGeneration;
      const matchesBrand = selectedBrand === null || console.brand.toLowerCase() === selectedBrand.toLowerCase();
      
      const query = searchQuery.toLowerCase();
      const matchesSearch = 
        console.name.toLowerCase().includes(query) ||
        console.brand.toLowerCase().includes(query) ||
        console.description.toLowerCase().includes(query) ||
        console.topGames.some((game) => game.title.toLowerCase().includes(query));

      return matchesGen && matchesBrand && matchesSearch;
    });
  }, [selectedGeneration, selectedBrand, searchQuery]);

  // Selected console object
  const activeConsole = useMemo(() => {
    return CONSOLES_DATA.find((c) => c.id === selectedConsoleId) || CONSOLES_DATA[13];
  }, [selectedConsoleId]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans relative overflow-x-hidden pb-16 selection:bg-emerald-500 selection:text-slate-950" id="main-applet">
      {/* Decorative background grid and blurs */}
      <div className="absolute inset-0 bg-grid-slate-900 pointer-events-none opacity-20" />
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-emerald-500/5 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] bg-indigo-500/5 rounded-full filter blur-[150px] pointer-events-none" />

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 relative z-10">
        {/* Header Hero Area */}
        <header className="mb-8 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-6 border-b border-slate-900 pb-6" id="header-museum">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 border border-emerald-500/25 rounded-full text-emerald-400 text-xs font-mono mb-4 animate-pulse">
              <Sparkles className="w-3.5 h-3.5" />
              MUSEO & TIENDA RETRO INTERACTIVA
            </div>
            <h1 className="text-3xl md:text-5xl font-black tracking-tight bg-gradient-to-r from-emerald-400 via-teal-200 to-indigo-400 bg-clip-text text-transparent uppercase font-sans">
              Consolas de Videojuegos
            </h1>
            <p className="text-sm md:text-base text-slate-400 mt-2 max-w-2xl leading-relaxed">
              Un viaje interactivo por la historia del hardware que marcó generaciones. Explora especificaciones, prueba emuladores CRT, compara procesadores o compra tu consola clásica restaurada en nuestro laboratorio.
            </p>
          </div>
          <div className="flex gap-2">
            {/* Quick Stats overview badge */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl px-5 py-3 text-center">
              <div className="text-[10px] text-slate-500 uppercase tracking-widest font-mono">Consolas en Archivo</div>
              <div className="text-2xl font-black font-mono text-emerald-400 mt-1">{CONSOLES_DATA.length}</div>
            </div>
            <div className="bg-slate-900 border border-slate-800 rounded-2xl px-5 py-3 text-center">
              <div className="text-[10px] text-slate-500 uppercase tracking-widest font-mono">Garantía Técnica</div>
              <div className="text-2xl font-black font-mono text-indigo-400 mt-1">De por Vida</div>
            </div>
          </div>
        </header>

        {/* Mode Selector pills bar */}
        <div className="flex justify-center md:justify-start mb-8" id="mode-selector-bar">
          <div className="bg-slate-900 border border-slate-800 p-1.5 rounded-2xl flex gap-1 shadow-xl">
            <button
              onClick={() => setCurrentMode('museum')}
              className={`py-2.5 px-6 rounded-xl text-xs md:text-sm font-black tracking-wide uppercase transition-all flex items-center gap-2 ${
                currentMode === 'museum'
                  ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                  : 'text-slate-400 hover:bg-slate-850 hover:text-slate-200'
              }`}
            >
              <Library className="w-4 h-4" />
              Museo Histórico
            </button>
            <button
              onClick={() => setCurrentMode('store')}
              className={`py-2.5 px-6 rounded-xl text-xs md:text-sm font-black tracking-wide uppercase transition-all flex items-center gap-2 ${
                currentMode === 'store'
                  ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                  : 'text-slate-400 hover:bg-slate-850 hover:text-slate-200'
              }`}
            >
              <ShoppingCart className="w-4 h-4" />
              Tienda & Comprar Consolas
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {currentMode === 'museum' ? (
            <motion.div
              key="museum-mode-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-8"
            >
              {/* Global Filter timeline slider component */}
              <ConsoleTimeline
                selectedGeneration={selectedGeneration}
                onSelectGeneration={setSelectedGeneration}
                selectedBrand={selectedBrand}
                onSelectBrand={setSelectedBrand}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
              />

              {/* Main interactive grid board */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="interactive-museum-grid">
                {/* LEFT COLUMN: Consoles Sidebar list (Lg: col-span-4) */}
                <div className="lg:col-span-4 flex flex-col gap-4" id="consoles-sidebar">
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col max-h-[620px] overflow-hidden shadow-xl">
                    <div className="flex justify-between items-center border-b border-slate-800 pb-3 mb-3">
                      <span className="text-xs uppercase font-mono tracking-wider text-slate-400 font-bold flex items-center gap-1.5">
                        <Layers className="w-4 h-4 text-emerald-500" />
                        Archivo de Consolas ({filteredConsoles.length})
                      </span>
                      {/* Reset filters button */}
                      {(selectedGeneration !== null || selectedBrand !== null || searchQuery !== '') && (
                        <button
                          onClick={() => {
                            setSelectedGeneration(null);
                            setSelectedBrand(null);
                            setSearchQuery('');
                          }}
                          className="text-[10px] text-emerald-400 hover:text-emerald-300 flex items-center gap-1 transition-colors"
                        >
                          <RefreshCw className="w-3 h-3" />
                          Resetear
                        </button>
                      )}
                    </div>

                    {/* Scrollable list container */}
                    <div className="overflow-y-auto space-y-2 pr-1 custom-scrollbar">
                      {filteredConsoles.length > 0 ? (
                        filteredConsoles.map((console) => {
                          const isSelected = console.id === selectedConsoleId;
                          return (
                            <button
                              key={console.id}
                              onClick={() => {
                                setSelectedConsoleId(console.id);
                                // Auto scroll details into view on mobile
                                if (window.innerWidth < 1024) {
                                  document.getElementById('details-showcase')?.scrollIntoView({ behavior: 'smooth' });
                                }
                              }}
                              className={`w-full text-left p-3 rounded-xl border transition-all flex items-center gap-4 relative overflow-hidden group ${
                                isSelected
                                  ? 'bg-slate-950 border-slate-700 shadow-md shadow-emerald-500/5'
                                  : 'bg-slate-900/50 border-transparent hover:bg-slate-850 hover:border-slate-800/80'
                              }`}
                              id={`sidebar-console-${console.id}`}
                            >
                              {/* Selected vertical indicator bar */}
                              {isSelected && (
                                <motion.div
                                  layoutId="activeVerticalBar"
                                  className="absolute left-0 top-0 bottom-0 w-1 bg-emerald-500"
                                />
                              )}

                              {/* Miniature console SVG vector icon */}
                              <div className="w-12 h-12 shrink-0 bg-slate-950 rounded-lg flex items-center justify-center p-1 border border-slate-850">
                                <ConsoleSVG consoleId={console.id} className="w-9 h-9" isBooted={isSelected} />
                              </div>

                              {/* Name and release year */}
                              <div className="min-w-0 flex-1">
                                <div className="font-bold text-sm text-slate-100 truncate group-hover:text-emerald-400 transition-colors leading-tight">
                                  {console.name}
                                </div>
                                <div className="flex items-center gap-2 mt-1 text-[10px] text-slate-500 font-mono">
                                  <span>{console.brand}</span>
                                  <span>•</span>
                                  <span>{console.releaseYear}</span>
                                </div>
                              </div>

                              {/* Small decorative arrow icon */}
                              <div className="text-slate-600 group-hover:text-slate-400 transition-transform group-hover:translate-x-0.5">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                                </svg>
                              </div>
                            </button>
                          );
                        })
                      ) : (
                        <div className="text-center py-10 text-slate-500 flex flex-col items-center justify-center gap-2" id="empty-list-indicator">
                          <Gamepad2 className="w-8 h-8 opacity-20" />
                          <span className="text-xs">No se encontraron consolas para los filtros seleccionados.</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Quick interactive trivia link cards */}
                  <div
                    className="bg-gradient-to-r from-emerald-500/10 to-teal-500/5 border border-emerald-500/20 rounded-2xl p-5 shadow-lg relative overflow-hidden cursor-pointer"
                    onClick={() => setActiveTab('quiz')}
                    id="quick-trivia-invite"
                  >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-400/10 rounded-full filter blur-xl -mr-10 -mt-10" />
                    <div className="relative z-10 flex items-start gap-4">
                      <div className="p-3 bg-emerald-500/20 text-emerald-400 rounded-xl border border-emerald-400/20 shadow-md">
                        <Trophy className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-slate-200">¿Eres un verdadero gamer?</h4>
                        <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                          Pon a prueba tus conocimientos sobre la era dorada de los cartuchos y los bits en nuestra trivia interactiva.
                        </p>
                        <span className="inline-flex items-center gap-1.5 text-xs text-emerald-400 font-semibold mt-3 hover:underline">
                          Comenzar Test Retro →
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* RIGHT COLUMN: Interactive Detail and Tool Board (Lg: col-span-8) */}
                <div className="lg:col-span-8 flex flex-col gap-6" id="details-showcase">
                  {/* Main Tabs Navigation Header */}
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-2 flex flex-wrap gap-1 shadow-md">
                    <button
                      onClick={() => setActiveTab('details')}
                      className={`flex-1 min-w-[120px] py-2.5 px-4 rounded-xl text-xs md:text-sm font-semibold transition-all flex items-center justify-center gap-2 ${
                        activeTab === 'details'
                          ? 'bg-slate-950 text-emerald-400 border border-slate-800 shadow-sm shadow-emerald-500/5'
                          : 'text-slate-400 hover:bg-slate-850 hover:text-slate-200'
                      }`}
                      id="tab-btn-details"
                    >
                      <BookOpen className="w-4 h-4" />
                      Especificaciones & Historia
                    </button>
                    <button
                      onClick={() => setActiveTab('arcade')}
                      className={`flex-1 min-w-[120px] py-2.5 px-4 rounded-xl text-xs md:text-sm font-semibold transition-all flex items-center justify-center gap-2 ${
                        activeTab === 'arcade'
                          ? 'bg-slate-950 text-emerald-400 border border-slate-800 shadow-sm shadow-emerald-500/5'
                          : 'text-slate-400 hover:bg-slate-850 hover:text-slate-200'
                      }`}
                      id="tab-btn-arcade"
                    >
                      <Tv className="w-4 h-4" />
                      Arcade Virtual CRT
                    </button>
                    <button
                      onClick={() => setActiveTab('compare')}
                      className={`flex-1 min-w-[120px] py-2.5 px-4 rounded-xl text-xs md:text-sm font-semibold transition-all flex items-center justify-center gap-2 ${
                        activeTab === 'compare'
                          ? 'bg-slate-950 text-emerald-400 border border-slate-800 shadow-sm shadow-emerald-500/5'
                          : 'text-slate-400 hover:bg-slate-850 hover:text-slate-200'
                      }`}
                      id="tab-btn-compare"
                    >
                      <GitCompare className="w-4 h-4" />
                      Comparador Técnico
                    </button>
                    <button
                      onClick={() => setActiveTab('quiz')}
                      className={`flex-1 min-w-[120px] py-2.5 px-4 rounded-xl text-xs md:text-sm font-semibold transition-all flex items-center justify-center gap-2 ${
                        activeTab === 'quiz'
                          ? 'bg-slate-950 text-emerald-400 border border-slate-800 shadow-sm shadow-emerald-500/5'
                          : 'text-slate-400 hover:bg-slate-850 hover:text-slate-200'
                      }`}
                      id="tab-btn-quiz"
                    >
                      <Trophy className="w-4 h-4" />
                      Trivia Histórica
                    </button>
                  </div>

                  {/* TAB CONTENT PANEL WITH SMOOTH TRANSITIONS */}
                  <AnimatePresence mode="wait">
                    {activeTab === 'details' && (
                      <motion.div
                        key="details-tab"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-6"
                      >
                        {/* Selected Console Hero Details card */}
                        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-xl relative overflow-hidden">
                          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full filter blur-3xl -mr-36 -mt-36 pointer-events-none" />
                          
                          <div className="flex flex-col md:flex-row gap-8 items-center">
                            {/* Big Vector Illustration */}
                            <div className="w-52 h-52 md:w-60 md:h-60 bg-slate-950/80 rounded-2xl border border-slate-800 flex items-center justify-center p-6 relative group">
                              {/* Dynamic glow overlay */}
                              <div className="absolute inset-0 bg-radial-glow opacity-30 group-hover:opacity-50 transition-opacity pointer-events-none" />
                              <ConsoleSVG consoleId={activeConsole.id} className="w-44 h-44 drop-shadow-2xl hover:scale-105 transition-transform duration-300" isBooted={true} />
                            </div>

                            {/* Info context and release description */}
                            <div className="flex-1 text-center md:text-left">
                              <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 mb-2">
                                <span className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono text-[10px] px-2.5 py-1 rounded-full uppercase tracking-wider font-bold">
                                  {activeConsole.brand}
                                </span>
                                <span className="bg-slate-950 border border-slate-800 text-slate-400 font-mono text-[10px] px-2.5 py-1 rounded-full">
                                  Generación {activeConsole.generation}ª
                                </span>
                              </div>

                              <h2 className="text-2xl md:text-4xl font-black tracking-tight text-slate-100 font-sans">
                                {activeConsole.name}
                              </h2>
                              
                              <p className="text-slate-400 text-sm md:text-base mt-4 leading-relaxed font-sans">
                                {activeConsole.description}
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Render bento grid specs of selected console */}
                        <ConsoleSpecs console={activeConsole} />
                      </motion.div>
                    )}

                    {activeTab === 'arcade' && (
                      <motion.div
                        key="arcade-tab"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                        transition={{ duration: 0.2 }}
                      >
                        <VirtualConsole consoleData={activeConsole} />
                      </motion.div>
                    )}

                    {activeTab === 'compare' && (
                      <motion.div
                        key="compare-tab"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                        transition={{ duration: 0.2 }}
                      >
                        <ConsoleComparison consoles={CONSOLES_DATA} />
                      </motion.div>
                    )}

                    {activeTab === 'quiz' && (
                      <motion.div
                        key="quiz-tab"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                        transition={{ duration: 0.2 }}
                      >
                        <ConsoleQuiz />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="store-mode-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <ConsoleStore onGoToMuseum={() => setCurrentMode('museum')} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
