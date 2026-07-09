import React, { useState } from 'react';
import { TRIVIA_QUESTIONS } from '../data';
import { Trophy, HelpCircle, ArrowRight, RotateCcw, Volume2, VolumeX, CheckCircle, XCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Web Audio API Retro Sound synthesizer
const playRetroSound = (type: 'correct' | 'incorrect' | 'click' | 'complete' | 'levelUp') => {
  try {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();

    if (type === 'click') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(440, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(110, ctx.currentTime + 0.1);
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.1);
    } else if (type === 'correct') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
      osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.08); // E5
      osc.frequency.setValueAtTime(783.99, ctx.currentTime + 0.16); // G5
      osc.frequency.setValueAtTime(1046.50, ctx.currentTime + 0.24); // C6
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.45);
    } else if (type === 'incorrect') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(150, ctx.currentTime);
      osc.frequency.setValueAtTime(110, ctx.currentTime + 0.15);
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.45);
    } else if (type === 'complete') {
      // Retro triumphant chord
      const freqs = [261.63, 329.63, 392.00, 523.25];
      freqs.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.05);
        osc.frequency.exponentialRampToValueAtTime(freq * 2, ctx.currentTime + 0.3 + idx * 0.05);
        gain.gain.setValueAtTime(0.05, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.7);
      });
    }
  } catch (error) {
    console.warn('Audio context failed to initialize or was blocked by browser policies.', error);
  }
};

