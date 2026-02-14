import React, { useState } from 'react';
import { ShoppingBag, Star, AlertTriangle, CheckCircle, Shirt, Globe, Layers } from 'lucide-react';
import { BodyMeasurements, Product, FitRecommendation } from '../types';
import { MOCK_PRODUCTS } from '../constants';
import { getFitRecommendation } from '../services/geminiService';

interface Props {
  measurements: BodyMeasurements;
}

const FittingRoom: React.FC<Props> = ({ measurements }) => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [recommendation, setRecommendation] = useState<FitRecommendation | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [sizeStandard, setSizeStandard] = useState<'br' | 'us' | 'eu' | 'numeric'>('br');

  const handleProductSelect = async (product: Product) => {
    setSelectedProduct(product);
    setIsLoading(true);
    setRecommendation(null);
    
    // Check if we have valid measurements
    if (measurements.chest === 0) {
      setIsLoading(false);
      return;
    }

    const rec = await getFitRecommendation(measurements, product);
    setRecommendation(rec);
    setIsLoading(false);
  };

  const getFitColor = (status: string) => {
    switch (status) {
      case 'tight': return 'text-orange-500';
      case 'perfect': return 'text-green-500';
      case 'loose': return 'text-blue-400';
      default: return 'text-slate-400';
    }
  };

  const getFitBg = (status: string) => {
    switch (status) {
      case 'tight': return 'bg-orange-500';
      case 'perfect': return 'bg-green-500';
      case 'loose': return 'bg-blue-500';
      default: return 'bg-slate-400';
    }
  };

  const getFitLabel = (status: string) => {
     switch (status) {
      case 'tight': return 'Justo';
      case 'perfect': return 'Perfeito';
      case 'loose': return 'Largo';
      default: return '-';
    }
  };

  if (measurements.chest === 0) {
    return (
      <div className="text-center py-20 bg-slate-800 rounded-2xl border border-slate-700">
        <AlertTriangle className="mx-auto h-16 w-16 text-yellow-500 mb-4" />
        <h2 className="text-2xl font-bold mb-2">Medidas Necessárias</h2>
        <p className="text-slate-400 mb-6">Por favor, realize a medição corporal (Câmera ou Manual) antes de acessar o provador.</p>
      </div>
    );
  }

  return (
    <div className="grid lg:grid-cols-12 gap-8 h-[calc(100vh-140px)] min-h-[600px]">
      {/* Product List - Left Sidebar */}
      <div className="lg:col-span-3 bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden flex flex-col">
        <div className="p-4 border-b border-slate-700 bg-slate-900/50">
          <h3 className="font-bold flex items-center gap-2">
            <Shirt className="text-blue-400" size={20} /> Catálogo
          </h3>
        </div>
        <div className="overflow-y-auto flex-1 p-3 space-y-3">
          {MOCK_PRODUCTS.map(product => (
            <div 
              key={product.id}
              onClick={() => handleProductSelect(product)}
              className={`p-3 rounded-xl border transition-all cursor-pointer flex gap-3 group ${
                selectedProduct?.id === product.id 
                  ? 'bg-blue-900/20 border-blue-500 ring-1 ring-blue-500' 
                  : 'bg-slate-700/30 border-slate-700 hover:border-slate-500 hover:bg-slate-700'
              }`}
            >
              <img src={product.image} alt={product.name} className="w-16 h-20 object-cover rounded-lg bg-slate-800" />
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-slate-100 text-sm truncate">{product.name}</h4>
                <p className="text-xs text-slate-400 truncate">{product.brand}</p>
                <div className="flex justify-between items-end mt-2">
                  <p className="text-blue-400 font-bold text-sm">R$ {product.price.toFixed(0)}</p>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 uppercase">
                    {product.fitType}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Fitting Area */}
      <div className="lg:col-span-9 flex flex-col gap-6">
        {selectedProduct ? (
          <div className="flex-1 grid md:grid-cols-2 gap-6">
            
            {/* Visual Avatar / Fit Map */}
            <div className="bg-slate-800 rounded-2xl border border-slate-700 relative overflow-hidden flex items-center justify-center p-8">
               <div className="absolute top-4 left-4 z-10 bg-black/40 backdrop-blur-md px-3 py-1 rounded-full text-xs text-white border border-white/10">
                 Avatar 3D Gerado por IA
               </div>
               
               {/* Simplified 3D Mannequin Visual Representation */}
               <div className="relative w-64 h-[500px] flex items-center justify-center">
                  {/* Silhouette SVG */}
                  <svg viewBox="0 0 200 400" className="w-full h-full drop-shadow-2xl">
                    <defs>
                      <linearGradient id="bodyGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#334155" />
                        <stop offset="50%" stopColor="#475569" />
                        <stop offset="100%" stopColor="#334155" />
                      </linearGradient>
                    </defs>
                    {/* Head */}
                    <circle cx="100" cy="40" r="25" fill="url(#bodyGrad)" />
                    {/* Torso */}
                    <path d="M70,70 Q100,100 130,70 L140,150 Q100,220 60,150 Z" fill="url(#bodyGrad)" />
                    {/* Legs */}
                    <path d="M65,155 L60,350 L90,350 L95,200 L105,200 L110,350 L140,350 L135,155 Z" fill="url(#bodyGrad)" />
                    {/* Arms */}
                    <path d="M65,75 L40,180 L60,185 L80,90 Z" fill="url(#bodyGrad)" />
                    <path d="M135,75 L160,180 L140,185 L120,90 Z" fill="url(#bodyGrad)" />
                  </svg>

                  {/* Heatmap Overlays - Only show if recommendation exists */}
                  {!isLoading && recommendation && (
                    <>
                      {/* Chest Overlay */}
                      <div className={`absolute top-[22%] w-[40%] h-[10%] rounded-full blur-xl opacity-60 ${getFitBg(recommendation.fitMap.chest)} animate-pulse`}></div>
                      {/* Waist Overlay */}
                      <div className={`absolute top-[38%] w-[35%] h-[8%] rounded-full blur-xl opacity-60 ${getFitBg(recommendation.fitMap.waist)} animate-pulse`}></div>
                       {/* Hips Overlay */}
                       <div className={`absolute top-[48%] w-[42%] h-[8%] rounded-full blur-xl opacity-60 ${getFitBg(recommendation.fitMap.hips)} animate-pulse`}></div>
                    </>
                  )}
               </div>

               {/* Legend */}
               {!isLoading && recommendation && (
                 <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-4 text-xs font-semibold">
                   <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-orange-500 shadow-[0_0_8px_orange]"></div> Justo</div>
                   <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_green]"></div> Perfeito</div>
                   <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_8px_blue]"></div> Largo</div>
                 </div>
               )}
            </div>

            {/* Analysis Panel */}
            <div className="flex flex-col gap-4">
              {isLoading ? (
                 <div className="h-full bg-slate-800 rounded-2xl border border-slate-700 flex flex-col items-center justify-center p-8 text-center">
                    <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-6"></div>
                    <h3 className="text-xl font-bold text-white mb-2">Simulando Caimento...</h3>
                    <p className="text-slate-400">Analisando elasticidade do tecido, geometria da peça e suas medidas.</p>
                 </div>
              ) : recommendation && (
                <>
                  {/* Top Score Card */}
                  <div className="bg-gradient-to-br from-blue-900/60 to-purple-900/60 border border-blue-500/30 rounded-2xl p-6 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-10"><ShoppingBag size={120} /></div>
                    
                    <div className="flex justify-between items-start mb-4 relative z-10">
                       <div>
                         <span className="text-blue-300 text-sm font-semibold uppercase tracking-wider">Tamanho Recomendado</span>
                         <h2 className="text-5xl font-black text-white mt-1">
                           {sizeStandard === 'br' && recommendation.sizeConversions.br}
                           {sizeStandard === 'us' && recommendation.sizeConversions.us}
                           {sizeStandard === 'eu' && recommendation.sizeConversions.eu}
                           {sizeStandard === 'numeric' && recommendation.sizeConversions.numeric}
                         </h2>
                       </div>
                       <div className="bg-white/10 backdrop-blur-md rounded-lg p-2 flex flex-col items-center border border-white/10">
                         <Star className="text-yellow-400 fill-yellow-400" size={20} />
                         <span className="text-white font-bold text-lg">{recommendation.fitScore}%</span>
                         <span className="text-[10px] text-white/70">Compatibilidade</span>
                       </div>
                    </div>

                    {/* Standard Switcher */}
                    <div className="flex bg-black/20 rounded-lg p-1 w-max relative z-10">
                      {(['br', 'us', 'eu', 'numeric'] as const).map((std) => (
                        <button
                          key={std}
                          onClick={() => setSizeStandard(std)}
                          className={`px-3 py-1 rounded text-xs font-bold transition-all ${
                            sizeStandard === std ? 'bg-white text-blue-900 shadow' : 'text-blue-200 hover:text-white'
                          }`}
                        >
                          {std.toUpperCase()}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* AI Message */}
                  <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 flex-1">
                    <div className="flex items-start gap-3 mb-4">
                      <div className="bg-blue-500/20 p-2 rounded-lg text-blue-400"><Layers size={20} /></div>
                      <div>
                        <h4 className="font-bold text-white">Análise do Consultor</h4>
                        <p className="text-xs text-slate-400">Baseado em milhares de data points</p>
                      </div>
                    </div>
                    <p className="text-slate-300 italic leading-relaxed">
                      "{recommendation.analysis}"
                    </p>

                    <div className="mt-6 grid grid-cols-3 gap-3">
                      {Object.entries(recommendation.fitMap).map(([part, status]) => (
                        <div key={part} className="bg-slate-700/50 p-3 rounded-lg text-center border border-slate-700">
                          <p className="text-[10px] text-slate-400 uppercase mb-1">{part === 'chest' ? 'Peito' : part === 'waist' ? 'Cintura' : 'Quadril'}</p>
                          <p className={`font-bold text-sm ${getFitColor(status as string)}`}>
                            {getFitLabel(status as string)}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action */}
                  <button className="w-full py-4 bg-green-600 hover:bg-green-500 text-white font-bold rounded-xl shadow-lg shadow-green-600/20 transition-all flex items-center justify-center gap-2">
                    <CheckCircle size={20} />
                    Adicionar ao Carrinho (Tam: {recommendation.recommendedSize})
                  </button>
                </>
              )}
            </div>
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center bg-slate-800/30 rounded-2xl border-2 border-dashed border-slate-700 text-slate-500 p-12 text-center">
            <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mb-6 shadow-inner">
               <ShoppingBag size={32} className="opacity-50" />
            </div>
            <h3 className="text-xl font-bold text-slate-300 mb-2">O provador está vazio</h3>
            <p className="max-w-md mx-auto">Selecione uma peça do catálogo à esquerda para ver como ela ficaria em você usando nossa tecnologia de simulação.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default FittingRoom;
