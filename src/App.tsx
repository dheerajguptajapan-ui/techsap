import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShoppingBag, 
  BookOpen, 
  CheckCircle2, 
  ChevronRight, 
  ArrowLeft,
  Info,
  Table as TableIcon,
  Zap,
  Globe,
  Settings,
  LayoutDashboard
} from 'lucide-react';
import { SD_TOPICS, Topic } from './data/sd_content';
import { MM_TOPICS } from './data/mm_content';
import { FICO_TOPICS } from './data/fico_content';
import { PP_TOPICS } from './data/pp_content';
import { WM_TOPICS } from './data/wm_content';

type AppState = 'dashboard' | 'topic-detail' | 'quiz';

export default function App() {
  const [lang, setLang] = useState<'en' | 'jp'>('en');
  const [view, setView] = useState<AppState>('dashboard');
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [selectedIndices, setSelectedIndices] = useState<number[]>([]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const t = (en: string, jp: string) => (lang === 'en' ? en : jp);

  const handleTopicClick = (topic: Topic) => {
    setSelectedTopic(topic);
    setView('topic-detail');
    window.scrollTo(0, 0);
  };

  const handleStartQuiz = () => {
    setView('quiz');
    setSelectedIndices([]);
    setIsSubmitted(false);
    window.scrollTo(0, 0);
  };

  const handleOptionToggle = (index: number) => {
    if (isSubmitted) return;
    setSelectedIndices(prev => 
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
    );
  };

  const handleSubmit = () => {
    if (!selectedTopic) return;
    const correct = selectedTopic.questions[0].correctIndices;
    const isRight = selectedIndices.length === correct.length && 
                    selectedIndices.every(i => correct.includes(i));
    setIsCorrect(isRight);
    setIsSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#f2f0eb]">
      {/* Global Nav */}
      <nav className="sticky top-0 bg-white shadow-[0_1px_3px_rgba(0,0,0,0.1)] h-[83px] md:h-[99px] z-50 flex items-center px-4 md:px-[40px] justify-between">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView('dashboard')}>
            <div className="w-10 h-10 bg-[#006241] rounded-full flex items-center justify-center">
              <Zap className="text-white" size={20} />
            </div>
            <span className="font-bold text-[1.9rem] tracking-tighter uppercase text-[#006241]">SAP Mastery</span>
          </div>
          <div className="hidden md:flex gap-6 font-bold text-[1.4rem] uppercase tracking-widest text-black/87">
            <span className="cursor-pointer hover:text-[#00754A] transition-colors">Modules</span>
            <span className="cursor-pointer hover:text-[#00754A] transition-colors">Career</span>
            <span className="cursor-pointer hover:text-[#00754A] transition-colors">Resources</span>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setLang(lang === 'en' ? 'jp' : 'en')}
            className="flex items-center gap-2 font-bold text-[1.4rem] hover:text-[#00754A]"
          >
            <Globe size={18} />
            {lang === 'en' ? '日本語' : 'English'}
          </button>
          <button className="hidden md:block btn-sb-outline text-[1.4rem] px-6">Sign In</button>
          <button className="btn-sb-primary bg-black border-black text-[1.4rem] px-6">Join Now</button>
        </div>
      </nav>

      <main className="animate-sb-fade">
        <AnimatePresence mode="wait">
          {view === 'dashboard' && (
            <motion.div key="dashboard" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {/* Hero Band */}
              <div className="bg-[#f2f0eb] py-16 px-4 md:px-[40px]">
                <div className="max-w-[1440px] mx-auto grid md:grid-cols-2 gap-12 items-center">
                  <div>
                    <h1 className="text-[5rem] font-bold leading-[1.2] mb-6 title-serif">
                      {t('Free learning is just the beginning', '無料学習は始まりに過ぎません')}
                    </h1>
                    <p className="text-[1.9rem] mb-8 text-black/87">
                      {t('Master SAP SD, MM, and FICO with our premium consulting tracks.', 'プレミアムコンサルティングトラックで SAP SD、MM、FICO をマスターしましょう。')}
                    </p>
                    <button className="btn-sb-primary text-[1.6rem] px-8 py-3">
                      {t('Join for free', '無料で参加する')}
                    </button>
                  </div>
                  <div className="bg-[#d4e9e2] rounded-3xl p-12 flex items-center justify-center aspect-square">
                    <Zap size={120} className="text-[#006241]" />
                  </div>
                </div>
              </div>

              {/* Feature Band (Dark Green) */}
              <div className="bg-[#1E3932] text-white py-12 px-4 md:px-[40px]">
                <div className="max-w-[1440px] mx-auto">
                  <h2 className="text-[2.4rem] font-bold mb-8">{t('Active Modules', '有効なモジュール')}</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {/* SD Card */}
                    <div className="bg-white text-black/87 rounded-xl p-8 sb-card hover:scale-[1.02] cursor-pointer" onClick={() => {}}>
                      <div className="flex justify-between items-start mb-6">
                        <div className="w-12 h-12 bg-[#00754A]/10 rounded-full flex items-center justify-center">
                          <ShoppingBag className="text-[#00754A]" size={24} />
                        </div>
                        <span className="rewards-status">ACTIVE</span>
                      </div>
                      <h3 className="text-[2.4rem] font-bold mb-4">SAP SD</h3>
                      <p className="text-[1.6rem] text-black/58 mb-8">
                        {t('Sales and Distribution processes, T-codes, and Tables.', '販売管理プロセス、トランザクションコード、およびテーブル。')}
                      </p>
                      <div className="space-y-2">
                        {SD_TOPICS.map(topic => (
                          <div 
                            key={topic.id}
                            onClick={(e) => { e.stopPropagation(); handleTopicClick(topic); }}
                            className="flex items-center justify-between p-3 rounded-lg bg-[#f9f9f9] hover:bg-[#ececec] transition-colors cursor-pointer"
                          >
                            <span className="text-[1.4rem] font-medium">{topic.title[lang]}</span>
                            <ChevronRight size={16} className="text-black/30" />
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* MM Module Card */}
                    <div 
                      className="bg-white text-black/87 rounded-xl p-8 sb-card hover:scale-[1.02] cursor-pointer"
                      onClick={() => {}}
                    >
                      <div className="flex justify-between items-start mb-6">
                        <div className="w-12 h-12 bg-[#00754A]/10 rounded-full flex items-center justify-center">
                          <BookOpen className="text-[#00754A]" size={24} />
                        </div>
                        <span className="rewards-status">ACTIVE</span>
                      </div>
                      <h3 className="text-[2.4rem] font-bold mb-4">SAP MM</h3>
                      <p className="text-[1.6rem] text-black/58 mb-8">
                        {t('Materials Management, Purchasing, and Inventory.', '在庫購買管理、購買、および在庫。')}
                      </p>
                      <div className="space-y-2">
                        {MM_TOPICS.map(topic => (
                          <div 
                            key={topic.id}
                            onClick={(e) => { e.stopPropagation(); handleTopicClick(topic); }}
                            className="flex items-center justify-between p-3 rounded-lg bg-[#f9f9f9] hover:bg-[#ececec] transition-colors cursor-pointer"
                          >
                            <span className="text-[1.4rem] font-medium">{topic.title[lang]}</span>
                            <ChevronRight size={16} className="text-black/30" />
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* FICO Module Card */}
                    <div 
                      className="bg-white text-black/87 rounded-xl p-8 sb-card hover:scale-[1.02] cursor-pointer"
                      onClick={() => {}}
                    >
                      <div className="flex justify-between items-start mb-6">
                        <div className="w-12 h-12 bg-[#cba258]/10 rounded-full flex items-center justify-center">
                          <LayoutDashboard className="text-[#cba258]" size={24} />
                        </div>
                        <span className="rewards-status border-[#cba258] text-[#cba258]">ACTIVE</span>
                      </div>
                      <h3 className="text-[2.4rem] font-bold mb-4">SAP FICO</h3>
                      <p className="text-[1.6rem] text-black/58 mb-8">
                        {t('Financials, Controlling, and Accounting.', '財務会計、管理会計、および会計。')}
                      </p>
                      <div className="space-y-2">
                        {FICO_TOPICS.map(topic => (
                          <div 
                            key={topic.id}
                            onClick={(e) => { e.stopPropagation(); handleTopicClick(topic); }}
                            className="flex items-center justify-between p-3 rounded-lg bg-[#f9f9f9] hover:bg-[#ececec] transition-colors cursor-pointer"
                          >
                            <span className="text-[1.4rem] font-medium">{topic.title[lang]}</span>
                            <ChevronRight size={16} className="text-black/30" />
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* PP Module Card */}
                    <div 
                      className="bg-white text-black/87 rounded-xl p-8 sb-card hover:scale-[1.02] cursor-pointer"
                    >
                      <div className="flex justify-between items-start mb-6">
                        <div className="w-12 h-12 bg-[#00754A]/10 rounded-full flex items-center justify-center">
                          <Zap className="text-[#00754A]" size={24} />
                        </div>
                        <span className="rewards-status">ACTIVE</span>
                      </div>
                      <h3 className="text-[2.4rem] font-bold mb-4">SAP PP</h3>
                      <p className="text-[1.6rem] text-black/58 mb-8">
                        {t('Production Planning and Manufacturing.', '生産計画および製造。')}
                      </p>
                      <div className="space-y-2">
                        {PP_TOPICS.map(topic => (
                          <div 
                            key={topic.id}
                            onClick={(e) => { e.stopPropagation(); handleTopicClick(topic); }}
                            className="flex items-center justify-between p-3 rounded-lg bg-[#f9f9f9] hover:bg-[#ececec] transition-colors cursor-pointer"
                          >
                            <span className="text-[1.4rem] font-medium">{topic.title[lang]}</span>
                            <ChevronRight size={16} className="text-black/30" />
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* WM Module Card */}
                    <div 
                      className="bg-white text-black/87 rounded-xl p-8 sb-card hover:scale-[1.02] cursor-pointer"
                    >
                      <div className="flex justify-between items-start mb-6">
                        <div className="w-12 h-12 bg-[#cba258]/10 rounded-full flex items-center justify-center">
                          <ShoppingBag className="text-[#cba258]" size={24} />
                        </div>
                        <span className="rewards-status border-[#cba258] text-[#cba258]">ACTIVE</span>
                      </div>
                      <h3 className="text-[2.4rem] font-bold mb-4">SAP WM</h3>
                      <p className="text-[1.6rem] text-black/58 mb-8">
                        {t('Warehouse Management and Bin Operations.', '倉庫管理および棚番業務。')}
                      </p>
                      <div className="space-y-2">
                        {WM_TOPICS.map(topic => (
                          <div 
                            key={topic.id}
                            onClick={(e) => { e.stopPropagation(); handleTopicClick(topic); }}
                            className="flex items-center justify-between p-3 rounded-lg bg-[#f9f9f9] hover:bg-[#ececec] transition-colors cursor-pointer"
                          >
                            <span className="text-[1.4rem] font-medium">{topic.title[lang]}</span>
                            <ChevronRight size={16} className="text-black/30" />
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Locked Modules */}
                    {['HCM', 'QM', 'PM'].map(mod => (
                      <div key={mod} className="bg-white/5 border border-white/10 rounded-xl p-8 grayscale opacity-50">
                        <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mb-6">
                          <BookOpen className="text-white" size={24} />
                        </div>
                        <h3 className="text-[2.4rem] font-bold mb-4">SAP {mod}</h3>
                        <p className="text-[1.6rem] text-white/70">{t('Coming soon in the next update.', '次回のアップデートで公開予定。')}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {view === 'topic-detail' && selectedTopic && (
            <motion.div key="topic" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="max-w-[800px] mx-auto py-12 px-4">
              <button 
                onClick={() => setView('dashboard')}
                className="flex items-center gap-2 text-[#00754A] font-bold mb-8 hover:underline"
              >
                <ArrowLeft size={18} />
                {t('Back to Menu', 'メニューに戻る')}
              </button>

              <div className="bg-white rounded-2xl shadow-lg p-10">
                <div className="flex items-center gap-4 mb-8">
                  <div className="rewards-status bg-[#cba258]/10 text-[#cba258] border-[#cba258] px-4 py-1">
                    {t('Special Lesson', '特別レッスン')}
                  </div>
                </div>
                
                <h2 className="text-[3.2rem] font-bold mb-4 title-serif">{selectedTopic.title[lang]}</h2>
                <p className="text-[1.9rem] text-black/58 mb-12">{selectedTopic.overview[lang]}</p>

                <div className="space-y-12">
                  <section>
                    <h3 className="text-[2.4rem] font-bold mb-6 flex items-center gap-3">
                      <div className="w-8 h-8 bg-[#006241] rounded-full flex items-center justify-center text-white">
                        <Info size={16} />
                      </div>
                      {t('Deep Dive', '詳細解説')}
                    </h3>
                    <div className="text-[1.6rem] text-black/87 leading-[1.8] whitespace-pre-line bg-[#f9f9f9] p-8 rounded-2xl">
                      {selectedTopic.details[lang]}
                    </div>
                  </section>

                  <section>
                    <h3 className="text-[2.4rem] font-bold mb-6 flex items-center gap-3">
                      <div className="w-8 h-8 bg-[#cba258] rounded-full flex items-center justify-center text-white">
                        <Zap size={16} />
                      </div>
                      {t('Real-World Experience', '実社会の事例')}
                    </h3>
                    <div className="text-[1.6rem] text-black/87 italic border-l-4 border-[#cba258] pl-6 py-2">
                      {selectedTopic.example[lang]}
                    </div>
                  </section>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-[#edebe9] p-6 rounded-2xl">
                      <h4 className="font-bold text-[1.4rem] uppercase tracking-widest mb-4 flex items-center gap-2">
                        <Zap size={16} className="text-[#00754A]" /> T-Codes
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedTopic.tcodes.map(c => (
                          <span key={c} className="bg-white px-3 py-1 rounded-md text-[1.3rem] font-bold border border-black/5">{c}</span>
                        ))}
                      </div>
                    </div>
                    <div className="bg-[#edebe9] p-6 rounded-2xl">
                      <h4 className="font-bold text-[1.4rem] uppercase tracking-widest mb-4 flex items-center gap-2">
                        <TableIcon size={16} className="text-[#1E3932]" /> Tables
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedTopic.tables.map(t => (
                          <span key={t} className="bg-white px-3 py-1 rounded-md text-[1.3rem] font-bold border border-black/5">{t}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-16">
                  <button 
                    onClick={handleStartQuiz}
                    className="btn-sb-primary w-full py-5 text-[1.9rem]"
                  >
                    {t('Take the Topic Test', 'トピックテストを受ける')}
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {view === 'quiz' && selectedTopic && (
            <motion.div key="quiz" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="max-w-[700px] mx-auto py-12 px-4">
              {isSubmitted && isCorrect && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="fixed inset-0 bg-[#006241] z-[100] flex flex-col items-center justify-center p-8 text-center text-white"
                >
                  <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center mb-8">
                    <CheckCircle2 size={64} className="text-[#006241]" />
                  </div>
                  <h2 className="text-[5rem] font-bold mb-4 title-serif">MASTERED!</h2>
                  <p className="text-[2.4rem] mb-12 opacity-80">{t('Perfect score on this topic.', 'このトピックで満点を獲得しました。')}</p>
                  <button 
                    onClick={() => setView('dashboard')}
                    className="btn-sb-white px-12 py-5 text-[1.9rem]"
                  >
                    {t('Continue Journey', '学習を続ける')}
                  </button>
                </motion.div>
              )}

              <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
                <div className="bg-[#edebe9] py-4 px-8 flex justify-between items-center">
                  <span className="font-bold text-[1.3rem] uppercase tracking-[0.15em] text-black/58">Knowledge Check</span>
                  <button onClick={() => setView('topic-detail')} className="text-[#00754A] font-bold">Cancel</button>
                </div>
                
                <div className="p-10">
                  <h3 className="text-[2.8rem] font-bold mb-10 title-serif leading-tight">
                    {selectedTopic.questions[0].text[lang]}
                  </h3>

                  <div className="space-y-4 mb-10">
                    {selectedTopic.questions[0].options[lang].map((opt, idx) => {
                      const isSelected = selectedIndices.includes(idx);
                      const isCorrectOption = selectedTopic.questions[0].correctIndices.includes(idx);
                      
                      let containerStyle = "border-black/10 bg-white";
                      if (isSubmitted) {
                        if (isCorrectOption) containerStyle = "border-[#00754A] bg-[#00754A]/5";
                        else if (isSelected) containerStyle = "border-red-500 bg-red-500/5";
                      } else if (isSelected) {
                        containerStyle = "border-[#00754A] bg-[#00754A]/5";
                      }

                      return (
                        <div 
                          key={idx}
                          onClick={() => handleOptionToggle(idx)}
                          className={`p-6 border-2 rounded-2xl cursor-pointer transition-all flex items-center gap-4 ${containerStyle}`}
                        >
                          <div className={`w-6 h-6 rounded-md border-2 flex items-center justify-center transition-colors ${isSelected ? 'bg-[#00754A] border-[#00754A]' : 'border-black/20'}`}>
                            {isSelected && <CheckCircle2 size={16} className="text-white" />}
                          </div>
                          <span className="text-[1.8rem] font-medium">{opt}</span>
                        </div>
                      );
                    })}
                  </div>

                  {!isSubmitted ? (
                    <button 
                      onClick={handleSubmit}
                      disabled={selectedIndices.length === 0}
                      className="btn-sb-primary w-full py-5 text-[1.9rem]"
                    >
                      {t('Submit Answer', '回答を送信')}
                    </button>
                  ) : !isCorrect && (
                    <div className="bg-[#f2f0eb] border-l-4 border-red-500 p-8 rounded-r-2xl">
                      <div className="flex items-center gap-2 text-red-600 font-bold mb-4 uppercase tracking-widest text-[1.3rem]">
                        <Info size={16} /> {t('Needs Review', '再確認が必要')}
                      </div>
                      <p className="text-[1.6rem] text-black/87 mb-8 leading-relaxed">
                        {selectedTopic.questions[0].explanation[lang]}
                      </p>
                      <button 
                        onClick={() => setView('topic-detail')}
                        className="btn-sb-outline w-full py-3"
                      >
                        {t('Try again later', '後でもう一度試す')}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Floating Frap Button */}
      {view === 'dashboard' && (
        <button className="frap-button" onClick={() => {}}>
          <ShoppingBag size={24} />
        </button>
      )}

      {/* Footer */}
      <footer className="bg-[#1E3932] text-white py-16 px-4 md:px-[40px] mt-24">
        <div className="max-w-[1440px] mx-auto grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
          <div className="col-span-2">
            <h4 className="font-bold text-[1.9rem] mb-6">About Us</h4>
            <p className="text-white/70 text-[1.4rem]">
              Providing top-tier SAP consulting training inspired by the world's most successful retail experiences.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-[1.6rem] mb-6">Learning</h4>
            <ul className="space-y-4 text-[1.4rem] text-white/70">
              <li className="hover:text-white cursor-pointer">SD Track</li>
              <li className="hover:text-white cursor-pointer">MM Track</li>
              <li className="hover:text-white cursor-pointer">FICO Track</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-[1.6rem] mb-6">Legal</h4>
            <ul className="space-y-4 text-[1.4rem] text-white/70">
              <li className="hover:text-white cursor-pointer">Terms of Use</li>
              <li className="hover:text-white cursor-pointer">Privacy Policy</li>
              <li className="hover:text-white cursor-pointer">Cookie Policy</li>
            </ul>
          </div>
        </div>
        <div className="max-w-[1440px] mx-auto mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex gap-4">
            <Globe size={18} className="text-[#cba258]" />
            <span className="text-[1.3rem] font-bold text-[#cba258] uppercase tracking-widest">Global Consulting Partner</span>
          </div>
          <p className="text-white/50 text-[1.3rem]">© 2026 SAP Mastery Hub. Inspired by Starbucks Design System.</p>
        </div>
      </footer>
    </div>
  );
}
