import React, { useState, useEffect, useRef } from 'react';
import { ConsoleData, Game } from '../types';
import { Disc, Play, Power, HelpCircle, Gamepad2, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface VirtualConsoleProps {
  consoleData: ConsoleData;
}

// Custom synthesizer helper
const playSynthSound = (frequency: number, type: 'sine' | 'square' | 'sawtooth' | 'triangle', duration: number, volume: number = 0.1) => {
  try {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(frequency, ctx.currentTime);
    
    gain.gain.setValueAtTime(volume, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch (e) {
    console.warn('Audio contextual synth blocked.', e);
  }
};

export const VirtualConsole: React.FC<VirtualConsoleProps> = ({ consoleData }) => {
  const [powerOn, setPowerOn] = useState<boolean>(false);
  const [booting, setBooting] = useState<boolean>(false);
  const [bootProgress, setBootProgress] = useState<number>(0);
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [activeCartridge, setActiveCartridge] = useState<Game | null>(null);
  const [gameScore, setGameScore] = useState<number>(0);
  const [soundMuted, setSoundMuted] = useState<boolean>(false);

  // Game gameplay state
  const [playerPosition, setPlayerPosition] = useState<{ x: number; y: number }>({ x: 50, y: 70 });
  const [isJumping, setIsJumping] = useState<boolean>(false);
  const [lasers, setLasers] = useState<{ id: number; x: number; y: number }[]>([]);
  const laserIdCounter = useRef<number>(0);

  // Sound effects wrapper
  const triggerSound = (tone: 'insert' | 'powerOn' | 'beep' | 'jump' | 'laser' | 'coin' | 'swing') => {
    if (soundMuted) return;
    
    switch (tone) {
      case 'insert':
        // Double low click
        playSynthSound(180, 'sawtooth', 0.1, 0.1);
        setTimeout(() => playSynthSound(120, 'sawtooth', 0.15, 0.08), 80);
        break;
      case 'powerOn':
        // Retro classic upward chime
        playSynthSound(330, 'square', 0.15, 0.1);
        setTimeout(() => playSynthSound(440, 'square', 0.15, 0.1), 120);
        setTimeout(() => playSynthSound(554, 'square', 0.2, 0.1), 240);
        setTimeout(() => playSynthSound(660, 'square', 0.35, 0.12), 360);
        break;
      case 'beep':
        playSynthSound(587.33, 'triangle', 0.08, 0.08);
        break;
      case 'jump':
        // Upward sweep
        playSynthSound(220, 'sine', 0.25, 0.12);
        setTimeout(() => playSynthSound(330, 'sine', 0.2, 0.1), 50);
        setTimeout(() => playSynthSound(440, 'sine', 0.15, 0.08), 100);
        break;
      case 'laser':
        // Fast downward pitch sweep
        try {
          const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
          if (!AudioContextClass) return;
          const ctx = new AudioContextClass();
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(880, ctx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(110, ctx.currentTime + 0.2);
          gain.gain.setValueAtTime(0.08, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + 0.25);
        } catch {}
        break;
      case 'coin':
        // Dual ring chime
        playSynthSound(987.77, 'square', 0.08, 0.1);
        setTimeout(() => playSynthSound(1318.51, 'square', 0.25, 0.1), 80);
        break;
      case 'swing':
        playSynthSound(150, 'sine', 0.15, 0.15);
        break;
    }
  };

  // Reset cartridge if current console changes
  useEffect(() => {
    setActiveCartridge(null);
    setPowerOn(false);
    setBooting(false);
    setSelectedGame(null);
    setGameScore(0);
    setPlayerPosition({ x: 50, y: 70 });
  }, [consoleData]);

  // Simulated Booting sequence
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (powerOn && booting) {
      setBootProgress(0);
      const interval = setInterval(() => {
        setBootProgress((prev) => {
          if (prev >= consoleData.retroBootLines.length) {
            clearInterval(interval);
            setBooting(false);
            return prev;
          }
          return prev + 1;
        });
      }, 700);
      return () => clearInterval(interval);
    }
  }, [powerOn, booting, consoleData]);

  // Jump animation simulation
  useEffect(() => {
    if (isJumping) {
      let up = true;
      const interval = setInterval(() => {
        setPlayerPosition((prev) => {
          if (up) {
            if (prev.y <= 35) {
              up = false;
              return { ...prev, y: prev.y + 6 };
            }
            return { ...prev, y: prev.y - 7 };
          } else {
            if (prev.y >= 70) {
              setIsJumping(false);
              clearInterval(interval);
              return { ...prev, y: 70 };
            }
            return { ...prev, y: prev.y + 7 };
          }
        });
      }, 35);
      return () => clearInterval(interval);
    }
  }, [isJumping]);

  // Lasers movement thread
  useEffect(() => {
    if (lasers.length > 0) {
      const interval = setInterval(() => {
        setLasers((prev) => {
          const moved = prev.map((l) => ({ ...l, x: l.x + 4 }));
          // Filter out out-of-bounds lasers
          return moved.filter((l) => l.x < 105);
        });
      }, 30);
      return () => clearInterval(interval);
    }
  }, [lasers]);

  const handleInsertCartridge = (game: Game) => {
    triggerSound('insert');
    setActiveCartridge(game);
    setSelectedGame(game);
    setPowerOn(false);
    setBooting(false);
    setGameScore(0);
  };

  const handlePowerToggle = () => {
    if (!powerOn) {
      if (!activeCartridge) return; // No power without game!
      setPowerOn(true);
      setBooting(true);
      setBootProgress(0);
      triggerSound('powerOn');
    } else {
      setPowerOn(false);
      setBooting(false);
      triggerSound('beep');
    }
  };

  // Controller interaction
  const handleControlPress = (action: 'up' | 'down' | 'left' | 'right' | 'A' | 'B' | 'Start') => {
    if (!powerOn || booting) return;
    
    triggerSound('beep');

    if (action === 'left') {
      setPlayerPosition((prev) => ({ ...prev, x: Math.max(10, prev.x - 8) }));
    }
    if (action === 'right') {
      setPlayerPosition((prev) => ({ ...prev, x: Math.min(85, prev.x + 8) }));
    }

    if (action === 'A') {
      if (consoleData.id === 'nes' || consoleData.id === 'snes' || consoleData.id === 'switch' || consoleData.id === 'gamecube') {
        // Jump action!
        if (!isJumping) {
          setIsJumping(true);
          triggerSound('jump');
          setGameScore((s) => s + 10);
        }
      } else if (consoleData.id === 'xbox' || consoleData.id === 'xbox360' || consoleData.id === 'xboxseriesx') {
        // Fire laser!
        triggerSound('laser');
        laserIdCounter.current += 1;
        setLasers((prev) => [...prev, { id: laserIdCounter.current, x: playerPosition.x + 6, y: playerPosition.y + 4 }]);
        setGameScore((s) => s + 20);
      } else if (consoleData.id === 'ps1' || consoleData.id === 'ps2' || consoleData.id === 'ps5') {
        // Swing/Attack action
        triggerSound('swing');
        setGameScore((s) => s + 15);
      } else {
        triggerSound('coin');
        setGameScore((s) => s + 5);
      }
    }

    if (action === 'B') {
      triggerSound('coin');
      setGameScore((s) => s + 100);
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-white shadow-xl flex flex-col md:flex-row gap-6" id="virtual-retro-arcade">
      {/* Sidebar: Cartridge Selection */}
      <div className="w-full md:w-1/3 flex flex-col justify-between space-y-4">
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest font-mono text-slate-400 mb-2 flex items-center gap-1.5">
            <Layers className="w-4 h-4 text-emerald-500" />
            Bandeja de Cartuchos
          </h3>
          <p className="text-[11px] text-slate-400 leading-relaxed mb-4">
            Selecciona un cartucho retro de abajo para introducirlo físicamente en la consola virtual.
          </p>

          <div className="space-y-2.5">
            {consoleData.topGames.map((game) => {
              const isInserted = activeCartridge?.title === game.title;
              return (
                <button
                  key={game.title}
                  onClick={() => handleInsertCartridge(game)}
                  className={`w-full text-left p-3 rounded-xl border transition-all text-xs flex items-center justify-between group ${
                    isInserted
                      ? 'bg-emerald-500/15 border-emerald-500 text-emerald-300 font-bold'
                      : 'bg-slate-950 border-slate-850 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                  }`}
                  id={`cartridge-${game.title.replace(/\s+/g, '-').toLowerCase()}`}
                >
                  <div className="flex items-center gap-2.5 overflow-hidden">
                    <Disc className={`w-4 h-4 shrink-0 ${isInserted ? 'animate-spin text-emerald-400' : 'text-slate-500 group-hover:text-slate-300'}`} />
                    <span className="truncate">{game.title}</span>
                  </div>
                  <span className={`text-[9px] font-mono shrink-0 px-1.5 py-0.5 rounded ${isInserted ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-900 text-slate-500'}`}>
                    {isInserted ? 'INSERTADO' : 'CARGAR'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Consoles Instruction Card */}
        <div className="bg-slate-950 rounded-xl p-3.5 border border-slate-850/60 text-[10px] text-slate-500 leading-relaxed">
          <HelpCircle className="w-4 h-4 text-emerald-500/80 mb-1" />
          <span className="font-semibold text-slate-400">Instrucciones:</span>
          <ul className="list-disc pl-3.5 mt-1 space-y-1">
            <li>Inserta un cartucho de juego haciendo clic arriba.</li>
            <li>Pulsa el botón rojo de <span className="text-red-500 font-bold">POWER</span> para encender la consola.</li>
            <li>Usa la cruceta virtual y botones de mando para interactuar con la pantalla CRT.</li>
          </ul>
        </div>
      </div>

      {/* Main retro CRT & gamepad */}
      <div className="flex-1 flex flex-col items-center">
        {/* The retro CRT Monitor Frame */}
        <div className="w-full max-w-sm bg-stone-850 rounded-3xl p-5 border-4 border-stone-700 shadow-2xl relative overflow-hidden" style={{ boxShadow: 'inset 0 4px 10px rgba(255,255,255,0.1), 0 25px 50px -12px rgba(0,0,0,0.8)' }}>
          {/* Top bezel screws and grills */}
          <div className="flex justify-between items-center px-4 mb-2 opacity-50">
            <span className="text-[8px] font-mono text-stone-500">CRT SCREEN TRINITRON</span>
            <div className="flex gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-stone-900" />
              <span className="w-1.5 h-1.5 rounded-full bg-stone-900" />
            </div>
          </div>

          {/* CRT screen bezel glass */}
          <div className="bg-zinc-950 rounded-2xl p-3 border-4 border-stone-900 relative overflow-hidden">
            {/* Screen Inner Glare Scanline */}
            <div className="absolute inset-0 bg-scanlines pointer-events-none opacity-[0.06] z-10" />
            {/* Ambient CRT screen glow if powered on */}
            <div className={`absolute inset-0 transition-all duration-700 pointer-events-none ${powerOn ? 'shadow-[inset_0_0_40px_rgba(52,211,153,0.15)] bg-slate-950/10' : 'bg-zinc-900 shadow-none'}`} />

            {/* CRT Screen Display */}
            <div className="aspect-[4/3] bg-zinc-950 flex flex-col justify-between p-4 relative font-mono text-emerald-400 overflow-hidden select-none" id="crt-display-screen">
              {/* Power OFF state screen */}
              {!powerOn && (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-slate-600 bg-black/90 px-4">
                  <Gamepad2 className="w-10 h-10 mb-2 opacity-20" />
                  <span className="text-[10px] uppercase font-mono tracking-widest text-slate-500">SISTEMA APAGADO</span>
                  <span className="text-[8px] text-slate-600 mt-1">
                    {activeCartridge ? 'PRESIONA POWER PARA INICIAR' : 'INSERTA UN JUEGO PRIMERO'}
                  </span>
                </div>
              )}

              {/* Power ON and booting state */}
              {powerOn && booting && (
                <div className="absolute inset-0 flex flex-col justify-start bg-black/95 p-4 text-[9px] leading-snug font-mono text-emerald-500 text-left">
                  <div className="text-cyan-400 font-bold mb-1 border-b border-cyan-950 pb-1 flex justify-between">
                    <span>{consoleData.name}</span>
                    <span className="animate-pulse">CARGANDO...</span>
                  </div>
                  <div className="space-y-1">
                    {consoleData.retroBootLines.slice(0, bootProgress).map((line, idx) => (
                      <div key={idx} className="flex gap-1">
                        <span className="text-emerald-700 font-bold">&gt;</span>
                        <span>{line}</span>
                      </div>
                    ))}
                  </div>
                  {/* Flashing cursor */}
                  <span className="inline-block w-1.5 h-3 bg-emerald-500 animate-pulse mt-2" />
                </div>
              )}

              {/* Game active state */}
              {powerOn && !booting && selectedGame && (
                <div className="absolute inset-0 bg-slate-950/20 text-slate-200 p-3 flex flex-col justify-between">
                  {/* Game UI HUD */}
                  <div className="flex justify-between items-center border-b border-slate-800 pb-1 text-[9px] font-mono">
                    <span className="text-yellow-400 font-bold truncate max-w-[120px]">{selectedGame.title}</span>
                    <span className="text-emerald-400">SCORE: {gameScore}</span>
                  </div>

                  {/* Micro simulated platformer gameplay visuals inside the CRT screen */}
                  <div className="flex-1 relative bg-slate-950/60 rounded-lg overflow-hidden border border-slate-900 my-1.5">
                    {/* Mario / Platformer simulation template */}
                    {(consoleData.id === 'nes' || consoleData.id === 'snes' || consoleData.id === 'switch' || consoleData.id === 'gamecube') && (
                      <g>
                        {/* Brick grounds */}
                        <div className="absolute bottom-0 left-0 right-0 h-4 bg-orange-950/40 border-t border-orange-500/20 flex gap-0.5">
                          {Array.from({ length: 12 }).map((_, i) => (
                            <div key={i} className="flex-1 h-full bg-orange-900/30 border-r border-orange-950" />
                          ))}
                        </div>
                        {/* Golden coin floating */}
                        <div className="absolute top-1/3 left-1/2 w-3.5 h-3.5 bg-yellow-400 rounded-full animate-bounce flex items-center justify-center border border-yellow-300 text-[6px] text-yellow-950 font-black">
                          $
                        </div>
                        {/* Player block (Mario/Character avatar) */}
                        <div
                          className="absolute w-5 h-5 bg-red-600 rounded flex items-center justify-center border border-red-500 transition-all duration-75"
                          style={{
                            left: `${playerPosition.x}%`,
                            top: `${playerPosition.y}%`,
                            transform: 'translateX(-50%)'
                          }}
                        >
                          {/* Face details */}
                          <div className="w-1 h-1 bg-yellow-300 absolute top-1 right-1" />
                          <div className="w-3 h-1.5 bg-blue-900 absolute bottom-0" />
                        </div>
                      </g>
                    )}

                    {/* Xbox / Shooter simulation template */}
                    {(consoleData.id === 'xbox' || consoleData.id === 'xbox360' || consoleData.id === 'xboxseriesx') && (
                      <g>
                        {/* Glowing neon retro grid bg */}
                        <div className="absolute inset-0 bg-green-950/10 opacity-30 bg-grid-matrix pointer-events-none" />
                        {/* Space Invader Enemy */}
                        <div className="absolute top-1/4 right-1/4 w-6 h-4 bg-purple-600 rounded animate-pulse flex items-center justify-center border border-purple-500 text-[7px] font-bold">
                          👾
                        </div>
                        {/* Lasers fired */}
                        {lasers.map((l) => (
                          <div
                            key={l.id}
                            className="absolute w-2 h-0.5 bg-green-400 animate-pulse"
                            style={{ left: `${l.x}%`, top: `${l.y}%` }}
                          />
                        ))}
                        {/* Master Chief ship block */}
                        <div
                          className="absolute w-6 h-5 bg-emerald-700 rounded-lg flex items-center justify-center border border-emerald-500"
                          style={{
                            left: `${playerPosition.x}%`,
                            top: `${playerPosition.y}%`,
                            transform: 'translateX(-50%)'
                          }}
                        >
                          <div className="w-2.5 h-1.5 bg-amber-500 rounded-sm" /> {/* Visor */}
                        </div>
                      </g>
                    )}

                    {/* PlayStation / Action-Adventure template */}
                    {(consoleData.id === 'ps1' || consoleData.id === 'ps2' || consoleData.id === 'ps3' || consoleData.id === 'ps5') && (
                      <g>
                        {/* Isometric tiles visual mock */}
                        <div className="absolute inset-x-0 bottom-0 top-1/2 bg-slate-900/30 skew-y-3 flex flex-wrap" />
                        {/* Chest or box */}
                        <div className="absolute top-1/2 right-1/3 w-4 h-4 bg-amber-800 border border-amber-950 rounded flex items-center justify-center text-[7px]">
                          📦
                        </div>
                        {/* Crash/Lara/Hero block */}
                        <div
                          className="absolute w-4 h-7 bg-blue-600 rounded flex flex-col items-center justify-start border border-blue-400"
                          style={{
                            left: `${playerPosition.x}%`,
                            top: `${playerPosition.y - 10}%`,
                            transform: 'translateX(-50%)'
                          }}
                        >
                          <div className="w-3 h-3 bg-amber-200 rounded-full" /> {/* Head */}
                          <div className="w-2 h-1 bg-yellow-500 mt-1" /> {/* Bandana */}
                        </div>
                      </g>
                    )}

                    {/* Atari / Sega Retro default template */}
                    {['atari2600', 'genesis', 'wii'].includes(consoleData.id) && (
                      <g>
                        {/* Retro space theme */}
                        <div className="absolute top-4 left-6 w-1 h-1 bg-white rounded-full animate-ping" />
                        <div className="absolute top-10 right-10 w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                        
                        {/* Retro target */}
                        <div className="absolute top-1/3 left-1/3 w-5 h-5 border-2 border-dashed border-red-500 rounded-full flex items-center justify-center animate-spin">
                          <div className="w-1.5 h-1.5 bg-red-500 rounded-full" />
                        </div>

                        {/* Retro Cursor */}
                        <div
                          className="absolute w-4 h-4 bg-amber-400 rounded-sm flex items-center justify-center rotate-45 border border-amber-300"
                          style={{
                            left: `${playerPosition.x}%`,
                            top: `${playerPosition.y}%`,
                            transform: 'translateX(-50%)'
                          }}
                        />
                      </g>
                    )}
                  </div>

                  {/* Controller layout indicators inside screen */}
                  <div className="flex justify-between items-center text-[8px] font-mono text-slate-500">
                    <span>PAD: MOVER</span>
                    <span className="text-emerald-500 animate-pulse">PRESIONA BOTON A!</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Console Bezel bottom panel with buttons */}
          <div className="flex justify-between items-center mt-4 border-t border-stone-800 pt-3">
            {/* POWER BUTTON */}
            <div className="flex items-center gap-2">
              <button
                onClick={handlePowerToggle}
                disabled={!activeCartridge}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all shadow-md ${
                  !activeCartridge
                    ? 'bg-stone-800 text-stone-600 border border-stone-900 cursor-not-allowed'
                    : powerOn
                    ? 'bg-red-600 hover:bg-red-500 text-white border-2 border-red-700'
                    : 'bg-stone-950 hover:bg-stone-900 text-red-500 border border-stone-800'
                }`}
                title={powerOn ? 'Apagar Consola' : 'Encender Consola'}
                id="btn-power-console"
              >
                <Power className="w-5 h-5" />
              </button>
              <div className="flex flex-col text-[8px] font-mono text-stone-500">
                <span>SYSTEM</span>
                <span className={powerOn ? 'text-red-500 font-bold animate-pulse' : 'text-stone-600'}>
                  {powerOn ? '● READY' : '○ STANDBY'}
                </span>
              </div>
            </div>

            {/* Mute button */}
            <div className="flex items-center gap-2">
              <span className="text-[7px] font-mono text-stone-500 text-right leading-none">
                SIMULADOR<br />DE AUDIO
              </span>
              <button
                onClick={() => setSoundMuted(!soundMuted)}
                className={`px-2 py-1 rounded border text-[9px] font-mono transition-all ${
                  !soundMuted
                    ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
                    : 'bg-stone-900 border-stone-950 text-stone-600'
                }`}
                id="btn-toggle-arcade-mute"
              >
                {soundMuted ? 'MUTED' : 'AUDIO ON'}
              </button>
            </div>
          </div>
        </div>

        {/* The classic retro physical style Gamepad Controller */}
        <div className="w-full max-w-sm bg-stone-900 border-4 border-stone-800 rounded-3xl p-5 mt-5 shadow-lg flex flex-col" id="arcade-gamepad">
          {/* Brand/Decorator lines */}
          <div className="h-1 bg-gradient-to-r from-red-500 via-yellow-500 to-blue-500 rounded-full mb-4 opacity-70" />
          
          <div className="flex justify-between items-center">
            {/* The D-pad Cross */}
            <div className="relative w-24 h-24 flex items-center justify-center bg-stone-950 rounded-full border border-stone-850 p-2">
              {/* Horizontal line */}
              <div className="absolute w-20 h-7 bg-stone-800 rounded-md shadow-inner" />
              {/* Vertical line */}
              <div className="absolute w-7 h-20 bg-stone-800 rounded-md shadow-inner" />
              {/* Central hub */}
              <div className="absolute w-7 h-7 bg-stone-850 rounded-full z-10" />

              {/* D-Pad Buttons */}
              {/* UP */}
              <button
                onClick={() => handleControlPress('up')}
                className="absolute top-1.5 w-7 h-6 hover:bg-stone-700/80 active:bg-emerald-500/30 rounded-t z-20 flex items-center justify-center text-stone-600"
                title="Arriba"
                id="pad-up"
              >
                ▲
              </button>
              {/* DOWN */}
              <button
                onClick={() => handleControlPress('down')}
                className="absolute bottom-1.5 w-7 h-6 hover:bg-stone-700/80 active:bg-emerald-500/30 rounded-b z-20 flex items-center justify-center text-stone-600"
                title="Abajo"
                id="pad-down"
              >
                ▼
              </button>
              {/* LEFT */}
              <button
                onClick={() => handleControlPress('left')}
                className="absolute left-1.5 w-6 h-7 hover:bg-stone-700/80 active:bg-emerald-500/30 rounded-l z-20 flex items-center justify-center text-stone-600"
                title="Izquierda"
                id="pad-left"
              >
                ◀
              </button>
              {/* RIGHT */}
              <button
                onClick={() => handleControlPress('right')}
                className="absolute right-1.5 w-6 h-7 hover:bg-stone-700/80 active:bg-emerald-500/30 rounded-r z-20 flex items-center justify-center text-stone-600"
                title="Derecha"
                id="pad-right"
              >
                ▶
              </button>
            </div>

            {/* Select/Start center bars */}
            <div className="flex gap-3 justify-center items-center h-12">
              <div className="flex flex-col items-center">
                <button
                  onClick={() => handleControlPress('Start')}
                  className="w-10 h-2.5 bg-stone-800 hover:bg-stone-700 active:bg-stone-600 rounded-full rotate-[-25deg] shadow-md border border-stone-700"
                  id="btn-gamepad-select"
                />
                <span className="text-[7px] font-mono text-stone-500 uppercase mt-1">SELECT</span>
              </div>
              <div className="flex flex-col items-center">
                <button
                  onClick={() => handleControlPress('Start')}
                  className="w-10 h-2.5 bg-stone-800 hover:bg-stone-700 active:bg-stone-600 rounded-full rotate-[-25deg] shadow-md border border-stone-700"
                  id="btn-gamepad-start"
                />
                <span className="text-[7px] font-mono text-stone-500 uppercase mt-1">START</span>
              </div>
            </div>

            {/* Action buttons A/B */}
            <div className="flex gap-4 items-center h-24">
              <div className="flex flex-col items-center">
                <button
                  onClick={() => handleControlPress('B')}
                  className="w-11 h-11 bg-red-600 hover:bg-red-500 active:scale-95 rounded-full shadow-lg border border-red-700 flex items-center justify-center text-sm font-black text-red-950 font-sans"
                  title="Botón B"
                  id="btn-gamepad-b"
                >
                  B
                </button>
                <span className="text-[8px] font-mono text-stone-500 mt-1">RAPID</span>
              </div>
              <div className="flex flex-col items-center">
                <button
                  onClick={() => handleControlPress('A')}
                  className="w-11 h-11 bg-red-600 hover:bg-red-500 active:scale-95 rounded-full shadow-lg border border-red-700 flex items-center justify-center text-sm font-black text-red-950 font-sans"
                  title="Botón A"
                  id="btn-gamepad-a"
                >
                  A
                </button>
                <span className="text-[8px] font-mono text-stone-500 mt-1">ACCION</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
