import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { User, Shield, Trash2, History, Scale, Ruler } from 'lucide-react';
import { MeasurementHistory } from '../types';
import { MOCK_HISTORY } from '../constants';

const UserProfile: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'evolution' | 'settings'>('evolution');

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
           <h2 className="text-3xl font-bold mb-1">Seu Perfil</h2>
           <p className="text-slate-400">Gerencie seus dados e acompanhe sua evolução.</p>
        </div>
        <div className="flex bg-slate-800 p-1 rounded-lg">
          <button 
            onClick={() => setActiveTab('evolution')}
            className={`px-4 py-2 rounded-md font-medium text-sm transition-all flex items-center gap-2 ${
              activeTab === 'evolution' ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            <History size={16} /> Evolução
          </button>
          <button 
            onClick={() => setActiveTab('settings')}
            className={`px-4 py-2 rounded-md font-medium text-sm transition-all flex items-center gap-2 ${
              activeTab === 'settings' ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Shield size={16} /> Privacidade
          </button>
        </div>
      </div>

      {activeTab === 'evolution' && (
        <div className="grid md:grid-cols-2 gap-8">
          {/* Weight Chart */}
          <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
             <div className="flex items-center gap-2 mb-6">
               <div className="bg-blue-500/20 p-2 rounded-lg text-blue-400"><Scale size={20} /></div>
               <h3 className="font-bold text-lg">Histórico de Peso</h3>
             </div>
             <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={MOCK_HISTORY}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                    <XAxis dataKey="date" stroke="#64748b" fontSize={12} tickFormatter={(v) => v.split('-')[1] + '/' + v.split('-')[0].slice(2)} />
                    <YAxis stroke="#64748b" fontSize={12} domain={['dataMin - 2', 'dataMax + 2']} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px' }}
                      itemStyle={{ color: '#fff' }}
                    />
                    <Line type="monotone" dataKey="measurements.weight" stroke="#3b82f6" strokeWidth={3} dot={{r: 4, fill: '#1d4ed8', strokeWidth: 0}} />
                  </LineChart>
                </ResponsiveContainer>
             </div>
          </div>

          {/* Waist Chart */}
          <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
             <div className="flex items-center gap-2 mb-6">
               <div className="bg-purple-500/20 p-2 rounded-lg text-purple-400"><Ruler size={20} /></div>
               <h3 className="font-bold text-lg">Histórico de Cintura</h3>
             </div>
             <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={MOCK_HISTORY}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                    <XAxis dataKey="date" stroke="#64748b" fontSize={12} tickFormatter={(v) => v.split('-')[1] + '/' + v.split('-')[0].slice(2)} />
                    <YAxis stroke="#64748b" fontSize={12} domain={['dataMin - 2', 'dataMax + 2']} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px' }}
                      itemStyle={{ color: '#fff' }}
                    />
                    <Line type="monotone" dataKey="measurements.waist" stroke="#a855f7" strokeWidth={3} dot={{r: 4, fill: '#7e22ce', strokeWidth: 0}} />
                  </LineChart>
                </ResponsiveContainer>
             </div>
          </div>

          {/* History List */}
          <div className="md:col-span-2 bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden">
             <div className="p-4 bg-slate-900/50 border-b border-slate-700 font-bold">Últimas Medições</div>
             <div className="divide-y divide-slate-700">
               {MOCK_HISTORY.map((entry, idx) => (
                 <div key={idx} className="p-4 flex justify-between items-center hover:bg-slate-700/30 transition-colors">
                    <div>
                      <p className="text-white font-medium">{new Date(entry.date).toLocaleDateString('pt-BR')}</p>
                      <p className="text-xs text-slate-400">Scan via Câmera</p>
                    </div>
                    <div className="flex gap-6 text-sm">
                       <div className="text-center">
                         <span className="block text-slate-400 text-xs uppercase">Peso</span>
                         <span className="font-mono text-blue-300">{entry.measurements.weight} kg</span>
                       </div>
                       <div className="text-center">
                         <span className="block text-slate-400 text-xs uppercase">Cintura</span>
                         <span className="font-mono text-purple-300">{entry.measurements.waist} cm</span>
                       </div>
                       <div className="text-center">
                         <span className="block text-slate-400 text-xs uppercase">Peito</span>
                         <span className="font-mono text-green-300">{entry.measurements.chest} cm</span>
                       </div>
                    </div>
                 </div>
               ))}
             </div>
          </div>
        </div>
      )}

      {activeTab === 'settings' && (
        <div className="max-w-2xl mx-auto space-y-6">
           <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
             <h3 className="font-bold text-xl mb-4 flex items-center gap-2"><User size={20} className="text-blue-400"/> Dados da Conta</h3>
             <div className="grid grid-cols-2 gap-4 mb-4">
               <div>
                 <label className="text-xs text-slate-400 block mb-1">Nome</label>
                 <input type="text" value="Usuário Exemplo" readOnly className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-slate-300" />
               </div>
               <div>
                 <label className="text-xs text-slate-400 block mb-1">E-mail</label>
                 <input type="text" value="user@example.com" readOnly className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-slate-300" />
               </div>
             </div>
           </div>

           <div className="bg-red-900/10 p-6 rounded-2xl border border-red-900/30">
             <h3 className="font-bold text-xl mb-4 text-red-400 flex items-center gap-2"><Shield size={20}/> Zona de Perigo & LGPD</h3>
             <p className="text-slate-400 text-sm mb-6">
               O MedidaCerta AI respeita sua privacidade. Você tem controle total sobre seus dados biométricos e fotos. A exclusão é irreversível e remove todos os históricos de medição.
             </p>
             
             <div className="flex flex-col gap-3">
               <button className="flex items-center justify-center gap-2 w-full py-3 bg-red-600/10 border border-red-600/50 text-red-400 font-bold rounded-lg hover:bg-red-600 hover:text-white transition-all">
                 <Trash2 size={18} /> Excluir Todas as Fotos Armazenadas
               </button>
               <button className="flex items-center justify-center gap-2 w-full py-3 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition-all shadow-lg shadow-red-900/20">
                 <Trash2 size={18} /> Excluir Conta e Dados (LGPD)
               </button>
             </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default UserProfile;
