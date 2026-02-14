import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Camera, Upload, AlertCircle, Check, X, RefreshCw, Sun, User, Shirt, Zap, CheckCircle } from 'lucide-react';
import { analyzeBodyImage, validateImageQuality, fileToGenerativePart } from '../services/geminiService';
import { BodyMeasurements, QualityCheckResult } from '../types';

interface Props {
  onComplete: (measurements: Partial<BodyMeasurements>) => void;
}

const CameraMeasurement: React.FC<Props> = ({ onComplete }) => {
  // State
  const [image, setImage] = useState<string | null>(null);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [step, setStep] = useState<'intro' | 'camera' | 'review' | 'measuring'>('intro');
  const [qualityResult, setQualityResult] = useState<QualityCheckResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Refs
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Start Camera Stream
  const startCamera = async () => {
    try {
      setError(null);
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 1920 } } 
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsCameraOpen(true);
        setStep('camera');
      }
    } catch (err) {
      setError("Não foi possível acessar a câmera. Verifique as permissões.");
      console.error(err);
    }
  };

  // Stop Camera Stream
  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
      setIsCameraOpen(false);
    }
  };

  // Capture Photo
  const capturePhoto = useCallback(() => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      const context = canvas.getContext('2d');

      if (context) {
        // Set canvas dimensions to match video
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        
        const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
        setImage(dataUrl);
        stopCamera();
        runQualityCheck(dataUrl);
      }
    }
  }, []);

  // Handle File Upload
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      try {
        const base64 = await fileToGenerativePart(file);
        const dataUrl = `data:${file.type};base64,${base64}`;
        setImage(dataUrl);
        setStep('review');
        runQualityCheck(dataUrl);
      } catch (err) {
        setError("Erro ao processar imagem.");
      }
    }
  };

  // Run Quality Check (AI)
  const runQualityCheck = async (imgData: string) => {
    setStep('review');
    setIsProcessing(true);
    setQualityResult(null);
    setError(null);

    try {
      // Remove header for API
      const base64Data = imgData.split(',')[1];
      const result = await validateImageQuality(base64Data);
      setQualityResult(result);
    } catch (err) {
      setError("Não foi possível verificar a qualidade da imagem.");
    } finally {
      setIsProcessing(false);
    }
  };

  // Run Final Measurement
  const startMeasurement = async () => {
    if (!image) return;
    setStep('measuring');
    setIsProcessing(true);

    try {
      const base64Data = image.split(',')[1];
      const results = await analyzeBodyImage(base64Data);
      if (results) {
        onComplete(results);
      } else {
        setError("Não foi possível identificar o corpo.");
        setStep('review');
      }
    } catch (err) {
      setError("Erro na conexão com a IA.");
      setStep('review');
    } finally {
      setIsProcessing(false);
    }
  };

  const reset = () => {
    setImage(null);
    setQualityResult(null);
    setStep('intro');
    setError(null);
  };

  const retake = () => {
    setImage(null);
    setQualityResult(null);
    startCamera();
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => stopCamera();
  }, []);

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-slate-800 rounded-2xl shadow-2xl border border-slate-700 overflow-hidden relative min-h-[500px] flex flex-col">
        {/* Header */}
        <div className="bg-slate-900/80 p-4 border-b border-slate-700 flex justify-between items-center z-20">
          <h2 className="text-xl font-bold flex items-center gap-2 text-white">
            <Camera className="text-blue-400" />
            Medição Inteligente
          </h2>
          {step !== 'intro' && (
            <button onClick={reset} className="text-sm text-slate-400 hover:text-white">
              Cancelar
            </button>
          )}
        </div>

        {/* Content Body */}
        <div className="flex-1 relative bg-black flex flex-col items-center justify-center p-4">
          
          {/* STEP 1: INTRO */}
          {step === 'intro' && (
            <div className="text-center max-w-md space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 p-6 rounded-full w-24 h-24 mx-auto flex items-center justify-center border border-blue-500/30 shadow-[0_0_30px_rgba(59,130,246,0.3)]">
                <Zap size={40} className="text-blue-400" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">Vamos medir seu corpo?</h3>
                <p className="text-slate-400">Nossa IA analisa sua silhueta para encontrar o tamanho perfeito.</p>
              </div>

              <div className="space-y-4 text-left bg-slate-800/50 p-6 rounded-xl border border-slate-700">
                 <div className="flex items-start gap-3">
                   <div className="bg-slate-700 p-2 rounded-lg"><Sun size={20} className="text-yellow-400" /></div>
                   <div>
                     <p className="font-semibold text-slate-200">Iluminação</p>
                     <p className="text-xs text-slate-400">Ambiente claro, luz frontal.</p>
                   </div>
                 </div>
                 <div className="flex items-start gap-3">
                   <div className="bg-slate-700 p-2 rounded-lg"><User size={20} className="text-green-400" /></div>
                   <div>
                     <p className="font-semibold text-slate-200">Postura</p>
                     <p className="text-xs text-slate-400">Em pé, corpo inteiro visível.</p>
                   </div>
                 </div>
                 <div className="flex items-start gap-3">
                   <div className="bg-slate-700 p-2 rounded-lg"><Shirt size={20} className="text-purple-400" /></div>
                   <div>
                     <p className="font-semibold text-slate-200">Roupas</p>
                     <p className="text-xs text-slate-400">Roupas justas ou esportivas.</p>
                   </div>
                 </div>
              </div>

              <div className="flex flex-col gap-3">
                <button 
                  onClick={startCamera}
                  className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl shadow-lg shadow-blue-600/25 transition-all flex items-center justify-center gap-2"
                >
                  <Camera size={20} />
                  Abrir Câmera
                </button>
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full py-3 bg-slate-700 hover:bg-slate-600 text-white font-medium rounded-xl transition-all flex items-center justify-center gap-2"
                >
                  <Upload size={20} />
                  Carregar Foto
                </button>
                <input 
                   type="file" 
                   ref={fileInputRef} 
                   className="hidden" 
                   accept="image/*"
                   onChange={handleFileChange}
                 />
              </div>
            </div>
          )}

          {/* STEP 2: CAMERA STREAM */}
          {step === 'camera' && (
            <div className="relative w-full h-full flex flex-col items-center justify-center">
              <video 
                ref={videoRef} 
                autoPlay 
                playsInline 
                className="absolute inset-0 w-full h-full object-cover opacity-90"
                onLoadedMetadata={() => {
                  if(videoRef.current) videoRef.current.play();
                }}
              />
              
              {/* Overlay Guide */}
              <div className="absolute inset-0 pointer-events-none z-10 flex items-center justify-center">
                <div className="w-[80%] h-[85%] border-2 border-white/50 rounded-[3rem] relative shadow-[0_0_0_9999px_rgba(0,0,0,0.5)]">
                    <div className="absolute top-4 left-0 w-full text-center text-white/90 text-sm font-medium bg-black/40 py-1 rounded-full">
                      Posicione o corpo aqui
                    </div>
                </div>
              </div>

              <div className="absolute bottom-8 z-20">
                <button 
                  onClick={capturePhoto}
                  className="w-20 h-20 rounded-full border-4 border-white bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/40 transition-all hover:scale-105 active:scale-95 shadow-xl"
                >
                  <div className="w-16 h-16 rounded-full bg-white"></div>
                </button>
              </div>
            </div>
          )}

          {/* STEP 3 & 4: REVIEW & MEASURING */}
          {(step === 'review' || step === 'measuring') && image && (
            <div className="relative w-full h-full flex flex-col items-center">
              <img src={image} alt="Capture" className="absolute inset-0 w-full h-full object-cover opacity-60 blur-sm" />
              <div className="absolute inset-0 bg-slate-900/60"></div>

              <div className="relative z-10 w-full max-w-lg p-6 flex flex-col h-full">
                
                {/* Image Preview Thumbnail */}
                <div className="mx-auto w-32 h-48 rounded-xl overflow-hidden border-2 border-slate-500 shadow-2xl mb-6 relative group">
                  <img src={image} alt="Preview" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors"></div>
                </div>

                {/* Status: Processing */}
                {isProcessing && (
                  <div className="flex-1 flex flex-col items-center justify-center text-center">
                     <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-6"></div>
                     <h3 className="text-2xl font-bold text-white mb-2">
                       {step === 'measuring' ? 'Calculando medidas...' : 'Verificando qualidade...'}
                     </h3>
                     <p className="text-slate-400 max-w-xs mx-auto">
                       {step === 'measuring' 
                         ? 'Nossa IA está extraindo as dimensões do seu corpo com precisão.' 
                         : 'Analisando iluminação, postura e visibilidade.'}
                     </p>
                  </div>
                )}

                {/* Status: Quality Result */}
                {!isProcessing && qualityResult && step === 'review' && (
                  <div className="flex-1 flex flex-col">
                    <h3 className="text-2xl font-bold text-center mb-6">Resultado da Análise</h3>
                    
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className={`p-4 rounded-xl border ${qualityResult.checks.lighting === 'ok' ? 'bg-green-500/10 border-green-500/30' : 'bg-red-500/10 border-red-500/30'}`}>
                        <div className="flex items-center gap-2 mb-1">
                          {qualityResult.checks.lighting === 'ok' ? <Check size={18} className="text-green-400" /> : <X size={18} className="text-red-400" />}
                          <span className={`font-semibold ${qualityResult.checks.lighting === 'ok' ? 'text-green-400' : 'text-red-400'}`}>Iluminação</span>
                        </div>
                      </div>
                      <div className={`p-4 rounded-xl border ${qualityResult.checks.posture === 'ok' ? 'bg-green-500/10 border-green-500/30' : 'bg-red-500/10 border-red-500/30'}`}>
                        <div className="flex items-center gap-2 mb-1">
                           {qualityResult.checks.posture === 'ok' ? <Check size={18} className="text-green-400" /> : <X size={18} className="text-red-400" />}
                           <span className={`font-semibold ${qualityResult.checks.posture === 'ok' ? 'text-green-400' : 'text-red-400'}`}>Postura</span>
                        </div>
                      </div>
                      <div className={`p-4 rounded-xl border ${qualityResult.checks.clothing === 'ok' ? 'bg-green-500/10 border-green-500/30' : 'bg-red-500/10 border-red-500/30'}`}>
                        <div className="flex items-center gap-2 mb-1">
                           {qualityResult.checks.clothing === 'ok' ? <Check size={18} className="text-green-400" /> : <X size={18} className="text-red-400" />}
                           <span className={`font-semibold ${qualityResult.checks.clothing === 'ok' ? 'text-green-400' : 'text-red-400'}`}>Roupas</span>
                        </div>
                      </div>
                      <div className={`p-4 rounded-xl border ${qualityResult.checks.background === 'ok' ? 'bg-green-500/10 border-green-500/30' : 'bg-red-500/10 border-red-500/30'}`}>
                        <div className="flex items-center gap-2 mb-1">
                           {qualityResult.checks.background === 'ok' ? <Check size={18} className="text-green-400" /> : <X size={18} className="text-red-400" />}
                           <span className={`font-semibold ${qualityResult.checks.background === 'ok' ? 'text-green-400' : 'text-red-400'}`}>Fundo</span>
                        </div>
                      </div>
                    </div>

                    {qualityResult.feedback.length > 0 && (
                      <div className="bg-orange-500/10 border border-orange-500/30 rounded-xl p-4 mb-6">
                        <p className="flex items-center gap-2 text-orange-400 font-bold mb-2"><AlertCircle size={18}/> Sugestões:</p>
                        <ul className="list-disc pl-5 space-y-1 text-orange-200 text-sm">
                          {qualityResult.feedback.map((f, i) => <li key={i}>{f}</li>)}
                        </ul>
                      </div>
                    )}

                    <div className="mt-auto flex gap-4">
                      <button 
                         onClick={retake}
                         className="flex-1 py-4 bg-slate-700 hover:bg-slate-600 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2"
                      >
                        <RefreshCw size={20} />
                        Tirar Outra
                      </button>
                      
                      {qualityResult.isGood ? (
                        <button 
                           onClick={startMeasurement}
                           className="flex-[2] py-4 bg-green-600 hover:bg-green-500 text-white font-bold rounded-xl shadow-lg shadow-green-600/25 transition-all flex items-center justify-center gap-2"
                        >
                          <CheckCircle size={20} />
                          Calcular Medidas
                        </button>
                      ) : (
                         <button 
                           onClick={startMeasurement}
                           className="flex-1 py-4 bg-slate-700 hover:bg-slate-600 text-white/50 font-bold rounded-xl transition-all"
                        >
                          Ignorar e Medir
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
        
        {/* Helper Canvas */}
        <canvas ref={canvasRef} className="hidden" />

        {error && (
          <div className="absolute top-20 left-4 right-4 z-50 p-4 bg-red-900/90 border border-red-500 text-white rounded-lg flex items-center gap-3 animate-in slide-in-from-top-2">
            <AlertCircle className="flex-shrink-0" />
            <span className="text-sm">{error}</span>
            <button onClick={() => setError(null)} className="ml-auto"><X size={16} /></button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CameraMeasurement;
