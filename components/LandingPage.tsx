
import React from 'react';
import { ArrowRight, Sparkles, ScanFace, Wand2, FileHeart } from 'lucide-react';

interface LandingPageProps {
  onStart: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onStart }) => {
  return (
    <div className="h-screen bg-[#050510] text-white flex flex-col items-center justify-center overflow-hidden relative">
      {/* Background Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-pink-600/10 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 blur-[120px] rounded-full"></div>

      <div className="max-w-5xl mx-auto px-6 w-full flex flex-col items-center text-center relative z-10 py-4">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-6 transition-all hover:bg-white/10">
          <Sparkles size={14} className="text-pink-400" />
          <span className="text-xs font-medium text-gray-300">#1 AI Beauty Consultant</span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4 bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent leading-tight">
          Unlock Your Best Self <br className="hidden md:block" /> with Glow AI
        </h1>

        {/* Description */}
        <p className="text-sm md:text-lg text-gray-400 max-w-2xl mb-8 leading-relaxed">
          Upload a photo to get a professional aesthetic analysis, 
          realistic visualization, and a personalized 30-day glow-up plan.
        </p>

        {/* Cards Grid - More Compact */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full mb-8">
          <div className="group p-5 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-sm transition-all hover:bg-white/10 hover:border-pink-500/30">
            <div className="w-10 h-10 bg-[#1a1a2e] border border-white/10 rounded-xl flex items-center justify-center mb-3 text-blue-400 group-hover:text-pink-400 transition-colors">
              <ScanFace size={20} />
            </div>
            <h3 className="text-lg font-bold mb-1">Face Analysis</h3>
            <p className="text-gray-500 text-xs leading-relaxed">Detailed breakdown of features.</p>
          </div>

          <div className="group p-5 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-sm transition-all hover:bg-white/10 hover:border-pink-500/30">
            <div className="w-10 h-10 bg-[#1a1a2e] border border-white/10 rounded-xl flex items-center justify-center mb-3 text-pink-400">
              <Wand2 size={20} />
            </div>
            <h3 className="text-lg font-bold mb-1">AI Visualization</h3>
            <p className="text-gray-500 text-xs leading-relaxed">See potential results instantly.</p>
          </div>

          <div className="group p-5 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-sm transition-all hover:bg-white/10 hover:border-pink-500/30">
            <div className="w-10 h-10 bg-[#1a1a2e] border border-white/10 rounded-xl flex items-center justify-center mb-3 text-green-400 group-hover:text-pink-400 transition-colors">
              <FileHeart size={20} />
            </div>
            <h3 className="text-lg font-bold mb-1">Custom Plan</h3>
            <p className="text-gray-500 text-xs leading-relaxed">Step-by-step beauty roadmap.</p>
          </div>
        </div>

        {/* Start Button */}
        <button 
          onClick={onStart}
          className="px-8 py-4 bg-white text-black rounded-full font-bold text-lg hover:bg-gray-100 transition-all flex items-center gap-3 group shadow-[0_0_30px_rgba(255,255,255,0.1)] active:scale-95"
        >
          Start Your Transformation
          <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
};

export default LandingPage;
