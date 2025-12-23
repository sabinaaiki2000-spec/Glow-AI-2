
import React, { useState, useEffect } from 'react';
import { UserTier, GlowUpAnalysis, TransformationPlan } from './types';
import Header from './components/Header';
import LandingPage from './components/LandingPage';
import ImageUpload from './components/ImageUpload';
import AnalysisView from './components/AnalysisView';
import PlanView from './components/PlanView';
import UpgradeModal from './components/UpgradeModal';
import { analyzePhoto, enhanceImage, generatePlan } from './services/geminiService';
import { Sparkles, Loader2, ArrowLeft, Image as ImageIcon, Key, AlertCircle } from 'lucide-react';

type AppState = 'landing' | 'upload' | 'analyzing' | 'analysis-result' | 'enhancing' | 'plan';

const App: React.FC = () => {
  const [userTier, setUserTier] = useState<UserTier>(UserTier.FREE);
  const [appState, setAppState] = useState<AppState>('landing');
  const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState(false);
  const [hasKey, setHasKey] = useState<boolean | null>(null);
  const [analysisCount, setAnalysisCount] = useState(0);
  
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [enhancedImage, setEnhancedImage] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<GlowUpAnalysis | null>(null);
  const [plan, setPlan] = useState<TransformationPlan | null>(null);
  const [loadingMessage, setLoadingMessage] = useState("");

  useEffect(() => {
    checkApiKey();
    const count = localStorage.getItem('glow_ai_analysis_count');
    if (count) setAnalysisCount(parseInt(count));
  }, []);

  useEffect(() => {
    if (userTier === UserTier.PREMIUM && appState === 'plan' && plan && plan.durationDays < 90 && analysis) {
      refreshPlanForPremium();
    }
  }, [userTier]);

  const refreshPlanForPremium = async () => {
    if (!analysis) return;
    setLoadingMessage("Upgrading your roadmap to 90 days with premium brands & exercises...");
    setAppState('enhancing'); 
    try {
      const transformPlan = await generatePlan(analysis, true);
      setPlan(transformPlan);
      setAppState('plan');
    } catch (err) {
      console.error("Failed to upgrade plan", err);
      setAppState('plan'); 
    }
  };

  const checkApiKey = async () => {
    try {
      const selected = await (window as any).aistudio.hasSelectedApiKey();
      setHasKey(selected);
    } catch (e) {
      setHasKey(false);
    }
  };

  const handleOpenKeyPicker = async () => {
    await (window as any).aistudio.openSelectKey();
    setHasKey(true); 
    setAppState('upload');
  };

  const resetApp = () => {
    // If free and already did one analysis, force upgrade
    if (userTier === UserTier.FREE && analysisCount >= 1) {
      setIsUpgradeModalOpen(true);
      return;
    }
    setAppState('upload');
    setOriginalImage(null);
    setEnhancedImage(null);
    setAnalysis(null);
    setPlan(null);
  };

  const handleImageUpload = async (base64: string) => {
    if (userTier === UserTier.FREE && analysisCount >= 1) {
      setIsUpgradeModalOpen(true);
      return;
    }

    setOriginalImage(base64);
    setAppState('analyzing');
    setLoadingMessage("Scanning facial geometry & skin textures...");

    try {
      const result = await analyzePhoto(base64);
      setAnalysis(result);
      setAppState('analysis-result');
      
      const newCount = analysisCount + 1;
      setAnalysisCount(newCount);
      localStorage.setItem('glow_ai_analysis_count', newCount.toString());
    } catch (err: any) {
      console.error(err);
      if (err.message?.includes("xhr error") || err.message?.includes("500") || err.message?.includes("entity was not found")) {
        alert("The AI service is currently busy. Please verify your API key.");
        await (window as any).aistudio.openSelectKey();
      } else {
        alert("Analysis failed. Please try a clearer, well-lit selfie.");
      }
      setAppState('upload');
    }
  };

  const handleStartEnhancement = async () => {
    if (!originalImage || !analysis) return;
    
    setAppState('enhancing');
    setLoadingMessage("Visualizing your aesthetic potential...");

    try {
      const enhanced = await enhanceImage(originalImage, analysis.enhancementPrompt);
      setEnhancedImage(enhanced);

      setLoadingMessage("Curating your custom transformation plan...");
      const transformPlan = await generatePlan(analysis, userTier === UserTier.PREMIUM);
      setPlan(transformPlan);
      
      setAppState('plan');
    } catch (err: any) {
      console.error(err);
      try {
        const transformPlan = await generatePlan(analysis, userTier === UserTier.PREMIUM);
        setPlan(transformPlan);
        setAppState('plan');
      } catch (innerErr) {
        alert("Transformation engine encountered an error. Reverting to analysis.");
        setAppState('analysis-result');
      }
    }
  };

  const handleUpgradeSuccess = () => {
    setUserTier(UserTier.PREMIUM);
    setIsUpgradeModalOpen(false);
  };

  const isLanding = appState === 'landing';
  const isUpload = appState === 'upload';

  return (
    <div className={`h-screen flex flex-col transition-colors duration-500 overflow-x-hidden ${isLanding ? 'bg-[#050510]' : 'bg-[#fafafa]'}`}>
      <Header 
        userTier={userTier} 
        onUpgrade={() => setIsUpgradeModalOpen(true)} 
        onReset={() => setAppState('landing')} 
        isDark={isLanding}
      />

      <main className={`flex-1 flex flex-col ${isLanding ? '' : 'pt-16'}`}>
        {isLanding && <LandingPage onStart={async () => {
          const has = await (window as any).aistudio.hasSelectedApiKey();
          if (!has) {
            await handleOpenKeyPicker();
          } else {
            setAppState('upload');
          }
        }} />}

        {isUpload && (
          <div className="flex-1 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {userTier === UserTier.FREE && analysisCount >= 1 ? (
              <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-6">
                <div className="w-20 h-20 bg-amber-50 rounded-3xl flex items-center justify-center text-amber-500 mb-6 border border-amber-100 shadow-sm">
                  <AlertCircle size={40} />
                </div>
                <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4">Free Analysis Limit Reached</h2>
                <p className="text-gray-500 max-w-md mb-8">You've used your free analysis. Upgrade to Premium for unlimited glow-ups, 90-day plans, and HD downloads.</p>
                <button 
                  onClick={() => setIsUpgradeModalOpen(true)}
                  className="px-10 py-4 bg-gray-900 text-white rounded-2xl font-bold text-lg hover:bg-black transition-all"
                >
                  Upgrade Now
                </button>
              </div>
            ) : (
              <ImageUpload onImageReady={handleImageUpload} />
            )}
          </div>
        )}

        {(appState === 'analyzing' || appState === 'enhancing') && (
          <div className="flex-1 flex flex-col items-center justify-center text-center px-6">
            <div className="relative mb-8">
              <div className="absolute inset-0 bg-pink-500/10 blur-3xl rounded-full"></div>
              <div className="relative w-28 h-28 bg-white rounded-[32px] shadow-2xl flex items-center justify-center text-pink-500 border border-pink-50">
                <Loader2 size={48} className="animate-spin" />
              </div>
            </div>
            <h2 className="text-2xl font-serif font-bold text-gray-900 mb-2">Processing...</h2>
            <p className="text-gray-500 text-sm max-w-xs leading-relaxed font-medium">{loadingMessage}</p>
          </div>
        )}

        {(appState === 'analysis-result' || appState === 'plan') && (
          <div className="overflow-y-auto">
            {appState === 'analysis-result' && analysis && (
              <div className="animate-in fade-in duration-500">
                <AnalysisView 
                  analysis={analysis} 
                  userTier={userTier} 
                  onContinue={handleStartEnhancement}
                  onUpgrade={() => setIsUpgradeModalOpen(true)}
                />
              </div>
            )}

            {appState === 'plan' && plan && (
              <div className="animate-in fade-in duration-700">
                <div className="w-full max-w-5xl mx-auto px-6 py-12">
                  <h2 className="text-3xl font-serif font-bold text-gray-900 mb-10 text-center">Your Potential Visualized</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                    <div className="space-y-4">
                      <div className="relative aspect-square rounded-[40px] overflow-hidden border-2 border-gray-100 shadow-lg">
                        <img 
                          src={`data:image/jpeg;base64,${originalImage}`} 
                          className="w-full h-full object-cover grayscale" 
                          alt="Original" 
                        />
                        <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-widest">
                          Before
                        </div>
                      </div>
                      <p className="text-center text-sm font-medium text-gray-400">Natural / Baseline</p>
                    </div>

                    <div className="space-y-4 relative">
                      <div className="relative aspect-square rounded-[40px] overflow-hidden border-4 border-pink-100 shadow-2xl">
                        {enhancedImage ? (
                          <img 
                            src={enhancedImage} 
                            className="w-full h-full object-cover" 
                            alt="Glow Up" 
                          />
                        ) : (
                          <div className="w-full h-full bg-pink-50 flex items-center justify-center">
                            <ImageIcon size={48} className="text-pink-200" />
                          </div>
                        )}
                        <div className="absolute top-4 left-4 bg-pink-500 text-white text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-widest">
                          AI Enhanced
                        </div>
                      </div>
                      <div className="absolute -right-4 -top-4 w-12 h-12 bg-amber-400 rounded-full flex items-center justify-center text-white shadow-lg animate-bounce">
                        <Sparkles size={24} />
                      </div>
                      <p className="text-center text-sm font-bold text-pink-500">Optimized Potential</p>
                    </div>
                  </div>
                </div>

                <PlanView 
                  plan={plan} 
                  userTier={userTier} 
                  onUpgrade={() => setIsUpgradeModalOpen(true)} 
                />
                
                <div className="max-w-xl mx-auto mt-10 mb-20 text-center">
                  <button 
                    onClick={resetApp}
                    className="inline-flex items-center gap-2 text-gray-400 hover:text-gray-700 font-bold transition-colors"
                  >
                    <ArrowLeft size={20} />
                    {userTier === UserTier.FREE ? 'Upgrade for More' : 'Start New Analysis'}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      <UpgradeModal 
        isOpen={isUpgradeModalOpen} 
        onClose={() => setIsUpgradeModalOpen(false)} 
        onSuccess={handleUpgradeSuccess} 
      />

      {userTier === UserTier.FREE && !isLanding && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-32px)] max-w-md">
          <div className="bg-gray-900/90 backdrop-blur-lg border border-white/10 p-3 rounded-2xl shadow-2xl flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-amber-400 rounded-lg flex items-center justify-center text-white flex-shrink-0">
                <Sparkles size={16} />
              </div>
              <div className="hidden sm:block">
                <p className="text-white text-xs font-bold">Unlock 90-Day Roadmap</p>
                <p className="text-gray-400 text-[10px]">Unlimited Analysis</p>
              </div>
            </div>
            <button 
              onClick={() => setIsUpgradeModalOpen(true)}
              className="px-4 py-2 bg-white text-gray-900 rounded-lg font-bold text-xs whitespace-nowrap hover:bg-gray-100 transition-colors"
            >
              Get Premium
            </button>
          </div>
        </div>
      )}

      {hasKey === false && !isLanding && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[60] w-[calc(100%-32px)] max-w-md animate-bounce">
          <button 
            onClick={handleOpenKeyPicker}
            className="w-full bg-amber-500 text-white p-3 rounded-xl shadow-lg flex items-center justify-center gap-2 font-bold text-sm"
          >
            <Key size={18} />
            Setup API Key to Start Analysis
          </button>
        </div>
      )}
    </div>
  );
};

export default App;
