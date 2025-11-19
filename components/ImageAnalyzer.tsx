import React, { useState, useRef } from 'react';
import { analyzeImageContent } from '../services/geminiService';

export const ImageAnalyzer: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('Describe this image in detail.');
  const [result, setResult] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        setResult('');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedImage || !prompt.trim() || isLoading) return;

    setIsLoading(true);
    try {
      const analysis = await analyzeImageContent(selectedImage, prompt);
      setResult(analysis);
    } catch (error) {
      setResult("Error analyzing image. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  // This satisfies the "Pizza" theme consistency - giving the user a quick way to test
  const loadPizzaDemo = async () => {
    // Fetch the pizza image as a blob to convert to base64
    setIsLoading(true);
    try {
      const response = await fetch("https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=800&auto=format&fit=crop");
      const blob = await response.blob();
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        setPrompt("What kind of pizza is this and does it look like 4K quality?");
        setResult('');
        setIsLoading(false);
      };
      reader.readAsDataURL(blob);
    } catch (e) {
      console.error("Failed to load demo", e);
      setIsLoading(false);
    }
  };

  return (
    <div className="h-full overflow-y-auto p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">Vision Analysis</h2>
          <p className="text-gray-400">Upload an image or use the demo to test Gemini 3 Pro's vision capabilities.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column: Input */}
          <div className="space-y-6">
            <div 
              className="border-2 border-dashed border-gray-700 rounded-2xl min-h-[300px] flex flex-col items-center justify-center bg-gray-800/50 relative overflow-hidden group transition-colors hover:border-gray-600"
            >
              {selectedImage ? (
                <>
                  <img src={selectedImage} alt="Preview" className="w-full h-full object-contain z-10" />
                  <button 
                    onClick={() => setSelectedImage(null)}
                    className="absolute top-2 right-2 z-20 bg-black/70 text-white p-2 rounded-full hover:bg-red-600 transition-colors"
                  >
                    <span className="material-icons">close</span>
                  </button>
                </>
              ) : (
                <div className="text-center p-6">
                  <span className="material-icons text-6xl text-gray-600 mb-4">add_photo_alternate</span>
                  <p className="text-gray-300 font-medium mb-2">Drag and drop or click to upload</p>
                  <p className="text-gray-500 text-sm mb-4">Supports JPG, PNG</p>
                  <button 
                    onClick={() => fileInputRef.current?.click()}
                    className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors"
                  >
                    Browse Files
                  </button>
                  <div className="mt-6 pt-6 border-t border-gray-700/50">
                    <button 
                      onClick={loadPizzaDemo}
                      className="text-sm text-blue-400 hover:text-blue-300 flex items-center justify-center gap-1"
                    >
                      <span className="material-icons text-sm">local_pizza</span>
                      Try 4K Pizza Demo
                    </button>
                  </div>
                </div>
              )}
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                accept="image/*" 
                className="hidden" 
              />
            </div>

            <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
              <label className="block text-sm font-medium text-gray-300 mb-2">Prompt</label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="w-full bg-gray-900 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:border-blue-500 outline-none resize-none h-24"
                placeholder="Ask something about the image..."
              />
              <button
                onClick={handleAnalyze}
                disabled={!selectedImage || isLoading}
                className="mt-4 w-full py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <span className="material-icons animate-spin text-xl">refresh</span>
                    Analyzing...
                  </>
                ) : (
                  <>
                    <span className="material-icons text-xl">auto_awesome</span>
                    Analyze Image
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Column: Result */}
          <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700 h-full min-h-[300px]">
             <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
               <span className="material-icons text-purple-400">analytics</span>
               Analysis Result
             </h3>
             
             {result ? (
               <div className="prose prose-invert max-w-none">
                 <p className="whitespace-pre-wrap text-gray-300 leading-relaxed">
                   {result}
                 </p>
               </div>
             ) : (
               <div className="h-full flex flex-col items-center justify-center text-gray-500 opacity-50">
                 <span className="material-icons text-5xl mb-2">description</span>
                 <p>Result will appear here</p>
               </div>
             )}
          </div>
        </div>
      </div>
    </div>
  );
};