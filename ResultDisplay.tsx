import React from 'react';
import { AIAnalysis, LoadingState } from '../types';
import { CheckCircle2, Clock, FileBox, ShieldCheck, Loader2 } from 'lucide-react';

interface ResultDisplayProps {
  analysis: AIAnalysis | null;
  loadingState: LoadingState;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ analysis, loadingState }) => {
  if (loadingState.status === 'analyzing') {
    return (
      <div className="h-full min-h-[400px] flex flex-col items-center justify-center p-8 bg-white rounded-xl shadow-xl border border-slate-200">
        <Loader2 className="w-12 h-12 text-brand-primary animate-spin mb-4" />
        <h3 className="text-xl font-bold text-slate-700">Analisando solicitação...</h3>
        <p className="text-slate-500 text-center mt-2">Nossa IA está verificando a melhor técnica de vetorização para o seu caso.</p>
      </div>
    );
  }

  if (!analysis) {
    // Initial State placeholder (Features)
    return (
      <div className="h-full flex flex-col justify-center gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
            <ShieldCheck className="w-6 h-6 text-brand-primary" />
          </div>
          <h3 className="font-bold text-lg text-slate-800 mb-2">Vetorização 100% Manual</h3>
          <p className="text-slate-600 text-sm">Nada de rastreio automático. Refazemos cada nó e curva para garantir a geometria perfeita para corte e impressão.</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
          <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
            <FileBox className="w-6 h-6 text-green-600" />
          </div>
          <h3 className="font-bold text-lg text-slate-800 mb-2">Arquivos Profissionais</h3>
          <p className="text-slate-600 text-sm">Entregamos em AI, EPS, SVG, PDF e CDR. Cores separadas por camadas (CMYK/Pantone) prontas para produção.</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
          <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
            <Clock className="w-6 h-6 text-purple-600" />
          </div>
          <h3 className="font-bold text-lg text-slate-800 mb-2">Entrega Express</h3>
          <p className="text-slate-600 text-sm">Prazos ágeis para urgências. Logotipos simples entregues em até 24 horas úteis.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-2xl overflow-hidden border-t-4 border-brand-accent animate-fade-in">
      <div className="bg-brand-black p-6 text-white">
        <div className="flex items-center gap-3 mb-2">
          <CheckCircle2 className="w-8 h-8 text-brand-accent" />
          <h2 className="text-2xl font-bold">Pedido Recebido!</h2>
        </div>
        <p className="text-slate-300">Confira abaixo a análise preliminar do seu projeto.</p>
      </div>

      <div className="p-8 space-y-6">
        <div>
          <h4 className="text-xs font-bold text-brand-primary uppercase tracking-wider mb-2">Diagnóstico Técnico</h4>
          <p className="text-slate-700 text-lg leading-relaxed border-l-4 border-brand-primary pl-4 bg-slate-50 p-3 rounded-r-lg">
            {analysis.technicalSummary}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-slate-50 p-4 rounded-lg">
            <h4 className="text-xs font-bold text-slate-500 uppercase mb-1">Nível de Complexidade</h4>
            <span className={`text-lg font-bold ${
              analysis.complexity === 'Alta' ? 'text-red-600' : 
              analysis.complexity === 'Média' ? 'text-orange-600' : 'text-green-600'
            }`}>
              {analysis.complexity}
            </span>
          </div>
          <div className="bg-slate-50 p-4 rounded-lg">
             <h4 className="text-xs font-bold text-slate-500 uppercase mb-1">Prazo Estimado</h4>
             <span className="text-lg font-bold text-brand-black">{analysis.estimatedTurnaround}</span>
          </div>
        </div>

        <div>
          <h4 className="text-xs font-bold text-slate-500 uppercase mb-2">Formatos Inclusos na Entrega</h4>
          <div className="flex flex-wrap gap-2">
            {analysis.suggestedFormats.map((fmt, idx) => (
              <span key={idx} className="px-3 py-1 bg-slate-200 text-slate-700 text-sm font-bold rounded-full">
                {fmt}
              </span>
            ))}
          </div>
        </div>

        <div className="bg-green-50 border border-green-200 p-4 rounded-lg flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
          <div>
            <h4 className="font-bold text-green-800 text-sm">Garantia VetorPro</h4>
            <p className="text-green-700 text-sm italic">"{analysis.marketingHook}"</p>
          </div>
        </div>

        <div className="pt-4 text-center border-t border-slate-100">
          <p className="text-slate-600 mb-4">Enviamos uma cópia desta análise para seu email.</p>
          <button 
             onClick={() => window.location.reload()} 
             className="text-brand-primary font-semibold hover:text-blue-700 hover:underline"
          >
            Fazer nova solicitação
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResultDisplay;
