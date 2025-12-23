
import React from 'react';
import { GlowUpAnalysis, UserTier } from '../types';
import { Sparkles, Star, User, Layers, Smile, Target, Zap, Diamond } from 'lucide-react';
import { PREMIUM_PRICE } from '../constants';

interface AnalysisViewProps {
  analysis: GlowUpAnalysis;
  userTier: UserTier;
  onContinue: () => void;
  onUpgrade: () => void;
}

const AnalysisView: React.FC<AnalysisViewProps> = ({ analysis, userTier, onContinue, onUpgrade }) => {
  return (
    <div className="w-full max-w-5xl mx-auto px-6 py-12">
      <div className="flex flex-col md:flex-row items-end justify-between gap-6 mb-12">
        <div className="max-w-2xl">
          <h2 className="text-4xl font-serif font-bold text-gray-900 mb-4">Glow Analysis Report</h2>
          <p className="text-lg text-gray-500 leading-relaxed">
            Our AI has meticulously analyzed your features. Here is your personalized beauty profile and growth opportunities.
          </p>
        </div>
        <button 
          onClick={onContinue}
          className="px-10 py-4 bg-pink-500 text-white rounded-2xl font-bold text-lg hover:bg-pink-600 transition-all shadow-xl shadow-pink-100 flex items-center gap-2 group"
        >
          View Transformation Plan
          <Sparkles size={20} className="group-hover:rotate-12 transition-transform" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        <div className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm">
          <div className="flex items-center gap-3 text-pink-500 font-bold text-sm uppercase tracking-wider mb-6">
            <Smile size={18} />
            Facial Harmony
          </div>
          <p className="text-gray-700 leading-relaxed text-lg">{analysis.facialFeatures}</p>
        </div>

        <div className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm">
          <div className="flex items-center gap-3 text-blue-500 font-bold text-sm uppercase tracking-wider mb-6">
            <Zap size={18} />
            Skin & Complexion
          </div>
          <p className="text-gray-700 leading-relaxed text-lg">{analysis.skinCondition}</p>
        </div>

        <div className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm">
          <div className="flex items-center gap-3 text-amber-500 font-bold text-sm uppercase tracking-wider mb-6">
            <Layers size={18} />
            Hair & Scalp Health
          </div>
          <p className="text-gray-700 leading-relaxed text-lg">{analysis.hairAnalysis}</p>
        </div>

        <div className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm">
          <div className="flex items-center gap-3 text-purple-500 font-bold text-sm uppercase tracking-wider mb-6">
            <Target size={18} />
            Posture & Grooming
          </div>
          <p className="text-gray-700 leading-relaxed text-lg">{analysis.bodyPosture}</p>
        </div>
      </div>

      <h3 className="text-2xl font-serif font-bold text-gray-900 mb-8 flex items-center gap-3">
        <Star className="text-amber-400 fill-amber-400" />
        Improvement Opportunities
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {analysis.opportunities.map((opp, idx) => (
          <div key={idx} className="group p-6 bg-white rounded-3xl border border-gray-100 hover:border-pink-200 hover:shadow-lg transition-all">
            <div className="text-xs font-bold text-pink-400 uppercase tracking-widest mb-3">
              {opp.category}
            </div>
            <h4 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-pink-600 transition-colors">
              {opp.suggestion}
            </h4>
            <p className="text-sm text-gray-500 leading-relaxed">
              <span className="font-semibold text-gray-400 italic">Benefit:</span> {opp.benefit}
            </p>
          </div>
        ))}
      </div>

      {userTier === UserTier.FREE && (
        <div className="mt-20 p-1 bg-gradient-to-r from-pink-200 via-rose-300 to-amber-200 rounded-[36px] shadow-2xl overflow-hidden">
          <div className="bg-white p-10 rounded-[35px] text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-50 text-amber-600 rounded-full font-bold text-xs uppercase mb-6">
              <Diamond size={14} /> Premium Feature
            </div>
            <h3 className="text-3xl font-serif font-bold text-gray-900 mb-4">Unlock Full 90-Day Roadmap</h3>
            <p className="text-gray-500 max-w-xl mx-auto mb-10 leading-relaxed text-lg">
              Get an in-depth transformation plan with daily habit trackers, specific product recommendations, and high-quality glow-up visualizations.
            </p>
            <button 
              onClick={onUpgrade}
              className="px-12 py-5 bg-gray-900 text-white rounded-3xl font-bold text-xl hover:bg-black transition-all shadow-xl hover:scale-105"
            >
              Upgrade for {PREMIUM_PRICE}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AnalysisView;
