import React, { useState, useEffect } from 'react';
import { Ruler, Save } from 'lucide-react';
import { BodyMeasurements } from '../types';

interface Props {
  currentMeasurements: BodyMeasurements;
  onSave: (measurements: Partial<BodyMeasurements>) => void;
}

const ManualMeasurement: React.FC<Props> = ({ currentMeasurements, onSave }) => {
  const [formData, setFormData] = useState<BodyMeasurements>(currentMeasurements);
  const [unit, setUnit] = useState<'cm' | 'in'>('cm');

  // Update local state if props change (e.g. from camera)
  useEffect(() => {
    setFormData(currentMeasurements);
  }, [currentMeasurements]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: parseFloat(value) || 0
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  const InputField = ({ label, name, value }: { label: string, name: keyof BodyMeasurements, value: number }) => (
    <div className="space-y-1">
      <label className="text-sm font-medium text-slate-300">{label} ({unit})</label>
      <input
        type="number"
        name={name}
        value={value || ''}
        onChange={handleChange}
        className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
        placeholder="0.00"
      />
    </div>
  );

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-slate-800 rounded-2xl p-6 md:p-8 border border-slate-700 shadow-xl">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Ruler className="text-purple-400" />
            Medidas Manuais
          </h2>
          <div className="flex bg-slate-700 rounded-lg p-1">
            <button
              onClick={() => setUnit('cm')}
              className={`px-3 py-1 text-sm rounded-md transition-all ${unit === 'cm' ? 'bg-slate-600 text-white shadow' : 'text-slate-400'}`}
            >
              CM
            </button>
            <button
              onClick={() => setUnit('in')}
              className={`px-3 py-1 text-sm rounded-md transition-all ${unit === 'in' ? 'bg-slate-600 text-white shadow' : 'text-slate-400'}`}
            >
              POL
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InputField label="Altura" name="height" value={formData.height} />
            <InputField label="Peso Estimado (kg)" name="weight" value={formData.weight} />
            <InputField label="Peito / Busto" name="chest" value={formData.chest} />
            <InputField label="Cintura" name="waist" value={formData.waist} />
            <InputField label="Quadril" name="hips" value={formData.hips} />
            <InputField label="Ombros" name="shoulder" value={formData.shoulder} />
          </div>

          <div className="pt-4 border-t border-slate-700">
            <button
              type="submit"
              className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg shadow-lg shadow-blue-600/20 transition-all flex items-center justify-center gap-2"
            >
              <Save size={18} />
              Salvar Medidas
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ManualMeasurement;