export const ConsoleQuiz: React.FC = () => {
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [quizComplete, setQuizComplete] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  const question = TRIVIA_QUESTIONS[currentIdx];

  const handleSelectOption = (index: number) => {
    if (isAnswered) return;
    if (soundEnabled) playRetroSound('click');
    setSelectedOpt(index);
  };

  const handleSubmitAnswer = () => {
    if (selectedOpt === null || isAnswered) return;
    
    setIsAnswered(true);
    const isCorrect = selectedOpt === question.answerIndex;
    if (isCorrect) {
      setScore((prev) => prev + 1);
      if (soundEnabled) playRetroSound('correct');
    } else {
      if (soundEnabled) playRetroSound('incorrect');
    }
  };

  const handleNextQuestion = () => {
    if (currentIdx < TRIVIA_QUESTIONS.length - 1) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOpt(null);
      setIsAnswered(false);
    } else {
      setQuizComplete(true);
      if (soundEnabled) playRetroSound('complete');
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOpt(null);
    setIsAnswered(false);
    setScore(0);
    setQuizComplete(false);
    if (soundEnabled) playRetroSound('click');
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden" id="retro-trivia-module">
      {/* Absolute CRT lines scanline effect overlay */}
      <div className="absolute inset-0 bg-scanlines pointer-events-none opacity-[0.03]" />
      
      {/* Header controls */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 rounded-lg">
            <Trophy className="w-5 h-5 animate-bounce" />
          </div>
          <div>
            <h2 className="text-lg font-bold">Trivia Retro de Consolas</h2>
            <p className="text-xs text-slate-400">Demuestra tus conocimientos sobre la historia del hardware gamer.</p>
          </div>
        </div>

        {/* Audio control button */}
        <button
          onClick={() => setSoundEnabled(!soundEnabled)}
          className={`p-2 rounded-lg border transition-all ${
            soundEnabled
              ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
              : 'bg-slate-950 border-slate-850 text-slate-500'
          }`}
          title={soundEnabled ? 'Silenciar sonidos retro' : 'Activar sonidos retro'}
          id="toggle-quiz-sound"
        >
          {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
        </button>
      </div>

      <AnimatePresence mode="wait">
        {!quizComplete ? (
          <motion.div
            key={`question-${currentIdx}`}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
            id={`quiz-question-card-${currentIdx}`}
          >
            {/* Question Progress bar */}
            <div>
              <div className="flex justify-between text-xs font-mono text-slate-400 mb-1.5">
                <span>PREGUNTA {currentIdx + 1} de {TRIVIA_QUESTIONS.length}</span>
                <span>PUNTOS: {score}</span>
              </div>
              <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden border border-slate-850">
                <div
                  className="bg-emerald-500 h-full transition-all duration-300"
                  style={{ width: `${((currentIdx + 1) / TRIVIA_QUESTIONS.length) * 100}%` }}
                />
              </div>
            </div>

            {/* Question Text */}
            <div className="flex gap-3 items-start bg-slate-950 p-4 rounded-xl border border-slate-850">
              <HelpCircle className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
              <p className="text-sm md:text-base font-semibold leading-relaxed text-slate-200">
                {question.question}
              </p>
            </div>

            {/* Options list */}
            <div className="space-y-2">
              {question.options.map((option, idx) => {
                let buttonStyle = 'bg-slate-950/80 border-slate-850 hover:border-slate-700 text-slate-300';
                let iconToRender = null;

                if (isAnswered) {
                  const isThisCorrect = idx === question.answerIndex;
                  const isThisSelected = idx === selectedOpt;

                  if (isThisCorrect) {
                    buttonStyle = 'bg-emerald-500/10 border-emerald-500 text-emerald-400 font-bold';
                    iconToRender = <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />;
                  } else if (isThisSelected) {
                    buttonStyle = 'bg-red-500/10 border-red-500 text-red-400';
                    iconToRender = <XCircle className="w-4 h-4 text-red-400 shrink-0" />;
                  } else {
                    buttonStyle = 'bg-slate-955/50 border-slate-900 text-slate-500';
                  }
                } else {
                  if (idx === selectedOpt) {
                    buttonStyle = 'bg-emerald-500/5 border-emerald-500 text-emerald-400 font-semibold';
                  }
                }

                return (
                  <button
                    key={option}
                    disabled={isAnswered}
                    onClick={() => handleSelectOption(idx)}
                    className={`w-full text-left p-3.5 rounded-xl border text-xs md:text-sm transition-all flex justify-between items-center gap-3 ${buttonStyle}`}
                    id={`opt-${idx}`}
                  >
                    <span>{option}</span>
                    {iconToRender}
                  </button>
                );
              })}
            </div>

            {/* Answer feedback & explanation */}
            {isAnswered && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-4 rounded-xl border text-xs leading-relaxed ${
                  selectedOpt === question.answerIndex
                    ? 'bg-emerald-950/25 border-emerald-800/30 text-emerald-300'
                    : 'bg-red-950/25 border-red-800/30 text-red-300'
                }`}
                id="answer-explanation"
              >
                <div className="font-bold uppercase tracking-wider mb-1 font-mono text-[10px]">
                  {selectedOpt === question.answerIndex ? '¡Excelente respuesta!' : 'Respuesta incorrecta'}
                </div>
                <p>{question.explanation}</p>
              </motion.div>
            )}

            {/* Action buttons */}
            <div className="flex justify-end pt-2">
              {!isAnswered ? (
                <button
                  disabled={selectedOpt === null}
                  onClick={handleSubmitAnswer}
                  className={`px-5 py-2.5 rounded-xl text-xs md:text-sm font-semibold flex items-center gap-2 transition-all ${
                    selectedOpt === null
                      ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                      : 'bg-emerald-500 text-slate-950 font-bold hover:bg-emerald-400 hover:scale-[1.02] shadow-lg shadow-emerald-500/20'
                  }`}
                  id="btn-submit-answer"
                >
                  Confirmar Respuesta
                </button>
              ) : (
                <button
                  onClick={handleNextQuestion}
                  className="bg-emerald-500 text-slate-955 px-5 py-2.5 rounded-xl text-xs md:text-sm font-bold flex items-center gap-2 hover:bg-emerald-400 hover:scale-[1.02] transition-all shadow-lg shadow-emerald-500/20"
                  id="btn-next-question"
                >
                  {currentIdx === TRIVIA_QUESTIONS.length - 1 ? 'Finalizar Trivia' : 'Siguiente Pregunta'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="quiz-completion"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-8 space-y-6"
            id="quiz-completion-panel"
          >
            <div className="w-20 h-20 bg-yellow-500/10 border-2 border-yellow-500/30 text-yellow-400 rounded-full flex items-center justify-center mx-auto shadow-lg shadow-yellow-500/15">
              <Trophy className="w-10 h-10 animate-pulse" />
            </div>

            <div>
              <h3 className="text-xl font-bold font-sans">¡Trivia Completada!</h3>
              <p className="text-slate-400 text-xs mt-2 max-w-sm mx-auto leading-relaxed">
                Has puesto a prueba tus conocimientos sobre la evolución de las videoconsolas clásicas y modernas.
              </p>
            </div>

            {/* Big circular score */}
            <div className="p-4 inline-block bg-slate-950 border border-slate-850 rounded-2xl">
              <div className="text-[10px] text-slate-500 uppercase tracking-widest font-mono">Tu Puntuación</div>
              <div className="text-4xl md:text-5xl font-mono font-black mt-2 text-emerald-400">
                {score} / {TRIVIA_QUESTIONS.length}
              </div>
              <div className="text-[10px] text-slate-400 mt-1">
                {score === TRIVIA_QUESTIONS.length
                  ? '¡Perfecto! Eres un historiador maestro de consolas.'
                  : score >= TRIVIA_QUESTIONS.length / 2
                  ? '¡Muy bien! Tienes excelentes bases gamer.'
                  : 'Sigue investigando el museo para subir tu nivel.'}
              </div>
            </div>

            <div>
              <button
                onClick={handleRestart}
                className="bg-emerald-500 text-slate-955 px-6 py-3 rounded-xl text-xs md:text-sm font-bold flex items-center gap-2 mx-auto hover:bg-emerald-400 hover:scale-[1.02] transition-all shadow-lg shadow-emerald-500/20"
                id="btn-restart-quiz"
              >
                <RotateCcw className="w-4 h-4" />
                Intentar de nuevo
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
