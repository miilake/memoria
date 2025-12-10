import React, { useState } from 'react';
import { Word } from '../types';
import { Volume2, RotateCcw } from 'lucide-react';
import { Button } from './Button';

interface FlashcardProps {
  word: Word;
  onResult: (result: 'fail' | 'hard' | 'good' | 'easy') => void;
  isLast: boolean;
}

export const Flashcard: React.FC<FlashcardProps> = ({ word, onResult, isLast }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  // Reset flip state when word changes
  React.useEffect(() => {
    setIsFlipped(false);
  }, [word]);

  const handleFlip = () => setIsFlipped(!isFlipped);

  const speak = (e: React.MouseEvent) => {
    e.stopPropagation();
    const utterance = new SpeechSynthesisUtterance(word.term);
    utterance.lang = 'en-US';
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] w-full max-w-md mx-auto p-4">
      {/* Card Container */}
      <div 
        className="relative w-full h-80 perspective-1000 cursor-pointer group"
        onClick={handleFlip}
      >
        <div className={`relative w-full h-full duration-500 transform-style-3d transition-all ${isFlipped ? 'rotate-y-180' : ''}`}>
          
          {/* Front Face */}
          <div className="absolute w-full h-full bg-white rounded-3xl shadow-xl border border-slate-100 p-8 flex flex-col items-center justify-center backface-hidden z-20">
            <span className="text-sm uppercase tracking-widest text-indigo-500 font-semibold mb-6">Word</span>
            <h2 className="text-4xl font-serif font-bold text-slate-900 mb-4 text-center">{word.term}</h2>
            <div className="flex items-center gap-3 bg-slate-50 px-4 py-2 rounded-full">
              <span className="text-slate-500 font-mono text-lg">{word.pronunciation}</span>
              <button onClick={speak} className="p-1 hover:bg-slate-200 rounded-full transition-colors">
                <Volume2 className="w-5 h-5 text-indigo-600" />
              </button>
            </div>
            <p className="absolute bottom-8 text-slate-400 text-sm animate-pulse">点击翻转</p>
          </div>

          {/* Back Face */}
          <div className="absolute w-full h-full bg-slate-900 rounded-3xl shadow-xl p-8 flex flex-col items-center justify-center backface-hidden rotate-y-180 text-white z-10">
             <div className="flex-1 flex flex-col items-center justify-center w-full">
                <span className="text-xs uppercase tracking-widest text-indigo-400 font-semibold mb-2">释义</span>
                <p className="text-lg font-medium text-center mb-6 leading-relaxed">{word.definition}</p>
                
                <div className="w-full h-px bg-slate-700 mb-6"></div>
                
                <span className="text-xs uppercase tracking-widest text-teal-400 font-semibold mb-2">例句</span>
                <p className="text-slate-300 text-center italic mb-2">"{word.exampleSentence}"</p>
                <p className="text-slate-500 text-sm text-center">({word.exampleTranslation})</p>
             </div>
          </div>

        </div>
      </div>

      {/* Controls */}
      <div className={`mt-8 w-full transition-opacity duration-300 ${isFlipped ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div className="grid grid-cols-4 gap-2">
            <button 
                onClick={() => onResult('fail')}
                className="flex flex-col items-center p-3 rounded-xl bg-rose-100 text-rose-700 hover:bg-rose-200 transition-colors"
            >
                <span className="text-sm font-bold">忘记</span>
                <span className="text-xs opacity-75">1分钟</span>
            </button>
            <button 
                onClick={() => onResult('hard')}
                className="flex flex-col items-center p-3 rounded-xl bg-orange-100 text-orange-700 hover:bg-orange-200 transition-colors"
            >
                <span className="text-sm font-bold">困难</span>
                <span className="text-xs opacity-75">1天</span>
            </button>
            <button 
                onClick={() => onResult('good')}
                className="flex flex-col items-center p-3 rounded-xl bg-blue-100 text-blue-700 hover:bg-blue-200 transition-colors"
            >
                <span className="text-sm font-bold">记得</span>
                <span className="text-xs opacity-75">3天</span>
            </button>
            <button 
                onClick={() => onResult('easy')}
                className="flex flex-col items-center p-3 rounded-xl bg-emerald-100 text-emerald-700 hover:bg-emerald-200 transition-colors"
            >
                <span className="text-sm font-bold">简单</span>
                <span className="text-xs opacity-75">7天</span>
            </button>
        </div>
      </div>

      {!isFlipped && (
          <div className="mt-8 h-[76px] flex items-center text-slate-400 text-sm gap-2">
              <RotateCcw className="w-4 h-4" />
              <span>复习中...</span>
          </div>
      )}
    </div>
  );
};