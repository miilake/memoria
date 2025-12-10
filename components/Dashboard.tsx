import React, { useEffect, useState } from 'react';
import { Topic } from '../types';
import { Button } from './Button';
import { getStats } from '../services/storageService';
import { BookOpen, TrendingUp, RefreshCw, Layers } from 'lucide-react';

interface DashboardProps {
  onStartSession: (topic: Topic) => void;
}

const TOPICS: Topic[] = ['托福 (TOEFL)', '雅思 (IELTS)', '研究生考试英语', '日常对话', '旅游出行', '科技互联网', '学术英语'];

export const Dashboard: React.FC<DashboardProps> = ({ onStartSession }) => {
  const [stats, setStats] = useState(getStats());

  useEffect(() => {
    setStats(getStats());
  }, []);

  return (
    <div className="max-w-md mx-auto p-6 space-y-8 animate-in fade-in duration-500">
      <header className="text-center space-y-2 mt-4">
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight flex items-center justify-center gap-2">
           <BookOpen className="w-8 h-8 text-indigo-600" />
           Memoria
        </h1>
        <p className="text-slate-500">AI 驱动的智能单词记忆助手</p>
      </header>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center justify-center text-center">
          <span className="text-sm text-slate-500 font-medium mb-1">累计学习</span>
          <span className="text-3xl font-bold text-indigo-600">{stats.totalLearned}</span>
        </div>
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center justify-center text-center">
          <span className="text-sm text-slate-500 font-medium mb-1">已掌握</span>
          <span className="text-3xl font-bold text-teal-600">{stats.mastered}</span>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center gap-2 mb-2">
            <Layers className="w-5 h-5 text-indigo-500" />
            <h2 className="text-lg font-semibold text-slate-800">开始学习</h2>
        </div>
        
        <div className="grid grid-cols-1 gap-3">
          {TOPICS.map((topic) => (
            <button
              key={topic}
              onClick={() => onStartSession(topic)}
              className="group relative flex items-center justify-between p-4 bg-white rounded-xl border border-slate-200 shadow-sm hover:border-indigo-300 hover:shadow-md transition-all text-left"
            >
              <span className="font-medium text-slate-700 group-hover:text-indigo-700">{topic}</span>
              <div className="bg-slate-50 rounded-full p-2 group-hover:bg-indigo-50 transition-colors">
                 <TrendingUp className="w-4 h-4 text-slate-400 group-hover:text-indigo-500" />
              </div>
            </button>
          ))}
        </div>
      </div>

      {stats.toReview > 0 && (
         <div className="bg-orange-50 p-4 rounded-xl border border-orange-100 flex items-center justify-between">
            <div>
                <p className="font-medium text-orange-800">需要复习</p>
                <p className="text-sm text-orange-600">你有 {stats.toReview} 个单词待复习</p>
            </div>
            <Button variant="secondary" className="px-3 py-2 text-sm" onClick={() => onStartSession('日常对话')}>
                <RefreshCw className="w-4 h-4 mr-1" /> 开始复习
            </Button>
         </div>
      )}
    </div>
  );
};