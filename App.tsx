import React, { useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { Flashcard } from './components/Flashcard';
import { AppState, Topic, Word } from './types';
import { generateWords } from './services/geminiService';
import { saveProgress } from './services/storageService';
import { Loader2, ArrowLeft } from 'lucide-react';
import { Button } from './components/Button';

export default function App() {
  const [view, setView] = useState<AppState['currentView']>('dashboard');
  const [currentWords, setCurrentWords] = useState<Word[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const [sessionComplete, setSessionComplete] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const startSession = async (topic: Topic) => {
    setLoading(true);
    setError(null);
    try {
      const words = await generateWords(topic, 5);
      if (words.length === 0) {
        setError("暂时无法生成单词，请检查网络连接或 API Key。");
      } else {
        setCurrentWords(words);
        setCurrentIndex(0);
        setSessionComplete(false);
        setView('learning');
      }
    } catch (err) {
      setError("发生意外错误。");
    } finally {
      setLoading(false);
    }
  };

  const handleCardResult = (result: 'fail' | 'hard' | 'good' | 'easy') => {
    const currentWord = currentWords[currentIndex];
    saveProgress(currentWord.term, result);

    if (currentIndex < currentWords.length - 1) {
      setTimeout(() => {
        setCurrentIndex(prev => prev + 1);
      }, 150);
    } else {
      setSessionComplete(true);
    }
  };

  const returnToDashboard = () => {
    setView('dashboard');
    setCurrentWords([]);
    setSessionComplete(false);
  };

  // Loading Screen
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
        <Loader2 className="w-12 h-12 text-indigo-600 animate-spin mb-4" />
        <h2 className="text-xl font-semibold text-slate-800">正在生成课程...</h2>
        <p className="text-slate-500 text-center mt-2 max-w-xs">AI 正在为您精选词汇、释义和例句。</p>
      </div>
    );
  }

  // Dashboard View
  if (view === 'dashboard') {
    return (
      <div className="min-h-screen bg-slate-50 pb-10">
        <Dashboard onStartSession={startSession} />
        {error && (
            <div className="max-w-md mx-auto px-6 mt-4">
                <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm text-center border border-red-100">
                    {error}
                </div>
            </div>
        )}
      </div>
    );
  }

  // Session Complete View
  if (sessionComplete) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 animate-in zoom-in-95 duration-300">
        <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 max-w-sm w-full text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">🎉</span>
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">本次学习完成！</h2>
            <p className="text-slate-500 mb-8">你已经成功复习了 {currentWords.length} 个单词，继续保持！</p>
            <Button onClick={returnToDashboard} className="w-full">
                返回主页
            </Button>
        </div>
      </div>
    );
  }

  // Learning/Flashcard View
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="px-4 py-4 flex items-center justify-between sticky top-0 bg-slate-50/80 backdrop-blur-sm z-50">
        <button onClick={returnToDashboard} className="p-2 -ml-2 text-slate-500 hover:text-slate-900 transition-colors">
            <ArrowLeft className="w-6 h-6" />
        </button>
        <div className="flex-1 mx-4">
            <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
                <div 
                    className="h-full bg-indigo-500 transition-all duration-300 ease-out"
                    style={{ width: `${((currentIndex) / currentWords.length) * 100}%` }}
                />
            </div>
        </div>
        <span className="text-sm font-medium text-slate-500 w-12 text-right">
            {currentIndex + 1} / {currentWords.length}
        </span>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center p-4 -mt-10">
        {currentWords[currentIndex] && (
            <Flashcard 
                word={currentWords[currentIndex]} 
                onResult={handleCardResult}
                isLast={currentIndex === currentWords.length - 1}
            />
        )}
      </main>
    </div>
  );
}