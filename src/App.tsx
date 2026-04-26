import { motion } from "motion/react";
import { Search, DollarSign, BrainCircuit, Activity, BarChart, ShoppingCart, Target, ShieldCheck, ShieldAlert, Sparkles, Megaphone } from "lucide-react";
import { useState, FormEvent, useEffect } from "react";
import { analyzeBusinessIdea, AnalysisResponse } from "./lib/gemini";

const loadingStages = [
  "🔍 Initializing Market Research Agent...",
  "📊 Analyzing Global + eCommerce Trends...",
  "💵 Cross-referencing Budget Feasibility...",
  "🧠 Executing Financial Analysis Agent...",
  "📢 Drafting Marketing Strategy & Ad Copy...",
  "⚡ Generating Final Investment Decision...",
];

export default function App() {
  const [keyword, setKeyword] = useState("");
  const [budget, setBudget] = useState("");
  
  const [loading, setLoading] = useState(false);
  const [loadingStageIndex, setLoadingStageIndex] = useState(0);
  const [result, setResult] = useState<AnalysisResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (loading) {
      interval = setInterval(() => {
        setLoadingStageIndex((prev) => Math.min(prev + 1, loadingStages.length - 1));
      }, 1500);
    } else {
      setLoadingStageIndex(0);
    }
    return () => clearInterval(interval);
  }, [loading]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!keyword || !budget) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await analyzeBusinessIdea({
        keyword,
        budget: parseFloat(budget),
      });
      setResult(data);
    } catch (err: any) {
      setError(err.message || "Failed to analyze business idea.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen p-4 md:p-8 selection:bg-brand-neon selection:text-black">
      <header className="max-w-6xl mx-auto mb-12 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-brand-card border border-brand-border">
            <BrainCircuit className="w-8 h-8 text-brand-neon" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-white uppercase" style={{fontFamily: "'Anton', sans-serif", letterSpacing: "0.05em"}}>
            AI <span className="text-brand-neon">Business</span> Brain
          </h1>
        </div>
        <div className="hidden sm:flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-brand-neon-green animate-pulse" />
          <span className="text-xs font-mono text-gray-400 uppercase tracking-widest">System Online</span>
        </div>
      </header>

      <main className="max-w-6xl mx-auto">
        {!loading && !result && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-xl mx-auto mt-20"
          >
            <div className="bg-brand-card backdrop-blur-xl border border-brand-border rounded-2xl p-8 shadow-[0_0_40px_rgba(0,240,255,0.1)]">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-light mb-3">Initialize Analysis</h2>
                <p className="text-gray-400 text-sm font-mono uppercase tracking-widest">Input parameters for multi-agent evaluation</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-xs font-mono text-brand-neon mb-2 uppercase tracking-wider">Target Keyword</label>
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                    <input 
                      type="text" 
                      required
                      value={keyword}
                      onChange={(e) => setKeyword(e.target.value)}
                      placeholder="e.g. Kitchen gadgets, Fitness gear..."
                      className="w-full bg-black/50 border border-gray-800 rounded-xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-brand-neon focus:ring-1 focus:ring-brand-neon transition-all"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-xs font-mono text-brand-neon mb-2 uppercase tracking-wider">Initial Budget ($)</label>
                  <div className="relative">
                    <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                    <input 
                      type="number" 
                      required
                      min="1"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      placeholder="e.g. 500"
                      className="w-full bg-black/50 border border-gray-800 rounded-xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-brand-neon focus:ring-1 focus:ring-brand-neon transition-all"
                    />
                  </div>
                </div>

                {error && (
                  <div className="p-4 rounded-xl bg-red-950/50 border border-red-900/50 text-red-400 text-sm flex items-center gap-2">
                    <ShieldAlert className="w-5 h-5" />
                    {error}
                  </div>
                )}

                <button 
                  type="submit"
                  className="w-full py-4 rounded-xl bg-brand-neon text-black font-bold uppercase tracking-wider hover:bg-brand-neon-hover transition-colors shadow-[0_0_20px_rgba(0,240,255,0.3)] hover:shadow-[0_0_30px_rgba(0,240,255,0.5)]"
                >
                  Analyze Business Idea
                </button>
              </form>
            </div>
          </motion.div>
        )}

        {loading && (
          <div className="flex flex-col items-center justify-center py-32 space-y-8">
            <div className="relative">
              <div className="w-24 h-24 rounded-full border-t-2 border-r-2 border-brand-neon animate-spin" />
              <div className="w-24 h-24 rounded-full border-b-2 border-l-2 border-brand-neon-pink animate-[spin_2s_linear_infinite_reverse] absolute inset-0" />
              <div className="absolute inset-0 flex items-center justify-center">
                <BrainCircuit className="w-8 h-8 text-white animate-pulse" />
              </div>
            </div>
            <div className="text-center space-y-2">
              <motion.div 
                key={loadingStageIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-lg font-mono text-brand-neon"
              >
                {loadingStages[loadingStageIndex]}
              </motion.div>
              <div className="text-gray-500 text-sm font-mono">Simulating Multi-Agent Pipeline...</div>
            </div>
          </div>
        )}

        {result && !loading && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-8"
          >
            {/* Header & Decision */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-brand-card border border-brand-border rounded-2xl p-6 backdrop-blur-lg relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand-neon/5 blur-[100px] pointer-events-none" />
              
              <div className="z-10 text-center md:text-left">
                <div className="text-brand-neon text-sm font-mono uppercase tracking-widest mb-1 flex items-center gap-2 justify-center md:justify-start">
                  <Sparkles className="w-4 h-4" /> Selected Product
                </div>
                <h2 className="text-4xl font-bold">{result.product}</h2>
              </div>
              
              <div className="z-10 flex flex-col items-center">
                <div className="text-xs text-gray-400 font-mono uppercase tracking-widest mb-2">System Decision</div>
                {result.decision === "GO" ? (
                  <div className="px-8 py-3 rounded-xl bg-brand-neon-green/10 border border-brand-neon-green text-brand-neon-green font-black text-2xl tracking-widest flex items-center gap-3">
                    <ShieldCheck className="w-8 h-8" /> GO
                  </div>
                ) : (
                  <div className="px-8 py-3 rounded-xl bg-red-500/10 border border-red-500 text-red-500 font-black text-2xl tracking-widest flex items-center gap-3">
                    <ShieldAlert className="w-8 h-8" /> NO-GO
                  </div>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Financial Metrics */}
              <div className="lg:col-span-2 space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <MetricCard title="Cost Price" value={result.cost_price} icon={<DollarSign className="w-5 h-5" />} />
                  <MetricCard title="Selling Price" value={result.selling_price} icon={<ShoppingCart className="w-5 h-5" />} />
                  <MetricCard title="Est. Profit" value={result.profit} icon={<BarChart className="w-5 h-5 text-brand-neon-green" />} highlight />
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Demand Score */}
                  <div className="bg-brand-card border border-gray-800 rounded-2xl p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-gray-400 text-sm font-mono uppercase">
                        <Activity className="w-4 h-4" /> Demand Score
                      </div>
                      <span className="text-2xl font-bold">{result.demand_score}<span className="text-gray-500 text-lg">/10</span></span>
                    </div>
                    <div className="h-2 w-full bg-gray-900 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${(result.demand_score / 10) * 100}%` }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="h-full bg-gradient-to-r from-brand-neon to-brand-neon-hover"
                      />
                    </div>
                  </div>

                  {/* Competition */}
                  <div className="bg-brand-card border border-gray-800 rounded-2xl p-6 flex flex-col justify-between">
                    <div className="flex items-center gap-2 text-gray-400 text-sm font-mono uppercase">
                      <Target className="w-4 h-4" /> Competition Level
                    </div>
                    <div>
                      <span className={`text-2xl font-bold uppercase tracking-wider ${
                        result.competition === 'Low' ? 'text-brand-neon-green' : 
                        result.competition === 'Medium' ? 'text-yellow-400' : 'text-red-500'
                      }`}>
                        {result.competition}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-brand-card/50 border border-gray-800 rounded-2xl p-6">
                  <div className="text-gray-400 text-xs font-mono uppercase tracking-widest mb-3">Analyst Reasoning</div>
                  <p className="text-lg leading-relaxed text-gray-300 font-light border-l-2 border-brand-neon pl-4">
                    {result.reason}
                  </p>
                </div>
              </div>

              {/* Marketing Assets */}
              <div className="bg-gradient-to-b from-[#0a0f25] to-black border border-[#1a2550] rounded-2xl p-6 flex flex-col relative overflow-hidden group hover:border-[#2a3a70] transition-colors">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-neon-pink/10 blur-[60px] pointer-events-none group-hover:bg-brand-neon-pink/20 transition-all" />
                
                <div className="flex items-center gap-2 text-brand-neon-pink text-xs font-mono uppercase tracking-widest mb-6 border-b border-brand-neon-pink/20 pb-4">
                  <Megaphone className="w-4 h-4" /> Ad Creative Toolkit
                </div>

                <div className="space-y-6 flex-1 z-10">
                  <div>
                    <div className="text-gray-500 text-xs uppercase mb-1">SEO Title Option</div>
                    <div className="font-medium text-lg leading-snug">{result.marketing.title}</div>
                  </div>

                  <div>
                    <div className="text-gray-500 text-xs uppercase mb-2">Key Selling Points</div>
                    <ul className="space-y-2">
                      {result.marketing.bullets.map((b, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                          <span className="text-brand-neon-pink mt-0.5">•</span>
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-black/50 p-4 rounded-xl border border-gray-800 flex-1">
                    <div className="text-gray-500 text-[10px] uppercase tracking-widest mb-2 flex justify-between">
                      <span>Social Ad Copy</span>
                      <span>FB/IG Format</span>
                    </div>
                    <p className="text-sm text-gray-200 whitespace-pre-wrap leading-relaxed">{result.marketing.ad_copy}</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-center pt-8">
              <button 
                onClick={() => setResult(null)}
                className="px-6 py-3 rounded-full border border-gray-700 text-gray-400 hover:text-white hover:border-brand-neon font-mono text-sm uppercase tracking-widest transition-colors flex items-center gap-2"
              >
                <Search className="w-4 h-4" /> New Analysis
              </button>
            </div>
          </motion.div>
        )}
      </main>
    </div>
  );
}

function MetricCard({ title, value, icon, highlight = false }: { title: string, value: string, icon: React.ReactNode, highlight?: boolean }) {
  return (
    <div className={`p-5 rounded-2xl flex flex-col gap-3 ${highlight ? 'bg-[#0a251b] border border-brand-neon-green/30' : 'bg-brand-card border border-gray-800'}`}>
      <div className="flex flex-row items-center gap-2 text-xs font-mono uppercase tracking-widest text-gray-400">
        {icon} {title}
      </div>
      <div className={`text-2xl font-bold truncate ${highlight ? 'text-brand-neon-green' : 'text-white'}`}>
        {value}
      </div>
    </div>
  );
}

