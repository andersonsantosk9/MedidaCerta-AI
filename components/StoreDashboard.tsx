import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, CartesianGrid } from 'recharts';
import { ArrowUpRight, ArrowDownRight, Users, RefreshCcw } from 'lucide-react';

const data = [
  { name: 'Jan', sales: 4000, returns: 240 },
  { name: 'Fev', sales: 3000, returns: 139 },
  { name: 'Mar', sales: 2000, returns: 98 },
  { name: 'Abr', sales: 2780, returns: 39 },
  { name: 'Mai', sales: 1890, returns: 48 },
  { name: 'Jun', sales: 2390, returns: 38 },
];

const StatCard = ({ title, value, trend, isPositive, icon }: any) => (
  <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
    <div className="flex justify-between items-start mb-4">
      <div className="bg-slate-700 p-2 rounded-lg text-blue-400">
        {icon}
      </div>
      <div className={`flex items-center text-sm ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
        {isPositive ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
        {trend}
      </div>
    </div>
    <h3 className="text-slate-400 text-sm mb-1">{title}</h3>
    <p className="text-2xl font-bold text-white">{value}</p>
  </div>
);

const StoreDashboard: React.FC = () => {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold mb-2">Painel do Lojista</h2>
        <p className="text-slate-400">Acompanhe como o MedidaCerta AI está impactando suas vendas.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard 
          title="Taxa de Devolução" 
          value="1.2%" 
          trend="-15% vs mês anterior" 
          isPositive={true} // Positive context (reduction is good)
          icon={<RefreshCcw size={20} />}
        />
        <StatCard 
          title="Conversão (Provador)" 
          value="8.5%" 
          trend="+3.2% vs mês anterior" 
          isPositive={true}
          icon={<Users size={20} />}
        />
        <StatCard 
          title="Receita Total" 
          value="R$ 124.5k" 
          trend="+12% vs mês anterior" 
          isPositive={true}
          icon={<BarChart size={20} className="w-5 h-5" />} // Just using generic icon
        />
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
          <h3 className="text-lg font-bold mb-6">Comparativo: Vendas x Devoluções</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc' }}
                  itemStyle={{ color: '#f8fafc' }}
                />
                <Line type="monotone" dataKey="sales" stroke="#3b82f6" strokeWidth={2} dot={{ r: 4 }} name="Vendas" />
                <Line type="monotone" dataKey="returns" stroke="#ef4444" strokeWidth={2} dot={{ r: 4 }} name="Devoluções" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
           <h3 className="text-lg font-bold mb-6">Tamanhos Mais Recomendados</h3>
           <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={[
                { name: 'P', value: 20 },
                { name: 'M', value: 45 },
                { name: 'G', value: 30 },
                { name: 'GG', value: 15 },
              ]}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip 
                  cursor={{fill: '#334155', opacity: 0.4}}
                  contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc' }}
                />
                <Bar dataKey="value" fill="#8b5cf6" radius={[4, 4, 0, 0]} name="Recomendações" />
              </BarChart>
            </ResponsiveContainer>
           </div>
        </div>
      </div>

      <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
        <div className="p-6 border-b border-slate-700">
          <h3 className="font-bold">Integrações Ativas</h3>
        </div>
        <div className="p-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          {['Shopify', 'VTEX', 'WooCommerce', 'Nuvemshop'].map(platform => (
            <div key={platform} className="flex items-center justify-between p-4 bg-slate-900 rounded-lg">
              <span className="font-medium">{platform}</span>
              <span className="w-3 h-3 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StoreDashboard;
