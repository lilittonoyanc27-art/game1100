import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Hash, 
  Search, 
  Languages, 
  Lock, 
  RotateCcw, 
  ChevronRight, 
  Play, 
  Trophy,
  CheckCircle2,
  XCircle,
  LayoutGrid
} from 'lucide-react';
import { 
  ORDINAL_DATA, 
  NUMBERS_GUESSING, 
  TRANSLATIONS_DATA, 
  INVARIABLE_WORDS,
  APP_COLORS,
  Exercise
} from './constants';

type GameType = 'ordinal' | 'guessing' | 'translation' | 'invariable' | null;

export default function App() {
  const [game, setGame] = useState<GameType>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const [isFinished, setIsFinished] = useState(false);

  const currentQuestions = useMemo(() => {
    switch (game) {
      case 'ordinal': return ORDINAL_DATA;
      case 'guessing': return NUMBERS_GUESSING;
      case 'translation': return TRANSLATIONS_DATA;
      case 'invariable': return INVARIABLE_WORDS;
      default: return [];
    }
  }, [game]);

  const handleAnswer = (idx: number) => {
    if (feedback) return;

    if (idx === currentQuestions[currentIndex].correctIndex) {
      setScore(s => s + 1);
      setFeedback('correct');
    } else {
      setFeedback('incorrect');
    }

    setTimeout(() => {
      setFeedback(null);
      if (currentIndex < currentQuestions.length - 1) {
        setCurrentIndex(i => i + 1);
      } else {
        setIsFinished(true);
      }
    }, 1500);
  };

  const resetGame = () => {
    setGame(null);
    setCurrentIndex(0);
    setScore(0);
    setFeedback(null);
    setIsFinished(false);
  };

  const getGameTitle = () => {
    switch (game) {
      case 'ordinal': return 'Կարգային Թվեր';
      case 'guessing': return 'Գուշակիր Թիվը';
      case 'translation': return 'Թարգմանություն';
      case 'invariable': return 'Անփոփոխ Բառեր';
      default: return '';
    }
  };

  return (
    <div className="min-h-screen bg-[#eff6ff] font-sans selection:bg-blue-200 overflow-x-hidden">
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <motion.div 
          animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute -top-24 -right-24 w-96 h-96 bg-yellow-200/50 rounded-full blur-3xl" 
        />
        <motion.div 
          animate={{ scale: [1.2, 1, 1.2], rotate: [0, -90, 0] }}
          transition={{ duration: 25, repeat: Infinity }}
          className="absolute -bottom-24 -left-24 w-96 h-96 bg-orange-200/50 rounded-full blur-3xl" 
        />
      </div>

      <AnimatePresence mode="wait">
        {!game ? (
          <motion.div 
            key="selection"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -20 }}
            className="relative z-10 p-6 max-w-5xl mx-auto min-h-screen flex flex-col justify-center"
          >
            <div className="text-center mb-16">
              <motion.h1 
                initial={{ y: -20 }}
                animate={{ y: 0 }}
                className="text-5xl md:text-7xl font-black mb-4 tracking-tighter"
              >
                <span className="text-blue-600">ԻՍՊԱՆԵՐԵՆԻ</span> <br/>
                <span className="text-orange-500">ԽԱՂԱՇԽԱՐՀ</span>
              </motion.h1>
              <p className="text-slate-500 font-medium text-lg">Ընտրիր խաղը և սկսիր սովորել</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { id: 'ordinal', title: 'Կարգային Թվեր', icon: <Hash />, color: 'bg-blue-500', desc: 'Primero, Segundo...' },
                { id: 'guessing', title: 'Գուշակիր Թիվը', icon: <Search />, color: 'bg-yellow-500', desc: 'Թվերի իմացության թեստ' },
                { id: 'translation', title: 'Թարգմանություն', icon: <Languages />, color: 'bg-orange-500', desc: 'Իսպաներենից հայերեն' },
                { id: 'invariable', title: 'Անփոփոխ Բառեր', icon: <Lock />, color: 'bg-blue-800', desc: 'Բառեր, որ չեն փոխվում' },
              ].map((item) => (
                <motion.button
                  key={item.id}
                  whileHover={{ scale: 1.02, y: -5 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setGame(item.id as GameType)}
                  className="group bg-white p-8 rounded-[2.5rem] shadow-xl border-2 border-transparent hover:border-blue-100 flex items-center gap-6 text-left transition-all"
                >
                  <div className={`${item.color} p-5 rounded-2xl text-white`}>
                    {React.cloneElement(item.icon as React.ReactElement<any>, { size: 32 })}
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-slate-800 mb-1">{item.title}</h3>
                    <p className="text-slate-500 font-medium">{item.desc}</p>
                  </div>
                  <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity">
                    <Play className="text-blue-600 fill-current" />
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        ) : isFinished ? (
          <motion.div 
            key="finish"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative z-10 min-h-screen flex flex-col items-center justify-center p-6 text-center"
          >
            <div className="bg-white p-12 md:p-24 rounded-[4rem] shadow-2xl border-4 border-blue-100 max-w-2xl w-full">
              <Trophy className="w-24 h-24 text-yellow-400 mx-auto mb-8 drop-shadow-lg" />
              <h2 className="text-4xl md:text-6xl font-black text-slate-800 mb-6 uppercase tracking-tighter">ԱՎԱՐՏՎԵՑ!</h2>
              <div className="text-7xl font-black text-blue-600 mb-4">{score} / {currentQuestions.length}</div>
              <p className="text-slate-500 mb-12 text-xl font-medium">Գերազանց աշխատանք:</p>
              
              <div className="flex flex-col gap-4">
                <button 
                  onClick={() => {
                    setCurrentIndex(0);
                    setScore(0);
                    setIsFinished(false);
                  }}
                  className="w-full py-6 bg-blue-600 text-white rounded-3xl font-black text-xl hover:bg-blue-700 transition-all flex items-center justify-center gap-4 shadow-xl"
                >
                  <RotateCcw /> ՆՈՐԻՑ
                </button>
                <button 
                  onClick={resetGame}
                  className="w-full py-6 bg-slate-100 text-slate-600 rounded-3xl font-black text-xl hover:bg-slate-200 transition-all flex items-center justify-center gap-4"
                >
                  <LayoutGrid /> ՄԵՆՅՈՒ
                </button>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="game"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="relative z-10 min-h-screen flex flex-col p-6 max-w-4xl mx-auto"
          >
            {/* Game Header */}
            <header className="flex items-center justify-between mb-12 bg-white p-6 rounded-3xl shadow-lg">
              <button 
                onClick={resetGame}
                className="p-3 bg-slate-50 rounded-xl text-slate-400 hover:text-blue-600 transition-colors"
              >
                <RotateCcw size={20} />
              </button>
              <div className="text-center">
                <div className="text-[10px] font-black text-blue-600 uppercase tracking-widest leading-none mb-1">{getGameTitle()}</div>
                <div className="font-bold">{currentIndex + 1} / {currentQuestions.length}</div>
              </div>
              <div className="flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-full">
                <Trophy size={16} className="text-blue-600" />
                <span className="font-black text-blue-600">{score}</span>
              </div>
            </header>

            {/* Progress Bar */}
            <div className="w-full h-3 bg-white rounded-full mb-12 overflow-hidden shadow-inner">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${(currentIndex / currentQuestions.length) * 100}%` }}
                className="h-full bg-gradient-to-r from-blue-500 to-yellow-500"
              />
            </div>

            {/* Question Card */}
            <div className="flex-1 flex flex-col justify-center">
              <motion.div 
                key={currentIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white p-8 md:p-16 rounded-[3rem] shadow-2xl border-2 border-blue-50 text-center relative overflow-hidden"
              >
                {/* Feedback Overlays */}
                <AnimatePresence>
                  {feedback === 'correct' && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-white/90 z-20 flex flex-col items-center justify-center pointer-events-none"
                    >
                      <CheckCircle2 size={80} className="text-green-500 mb-4" />
                      <div className="text-3xl font-black text-green-500 uppercase tracking-tighter">ՃԻՇՏ Է!</div>
                    </motion.div>
                  )}
                  {feedback === 'incorrect' && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-white/90 z-20 flex flex-col items-center justify-center pointer-events-none"
                    >
                      <XCircle size={80} className="text-red-500 mb-4" />
                      <div className="text-3xl font-black text-red-500 uppercase tracking-tighter">ՍԽԱԼ Է...</div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="text-slate-400 font-black uppercase tracking-widest text-xs mb-8">
                  {game === 'invariable' ? 'Գտիր անփոփոխ բառը' : 'Ո՞րն է ճիշտ թարգմանությունը'}
                </div>

                <h2 className="text-5xl md:text-7xl font-black text-slate-800 mb-16 tracking-tighter">
                  {currentQuestions[currentIndex].question}
                </h2>

                <div className="grid grid-cols-1 gap-4">
                  {currentQuestions[currentIndex].options.map((option, idx) => (
                    <motion.button
                      key={idx}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleAnswer(idx)}
                      className="w-full p-6 text-xl md:text-2xl font-black rounded-2xl bg-slate-50 border-2 border-slate-100 hover:border-blue-300 hover:bg-blue-50 text-slate-600 transition-all flex items-center justify-between px-10 group"
                    >
                      <span>{option}</span>
                      <ChevronRight className="text-slate-300 group-hover:text-blue-500 transition-colors" />
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
