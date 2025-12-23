
import React, { useRef } from 'react';
import { TransformationPlan, UserTier } from '../types';
import { CheckCircle2, Calendar, BookOpen, Download, Lock, Trophy, Sparkles, ExternalLink } from 'lucide-react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

interface PlanViewProps {
  plan: TransformationPlan;
  userTier: UserTier;
  onUpgrade: () => void;
}

const PlanView: React.FC<PlanViewProps> = ({ plan, userTier, onUpgrade }) => {
  const planRef = useRef<HTMLDivElement>(null);

  const handleDownloadPdf = async () => {
    if (userTier !== UserTier.PREMIUM) {
      onUpgrade();
      return;
    }

    if (!planRef.current) return;
    
    const canvas = await html2canvas(planRef.current);
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save('Glow-AI-Transformation-Plan.pdf');
  };

  const renderItemWithLinks = (text: string) => {
    // Regex for basic URL detection
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    const parts = text.split(urlRegex);
    
    return parts.map((part, i) => {
      if (part.match(urlRegex)) {
        return (
          <a 
            key={i} 
            href={part} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-pink-600 hover:text-pink-700 underline flex items-center gap-1 inline-flex break-all"
          >
            Video Resource <ExternalLink size={12} />
          </a>
        );
      }
      return part;
    });
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-6 py-12">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-12">
        <div>
          <h2 className="text-4xl font-serif font-bold text-gray-900 mb-2">
            Your {plan.durationDays}-Day Journey
          </h2>
          <p className="text-gray-500">Step-by-step roadmap to your radiant transformation.</p>
        </div>
        <button 
          onClick={handleDownloadPdf}
          className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-white border border-gray-200 rounded-2xl font-bold text-gray-700 hover:bg-gray-50 transition-all shadow-sm"
        >
          {userTier === UserTier.PREMIUM ? <Download size={20} /> : <Lock size={20} className="text-amber-400" />}
          Download Plan PDF
        </button>
      </div>

      <div ref={planRef} className="bg-white p-8 md:p-12 rounded-[40px] border border-gray-100 shadow-lg space-y-16">
        {/* Routines Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <section>
            <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <BookOpen size={20} className="text-pink-500" />
              Skincare Routine
            </h3>
            <ul className="space-y-4">
              {plan.routines.skin.map((item, i) => (
                <li key={i} className="flex gap-4 text-gray-600 text-sm md:text-base">
                  <div className="mt-1 w-5 h-5 rounded-full bg-pink-50 flex items-center justify-center flex-shrink-0 text-pink-500">
                    <CheckCircle2 size={14} />
                  </div>
                  <div>{renderItemWithLinks(item)}</div>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <Calendar size={20} className="text-blue-500" />
              Hair Care Routine
            </h3>
            <ul className="space-y-4">
              {plan.routines.hair.map((item, i) => (
                <li key={i} className="flex gap-4 text-gray-600 text-sm md:text-base">
                  <div className="mt-1 w-5 h-5 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0 text-blue-500">
                    <CheckCircle2 size={14} />
                  </div>
                  <div>{renderItemWithLinks(item)}</div>
                </li>
              ))}
            </ul>
          </section>
          
          <section>
            <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <Trophy size={20} className="text-amber-500" />
              Facial Grooming
            </h3>
            <ul className="space-y-4">
              {plan.routines.facial.map((item, i) => (
                <li key={i} className="flex gap-4 text-gray-600 text-sm md:text-base">
                  <div className="mt-1 w-5 h-5 rounded-full bg-amber-50 flex items-center justify-center flex-shrink-0 text-amber-500">
                    <CheckCircle2 size={14} />
                  </div>
                  <div>{renderItemWithLinks(item)}</div>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <Sparkles size={20} className="text-purple-500" />
              Fitness & Lifestyle
            </h3>
            <ul className="space-y-4">
              {plan.routines.lifestyle.map((item, i) => (
                <li key={i} className="flex gap-4 text-gray-600 text-sm md:text-base">
                  <div className="mt-1 w-5 h-5 rounded-full bg-purple-50 flex items-center justify-center flex-shrink-0 text-purple-500">
                    <CheckCircle2 size={14} />
                  </div>
                  <div>{renderItemWithLinks(item)}</div>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Checklists & Milestones */}
        <div className="pt-12 border-t border-gray-100 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-serif font-bold text-gray-900 mb-8">Daily Habits Checklist</h3>
            <div className="space-y-4">
              {plan.checklists.map((item, i) => (
                <div key={i} className="p-4 bg-gray-50 rounded-2xl flex items-center gap-4 border border-gray-100">
                  <div className="w-6 h-6 rounded-lg border-2 border-pink-200"></div>
                  <span className="font-medium text-gray-700 text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="text-2xl font-serif font-bold text-gray-900 mb-8">Success Milestones</h3>
            <div className="space-y-6 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-[2px] before:bg-pink-100">
              {plan.milestones.map((item, i) => (
                <div key={i} className="pl-10 relative">
                  <div className="absolute left-0 top-1.5 w-6 h-6 rounded-full bg-white border-2 border-pink-400 z-10"></div>
                  <p className="font-bold text-gray-800 mb-1">Milestone {i + 1}</p>
                  <p className="text-sm text-gray-500 leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Motivational Footer */}
        <div className="p-10 bg-pink-50 rounded-[32px] text-center border border-pink-100">
          <p className="text-2xl font-serif italic text-pink-700 leading-relaxed mb-4">
            "Your appearance is a reflection of your care. Consistency is the secret ingredient to beauty."
          </p>
          <p className="text-pink-500 font-bold uppercase tracking-widest text-xs">Glow AI – Personal Beauty Coach</p>
        </div>
      </div>
    </div>
  );
};

export default PlanView;
