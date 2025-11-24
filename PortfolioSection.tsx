import React from 'react';
import ComparisonSlider from './ComparisonSlider';
import { MessageCircle } from 'lucide-react';

// Mock SVGs for visual demonstration
const FoxLogo = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={`w-40 h-40 ${className}`} fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M50 20L20 80L50 70L80 80L50 20Z" fill="#F97316" />
    <path d="M50 70V20L65 50L50 70Z" fill="#EA580C" />
    <circle cx="40" cy="50" r="3" fill="white" />
    <circle cx="60" cy="50" r="3" fill="white" />
  </svg>
);

const TypographyLogo = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 200 60" className={`w-64 h-24 ${className}`} fill="none" xmlns="http://www.w3.org/2000/svg">
    <text x="10" y="45" fontFamily="serif" fontSize="40" fontWeight="bold" fill="#1E293B">
      Luxury
    </text>
    <path d="M10 50H140" stroke="#1E293B" strokeWidth="2" />
  </svg>
);

const BadgeLogo = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={`w-40 h-40 ${className}`} fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="50" r="45" stroke="#059669" strokeWidth="2" fill="none" />
    <circle cx="50" cy="50" r="38" stroke="#059669" strokeWidth="1" strokeDasharray="4 2" fill="none" />
    <path d="M50 25L55 40H70L58 50L63 65L50 55L37 65L42 50L30 40H45L50 25Z" fill="#10B981" />
    <text x="50" y="85" textAnchor="middle" fontSize="10" fill="#059669" fontWeight="bold">SINCE 1995</text>
  </svg>
);

const PortfolioSection: React.FC = () => {
  return (
    <section id="portfolio" className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-brand-primary font-bold tracking-wider uppercase text-sm">Portfólio Recente</span>
          <h2 className="text-3xl md:text-4xl font-black text-brand-black mt-2 mb-4">
            Veja a diferença da <span className="text-brand-primary">Vetorização Manual</span>
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Arraste o cursor para comparar a imagem original enviada pelo cliente (Esquerda) 
            com o arquivo vetorial final entregue por nós (Direita).
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Case 1: Logo Mascote */}
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
            <div className="mb-4">
              <ComparisonSlider 
                before={<FoxLogo />} 
                after={<FoxLogo />}
                labelBefore="JPG (Baixa Res)"
                labelAfter="Vetor (AI/EPS)"
              />
            </div>
            <h3 className="text-lg font-bold text-slate-800">Redesenho de Mascote</h3>
            <p className="text-sm text-slate-500 mt-1">
              Cliente precisava ampliar o logo para adesivar a frota de carros. O original estava serrilhado.
            </p>
          </div>

          {/* Case 2: Tipografia */}
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
            <div className="mb-4">
              <ComparisonSlider 
                before={<TypographyLogo />} 
                after={<TypographyLogo />}
                labelBefore="Scan Antigo"
                labelAfter="Traço Limpo"
              />
            </div>
            <h3 className="text-lg font-bold text-slate-800">Recuperação de Tipografia</h3>
            <p className="text-sm text-slate-500 mt-1">
              Logo antigo escaneado de um cartão de visita. Letras recriadas perfeitamente.
            </p>
          </div>

          {/* Case 3: Selo/Badge */}
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
            <div className="mb-4">
               <ComparisonSlider 
                before={<BadgeLogo />} 
                after={<BadgeLogo />}
                labelBefore="PNG Transparente"
                labelAfter="Vetor Editável"
              />
            </div>
            <h3 className="text-lg font-bold text-slate-800">Selo de Garantia</h3>
            <p className="text-sm text-slate-500 mt-1">
              Conversão de selo complexo para estamparia em camisetas (Silk Screen) com separação de cores.
            </p>
          </div>
        </div>

        <div className="mt-16 text-center">
          <a 
            href="https://wa.me/32985207177" 
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#128C7E] text-white px-8 py-4 rounded-full font-bold text-lg transition-all hover:scale-105 shadow-xl"
          >
            <MessageCircle className="w-6 h-6" />
            Quero esse resultado na minha marca
          </a>
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;