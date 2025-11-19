import React, { useState, useEffect, useRef } from 'react';
import { generateSpeech } from '../services/geminiService';
import { AVAILABLE_VOICES, TTSVoice } from '../types';

export const TextToSpeech: React.FC = () => {
  const [text, setText] = useState('');
  const [selectedVoice, setSelectedVoice] = useState<TTSVoice>(AVAILABLE_VOICES[0]);
  const [isLoading, setIsLoading] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  
  const audioContextRef = useRef<AudioContext | null>(null);
  const sourceNodeRef = useRef<AudioBufferSourceNode | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationIdRef = useRef<number>(0);

  // Cleanup audio on unmount
  useEffect(() => {
    return () => {
      stopAudio();
      cancelAnimationFrame(animationIdRef.current);
      if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
        audioContextRef.current.close();
      }
    };
  }, []);

  const stopAudio = () => {
    if (sourceNodeRef.current) {
      try {
        sourceNodeRef.current.stop();
      } catch (e) {
        // Ignore error if already stopped
      }
      sourceNodeRef.current = null;
    }
    setIsPlaying(false);
    cancelAnimationFrame(animationIdRef.current);
    // Clear canvas
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (canvas && ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  const drawVisualizer = () => {
    if (!analyserRef.current || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const bufferLength = analyserRef.current.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    const draw = () => {
      animationIdRef.current = requestAnimationFrame(draw);
      analyserRef.current!.getByteFrequencyData(dataArray);

      ctx.fillStyle = 'rgb(17, 24, 39)'; // bg-gray-900
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const barWidth = (canvas.width / bufferLength) * 2.5;
      let barHeight;
      let x = 0;

      for (let i = 0; i < bufferLength; i++) {
        barHeight = dataArray[i] / 1.5; // Scale down slightly

        // Gradient color
        const gradient = ctx.createLinearGradient(0, canvas.height - barHeight, 0, canvas.height);
        gradient.addColorStop(0, '#60a5fa'); // Blue 400
        gradient.addColorStop(1, '#8b5cf6'); // Purple 500
        
        ctx.fillStyle = gradient;
        ctx.fillRect(x, canvas.height - barHeight, barWidth, barHeight);

        x += barWidth + 1;
      }
    };

    draw();
  };

  const handleGenerateAndPlay = async () => {
    if (!text.trim() || isLoading) return;

    // Stop any current playback
    stopAudio();
    setIsLoading(true);

    try {
      // Initialize AudioContext if needed (must be after user interaction)
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      } else if (audioContextRef.current.state === 'suspended') {
        await audioContextRef.current.resume();
      }

      const audioBuffer = await generateSpeech(text, selectedVoice.name);

      // Setup Playback
      const source = audioContextRef.current.createBufferSource();
      source.buffer = audioBuffer;
      
      // Setup Analyser
      const analyser = audioContextRef.current.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);
      analyser.connect(audioContextRef.current.destination);

      sourceNodeRef.current = source;
      analyserRef.current = analyser;

      source.onended = () => {
        setIsPlaying(false);
        cancelAnimationFrame(animationIdRef.current);
      };

      source.start(0);
      setIsPlaying(true);
      drawVisualizer();

    } catch (error) {
      console.error("Failed to play audio", error);
      alert("Failed to generate speech.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col p-4 md:p-8 max-w-4xl mx-auto w-full">
      <div className="mb-6">
         <h2 className="text-3xl font-bold text-white mb-2">Generative Speech</h2>
         <p className="text-gray-400">Convert text to lifelike audio using Gemini 2.5 Flash TTS.</p>
      </div>

      <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6 shadow-xl">
        
        <div className="mb-6">
           <label className="block text-sm font-medium text-gray-300 mb-2">Voice Persona</label>
           <div className="flex flex-wrap gap-3">
             {AVAILABLE_VOICES.map(voice => (
               <button
                 key={voice.id}
                 onClick={() => setSelectedVoice(voice)}
                 className={`px-4 py-2 rounded-lg text-sm font-medium transition-all border
                   ${selectedVoice.id === voice.id 
                     ? 'bg-blue-600 border-blue-500 text-white shadow-md' 
                     : 'bg-gray-700 border-gray-600 text-gray-300 hover:bg-gray-600'
                   }`}
               >
                 {voice.name}
               </button>
             ))}
           </div>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-300 mb-2">Input Text</label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter text you want Gemini to speak..."
            className="w-full bg-gray-900 border border-gray-700 rounded-xl p-4 text-white placeholder-gray-500 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none resize-none h-40 leading-relaxed"
          />
        </div>

        <div className="flex flex-col md:flex-row items-center gap-6">
          <button
            onClick={isPlaying ? stopAudio : handleGenerateAndPlay}
            disabled={isLoading || (!isPlaying && !text.trim())}
            className={`w-full md:w-48 py-3 rounded-xl font-bold text-white flex items-center justify-center gap-2 transition-all
              ${isPlaying 
                ? 'bg-red-600 hover:bg-red-500' 
                : 'bg-green-600 hover:bg-green-500 disabled:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed'
              }`}
          >
            {isLoading ? (
              <span className="material-icons animate-spin">refresh</span>
            ) : isPlaying ? (
              <>
                <span className="material-icons">stop</span> Stop
              </>
            ) : (
              <>
                <span className="material-icons">play_arrow</span> Generate
              </>
            )}
          </button>

          <div className="flex-1 w-full bg-gray-900 rounded-xl overflow-hidden h-16 border border-gray-700 relative">
             <canvas 
               ref={canvasRef} 
               width={600} 
               height={64} 
               className="w-full h-full"
             />
             {!isPlaying && !isLoading && (
               <div className="absolute inset-0 flex items-center justify-center text-gray-600 text-xs uppercase tracking-wider pointer-events-none">
                 Audio Visualization
               </div>
             )}
          </div>
        </div>

      </div>
    </div>
  );
};