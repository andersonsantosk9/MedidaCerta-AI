import React from 'react';
import { Check, Zap, ShoppingBag } from 'lucide-react';

const Pricing: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto py-10">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-extrabold mb-4">Escolha o plano ideal</h2>
        <p className="text-slate-400">Transparência total. Cancele quando quiser.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {/* User Free */}
        <div className="bg-slate-800 rounded-2xl p-8 border border-slate-700 flex flex-col">
          <div className="mb-4">
            <h3 className="text-xl font-bold text-slate-200">Usuário Básico</h3>
            <p className="text-slate-400 text-sm">Para quem compra ocasionalmente</p>
          </div>
          <div className="text-4xl font-bold text-white mb-6">Grátis</div>
          <ul className="space-y-4 mb-8 flex-1">
            <li className="flex items-center gap-3 text-slate-300"><Check size={18} className="text-blue-500" /> Medição básica por foto</li>
            <li className="flex items-center gap-3 text-slate-300"><Check size={18} className="text-blue-500" /> Provador virtual simples</li>
            <li className="flex items-center gap-3 text-slate-300"><Check size={18} className="text-blue-500" /> 1 Perfil de usuário</li>
          </ul>
          <button className="w-full py-3 rounded-lg border border-slate-600 text-white font-semibold hover:bg-slate-700 transition-colors">
            Começar Agora
          </button>
        </div>

        {/* User Premium */}
        <div className="bg-slate-900 rounded-2xl p-8 border-2 border-blue-500 relative flex flex-col transform md:-translate-y-4 shadow-2xl shadow-blue-900/20">
          <div className="absolute top-0 right-0 bg-blue-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg rounded-tr-lg">
            MAIS POPULAR
          </div>
          <div className="mb-4">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <Zap size={20} className="text-yellow-400" /> Premium
            </h3>
            <p className="text-blue-200 text-sm">Para famílias e fashionistas</p>
          </div>
          <div className="text-4xl font-bold text-white mb-6">R$ 14,90<span className="text-lg text-slate-400 font-normal">/mês</span></div>
          <ul className="space-y-4 mb-8 flex-1">
            <li className="flex items-center gap-3 text-white"><Check size={18} className="text-green-400" /> Histórico de medidas</li>
            <li className="flex items-center gap-3 text-white"><Check size={18} className="text-green-400" /> Perfis ilimitados (Família)</li>
            <li className="flex items-center gap-3 text-white"><Check size={18} className="text-green-400" /> Análise avançada de caimento</li>
            <li className="flex items-center gap-3 text-white"><Check size={18} className="text-green-400" /> Alertas de mudança corporal</li>
          </ul>
          <button className="w-full py-3 rounded-lg bg-blue-600 text-white font-bold hover:bg-blue-500 transition-colors shadow-lg shadow-blue-600/30">
            Assinar Premium
          </button>
        </div>

        {/* Store Plan */}
        <div className="bg-slate-800 rounded-2xl p-8 border border-slate-700 flex flex-col">
          <div className="mb-4">
            <h3 className="text-xl font-bold text-slate-200 flex items-center gap-2">
              <ShoppingBag size={20} className="text-purple-400" /> Lojistas
            </h3>
            <p className="text-slate-400 text-sm">Aumente sua conversão</p>
          </div>
          <div className="text-4xl font-bold text-white mb-6">R$ 199<span className="text-lg text-slate-400 font-normal">/mês</span></div>
          <ul className="space-y-4 mb-8 flex-1">
            <li className="flex items-center gap-3 text-slate-300"><Check size={18} className="text-purple-500" /> Painel de Analytics</li>
            <li className="flex items-center gap-3 text-slate-300"><Check size={18} className="text-purple-500" /> API para E-commerce</li>
            <li className="flex items-center gap-3 text-slate-300"><Check size={18} className="text-purple-500" /> Até 500 produtos</li>
            <li className="flex items-center gap-3 text-slate-300"><Check size={18} className="text-purple-500" /> Suporte Prioritário</li>
          </ul>
          <button className="w-full py-3 rounded-lg border border-purple-500 text-purple-400 font-semibold hover:bg-purple-500/10 transition-colors">
            Falar com Consultor
          </button>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
