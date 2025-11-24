import React from 'react';
import { LeadData } from '../types';
import { Send, PenTool } from 'lucide-react';

interface InputFormProps {
  data: LeadData;
  setData: React.Dispatch<React.SetStateAction<LeadData>>;
  onSubmit: () => void;
  isLoading: boolean;
}

const InputForm: React.FC<InputFormProps> = ({ data, setData, onSubmit, isLoading }) => {
  const handleChange = (field: keyof LeadData, value: string) => {
    setData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-2xl border border-slate-200">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-brand-black flex items-center gap-2">
          <PenTool className="w-6 h-6 text-brand-primary" />
          Solicitar Análise Gratuita
        </h3>
        <p className="text-slate-500 mt-2 text-sm">
          Descreva sua necessidade e receba uma avaliação técnica instantânea via IA + orçamento preliminar.
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Seu Nome</label>
          <input
            type="text"
            value={data.name}
            onChange={(e) => handleChange('name', e.target.value)}
            className="w-full p-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-primary focus:border-transparent outline-none transition-all"
            placeholder="Como devemos te chamar?"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Email Profissional</label>
          <input
            type="email"
            value={data.email}
            onChange={(e) => handleChange('email', e.target.value)}
            className="w-full p-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-primary focus:border-transparent outline-none transition-all"
            placeholder="contato@suaempresa.com"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">O que você precisa vetorizar?</label>
          <select
            value={data.projectType}
            onChange={(e) => handleChange('projectType', e.target.value as any)}
            className="w-full p-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-primary focus:border-transparent outline-none bg-white"
          >
            <option value="logotipo">Logotipo (Pixelado/Baixa Qualidade)</option>
            <option value="ilustracao">Ilustração ou Desenho a Mão</option>
            <option value="estampa">Arte para Estamparia/Serigrafia</option>
            <option value="outro">Outro / Arquivo para Corte (CNC/Laser)</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Detalhes do Projeto</label>
          <textarea
            value={data.description}
            onChange={(e) => handleChange('description', e.target.value)}
            placeholder="Ex: Tenho o logo da empresa apenas em JPG pequeno e preciso colocar na fachada. Preciso das cores separadas."
            rows={3}
            className="w-full p-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-primary focus:border-transparent outline-none transition-all resize-none"
          />
        </div>

        <button
          onClick={onSubmit}
          disabled={isLoading || !data.name || !data.email || !data.description}
          className={`w-full py-4 rounded-lg font-bold text-white text-lg shadow-lg flex items-center justify-center gap-2 transition-all
            ${isLoading || !data.name || !data.email || !data.description
              ? 'bg-slate-400 cursor-not-allowed' 
              : 'bg-brand-primary hover:bg-blue-700 hover:-translate-y-1'
            }`}
        >
          {isLoading ? (
            'Analisando...'
          ) : (
            <>
              Enviar para Análise <Send className="w-5 h-5" />
            </>
          )}
        </button>
        
        <p className="text-xs text-center text-slate-400 mt-4">
          Seus dados estão seguros. Entraremos em contato em até 24h após a análise.
        </p>
      </div>
    </div>
  );
};

export default InputForm;
