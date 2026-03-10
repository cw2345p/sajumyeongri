import React, { useState } from 'react';
import { calculateSaju } from './utils/saju';
import type { SajuData } from './utils/saju';
import { Sparkles, Calendar, ChevronRight, BarChart3, BrainCircuit, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { XAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { getAIInterpretation } from './utils/ai';

const App: React.FC = () => {
  const [formData, setFormData] = useState({
    year: 1990,
    month: 1,
    day: 1,
    hour: 12,
    minute: 0
  });
  const [result, setResult] = useState<SajuData | null>(null);
  const [aiAnalysis, setAiAnalysis] = useState<string>('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleCalculate = () => {
    const data = calculateSaju(
      formData.year,
      formData.month,
      formData.day,
      formData.hour,
      formData.minute
    );
    setResult(data);
    setAiAnalysis(''); // Reset AI text
  };

  const handleAIAnalysis = async () => {
    if (!result) return;
    setIsAnalyzing(true);
    try {
      const text = await getAIInterpretation(result);
      setAiAnalysis(text);
    } catch (err) {
      setAiAnalysis("해석을 가져오는 데 실패했습니다.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen premium-gradient flex flex-col items-center p-8 md:p-0 transition-colors duration-700">
      {/* Header */}
      <header className="w-full max-w-6xl flex justify-between items-center mb-[20px] fade-in px-6">
        <h1 className="text-3xl md:text-4xl font-bold gold-text tracking-tighter flex items-center gap-3">
          <Sparkles className="w-10 h-10 text-올리브" style={{ color: 'var(--color-primary)' }} />
          사주 명리 <span className="text-slate-400 font-light ml-2 text-xl md:text-2xl">Insight</span>
        </h1>
      </header>

      <main className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-24 items-start fade-in pb-32">
        {/* Left: Input (4 cols) */}
        <section className="lg:col-span-4 card !mb-0 shadow-2xl shadow-slate-200/50">
          <h2 className="text-xl font-bold mb-10 flex items-center gap-3 border-b border-slate-100 pb-5" style={{ color: 'var(--color-딥올리브)' }}>
            <Calendar className="w-6 h-6 opacity-60" />
            출생 정보 입력
          </h2>

          <div className="space-y-10">
            <div className="group">
              <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-4 px-1">출생 년도</label>
              <input
                type="number"
                value={formData.year}
                disabled={isAnalyzing}
                onChange={(e) => setFormData({ ...formData, year: parseInt(e.target.value) })}
                className="w-full bg-slate-50/50 border border-slate-100 rounded-2xl px-6 py-5 focus:ring-8 focus:ring-primary/5 focus:bg-white focus:outline-none transition-all text-slate-800 font-bold text-base shadow-inner disabled:opacity-50 disabled:cursor-not-allowed"
                placeholder="YYYY"
              />
            </div>

            <div className="grid grid-cols-2 gap-8">
              <div>
                <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-4 px-1">월</label>
                <input
                  type="number"
                  value={formData.month}
                  disabled={isAnalyzing}
                  onChange={(e) => setFormData({ ...formData, month: parseInt(e.target.value) })}
                  className="w-full bg-slate-50/50 border border-slate-100 rounded-2xl px-6 py-5 focus:ring-8 focus:ring-primary/5 focus:bg-white focus:outline-none transition-all text-slate-800 font-bold text-base shadow-inner disabled:opacity-50 disabled:cursor-not-allowed"
                />
              </div>
              <div>
                <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-4 px-1">일</label>
                <input
                  type="number"
                  value={formData.day}
                  disabled={isAnalyzing}
                  onChange={(e) => setFormData({ ...formData, day: parseInt(e.target.value) })}
                  className="w-full bg-slate-50/50 border border-slate-100 rounded-2xl px-6 py-5 focus:ring-8 focus:ring-primary/5 focus:bg-white focus:outline-none transition-all text-slate-800 font-bold text-base shadow-inner disabled:opacity-50 disabled:cursor-not-allowed"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8">
              <div>
                <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-4 px-1">시간</label>
                <input
                  type="number"
                  value={formData.hour}
                  disabled={isAnalyzing}
                  onChange={(e) => setFormData({ ...formData, hour: parseInt(e.target.value) })}
                  className="w-full bg-slate-50/50 border border-slate-100 rounded-2xl px-6 py-5 focus:ring-8 focus:ring-primary/5 focus:bg-white focus:outline-none transition-all text-slate-800 font-bold text-base shadow-inner disabled:opacity-50 disabled:cursor-not-allowed"
                />
              </div>
              <div>
                <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-4 px-1">분</label>
                <input
                  type="number"
                  value={formData.minute}
                  disabled={isAnalyzing}
                  onChange={(e) => setFormData({ ...formData, minute: parseInt(e.target.value) })}
                  className="w-full bg-slate-50/50 border border-slate-100 rounded-2xl px-6 py-5 focus:ring-8 focus:ring-primary/5 focus:bg-white focus:outline-none transition-all text-slate-800 font-bold text-base shadow-inner disabled:opacity-50 disabled:cursor-not-allowed"
                />
              </div>
            </div>

            <button
              onClick={handleCalculate}
              disabled={isAnalyzing}
              className="w-full btn btn-primary mt-8 py-4 flex justify-center items-center gap-3 shadow-2xl shadow-primary/20 transition-all hover:scale-[1.03] active:scale-[0.97] text-base font-bold disabled:opacity-50 disabled:scale-100 disabled:cursor-not-allowed"
              style={{ backgroundColor: 'var(--color-primary)' }}
            >
              운명 분석 시작하기
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </section>

        {/* Right: Dashboard (8 cols) */}
        <section className="lg:col-span-8 flex flex-col gap-32">
          <AnimatePresence mode="wait">
            {!result ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="h-[650px] flex flex-col justify-center items-center text-center p-16 bg-white/40 border-2 border-dashed border-slate-200 rounded-[56px] backdrop-blur-sm shadow-xl"
              >
                <div className="w-24 h-24 bg-white/80 rounded-full flex items-center justify-center mb-10 shadow-2xl border border-slate-100">
                  <Info className="w-10 h-10 text-slate-300" />
                </div>
                <h3 className="text-2xl font-bold text-slate-400 mb-6 tracking-tight">분석 대기 중</h3>
                <p className="text-slate-300 max-w-sm mx-auto leading-loose text-base font-medium">당신만을 위한 고품격 사주 리포트.<br />정보를 입력하고 당신의 운명을 확인하세요.</p>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-32"
              >
                {/* Result Title */}
                <div className="flex justify-between items-center px-4 mb-[20px]">
                  <div>
                    <span className="text-xs font-black tracking-[0.4em] uppercase opacity-40 mb-3 block" style={{ color: 'var(--color-딥올리브)' }}>The Celestial Map</span>
                    <h2 className="text-3xl md:text-4xl font-black text-slate-800 tracking-tighter italic">운명의 여덟 글자</h2>
                  </div>
                </div>

                {/* GanZhi Cards */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 my-[20px]">
                  {[
                    { label: '시주 (Time)', val: result.hourGanZhi, ganGod: result.tenGods[3]?.ganGod, zhiGod: result.tenGods[3]?.zhiGod, stage: result.twelveStages[3]?.stage },
                    { label: '일주 (Day)', val: result.dayGanZhi, ganGod: '본인', zhiGod: result.tenGods[2]?.zhiGod, stage: result.twelveStages[2]?.stage },
                    { label: '월주 (Month)', val: result.monthGanZhi, ganGod: result.tenGods[1]?.ganGod, zhiGod: result.tenGods[1]?.zhiGod, stage: result.twelveStages[1]?.stage },
                    { label: '년주 (Year)', val: result.yearGanZhi, ganGod: result.tenGods[0]?.ganGod, zhiGod: result.tenGods[0]?.zhiGod, stage: result.twelveStages[0]?.stage }
                  ].map((item, idx) => (
                    <motion.div
                      whileHover={{ y: -10, scale: 1.05 }}
                      key={idx}
                      className="card !p-8 text-center flex flex-col items-center justify-center min-h-[220px] border-b-8 border-b-secondary/10 shadow-2xl !mb-0"
                    >
                      <div className="text-[10px] font-black text-slate-300 mb-4 uppercase tracking-[0.2em]">{item.label}</div>
                      <div className="text-xs font-bold text-secondary mb-1">{item.ganGod}</div>
                      <div className="text-3xl font-serif font-black mb-2" style={{ color: 'var(--color-딥올리브)' }}>{item.val}</div>
                      <div className="text-xs font-bold text-slate-400 mb-4">{item.zhiGod}</div>
                      <div className="text-[11px] font-black py-1.5 px-4 bg-slate-50 border border-slate-100 rounded-full inline-block text-slate-400 uppercase tracking-widest">{item.stage}</div>
                    </motion.div>
                  ))}
                </div>

                {/* Advanced Info: Yin-Yang, Shinsal, Gui-in */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-[20px]">
                  <div className="md:col-span-3 card shadow-xl !mb-0 p-8 flex flex-col items-center justify-center">
                    <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-4">음양 밸런스</span>
                    <div className="text-base font-bold text-slate-700">{result.yinYang}</div>
                  </div>
                  
                  <div className="md:col-span-9 card shadow-xl !mb-0 p-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
                      <div className="space-y-4">
                        <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest block border-b border-slate-50 pb-2">작용하는 신살</span>
                        <div className="flex flex-wrap gap-2">
                          {result.shinsals.length > 0 ? result.shinsals.map((s, i) => (
                            <span key={i} className="px-3 py-1.5 bg-rose-50 text-rose-600 text-[11px] font-bold rounded-lg border border-rose-100 shadow-sm">{s}</span>
                          )) : <span className="text-slate-300 text-xs italic">해당 없음</span>}
                        </div>
                      </div>
                      
                      <div className="space-y-4">
                        <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest block border-b border-slate-50 pb-2">나의 귀인 (Noble)</span>
                        <div className="flex flex-wrap gap-2">
                          {result.guiIn.length > 0 ? result.guiIn.map((g, i) => (
                            <span key={i} className="px-3 py-1.5 bg-amber-50 text-amber-600 text-[11px] font-bold rounded-lg border border-amber-100 shadow-sm">{g}</span>
                          )) : <span className="text-slate-300 text-xs italic">해당 없음</span>}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Main Content Area */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-[20px]">
                  {/* Luck Flow Chart */}
                  <div className="card shadow-2xl shadow-slate-200/60 !mb-0">
                    <h3 className="text-lg font-bold mb-12 flex items-center gap-4 text-slate-700">
                      <BarChart3 className="w-6 h-6 text-secondary" />
                      향후 10년 운세 경로
                    </h3>
                    <div className="h-64 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={result.luckFlow}>
                          <defs>
                            <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="var(--color-secondary)" stopOpacity={0.4} />
                              <stop offset="95%" stopColor="var(--color-secondary)" stopOpacity={0} />
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="6 6" vertical={false} stroke="rgba(0,0,0,0.03)" />
                          <XAxis dataKey="year" fontSize={11} axisLine={false} tickLine={false} tick={{ fill: '#94a3b8' }} dy={12} />
                          <Tooltip
                            contentStyle={{ backgroundColor: '#fff', borderRadius: '24px', border: 'none', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.1)' }}
                            itemStyle={{ fontSize: '13px', fontWeight: 'bold' }}
                          />
                          <Area
                            type="monotone"
                            dataKey="score"
                            stroke="var(--color-secondary)"
                            strokeWidth={5}
                            fillOpacity={1}
                            fill="url(#colorScore)"
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Five Elements */}
                  <div className="card shadow-2xl shadow-slate-200/60 !mb-0">
                    <h3 className="text-lg font-bold mb-12 flex items-center gap-4 text-올리브" style={{ color: 'var(--color-primary)' }} >
                      <BarChart3 className="w-6 h-6 text-올리브" style={{ color: 'var(--color-primary)' }} />
                      오행 에너지 밸런스
                    </h3>
                    <div className="space-y-8">
                      {result.fiveElements.map((el, i) => (
                        <div key={i} className="space-y-3">
                          <div className="flex justify-between items-center text-xs font-black">
                            <span className="text-slate-600 uppercase tracking-widest">{el.name} (Energy)</span>
                            <span className="text-slate-400">{el.count} / 8</span>
                          </div>
                          <div className="w-full bg-slate-100 rounded-full h-3.5 overflow-hidden border border-white p-0.5">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${(el.count / 8) * 100}%` }}
                              transition={{ duration: 1.8, ease: "circOut", delay: 0.1 + i * 0.1 }}
                              className={`h-full rounded-full shadow-inner ${el.name === '목' ? 'bg-emerald-500' :
                                el.name === '화' ? 'bg-rose-500' :
                                  el.name === '토' ? 'bg-amber-500' :
                                    el.name === '금' ? 'bg-slate-400' : 'bg-sky-500'
                                }`}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* AI Interpretation Box */}
                <div className="card !bg-딥올리브 text-white relative overflow-hidden group border-none shadow-2xl shadow-딥올리브/30" style={{ backgroundColor: 'var(--color-딥올리브)' }}>
                  <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                    <BrainCircuit className="w-64 h-64 text-white group-hover:scale-105 transition-transform duration-1000" />
                  </div>

                  <h3 className="text-xl font-bold flex items-center gap-3 mb-8 relative z-10 text-마리골드" style={{ color: 'var(--color-accent)' }}>
                    <BrainCircuit className="w-6 h-6" />
                    AI 통찰: 자연의 섭리
                  </h3>

                  <div className="min-h-[150px] relative z-10">
                    {!aiAnalysis && !isAnalyzing ? (
                      <button
                        onClick={handleAIAnalysis}
                        className="btn btn-accent !bg-secondary text-white transition-all transform hover:rotate-1"
                        style={{ backgroundColor: 'var(--color-secondary)' }}
                      >
                        AI 사주 레포트 생성
                      </button>
                    ) : isAnalyzing ? (
                      <div className="flex flex-col items-center gap-4 py-8 text-white/40 text-sm font-black tracking-widest uppercase">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                          className="w-8 h-8 border-4 border-white/5 border-t-white/80 rounded-full"
                        />
                        당신의 운명을 읽어내는 중...
                      </div>
                    ) : (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-creme/90 leading-[1.8] text-base font-medium space-y-4"
                        style={{ color: 'var(--color-크림)' }}
                      >
                        {aiAnalysis.split('\n').map((line, i) => (
                          <p key={i}>{line}</p>
                        ))}
                      </motion.div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </main>

      <footer className="mt-32 mb-16 text-center fade-in">
        <div className="text-[10px] font-black text-slate-300 uppercase tracking-[0.5em] mb-4">
          Saju Insight
        </div>
        <div className="w-12 h-1 bg-secondary/20 mx-auto rounded-full"></div>
      </footer>
    </div>
  );
};

export default App;
