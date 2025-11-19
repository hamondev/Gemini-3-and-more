import React from 'react';

export const PizzaHero: React.FC = () => {
  return (
    <div className="relative w-full h-full overflow-y-auto bg-gray-900">
      {/* Hero Section */}
      <div className="relative h-[60vh] w-full overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=3540&auto=format&fit=crop" 
          alt="4K Delicious Pizza" 
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent"></div>
        <div className="absolute bottom-0 left-0 p-8 md:p-16 max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 drop-shadow-lg">
            The Perfect Slice.
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-8 drop-shadow-md">
            Experience high-fidelity visual understanding. This 4K pizza image demonstrates the clarity we strive for in our AI Vision analysis.
          </p>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700 hover:border-blue-500 transition-colors">
          <div className="h-12 w-12 bg-blue-900/30 rounded-full flex items-center justify-center text-blue-400 mb-4">
            <span className="material-icons">chat</span>
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">Gemini 3 Pro Chat</h3>
          <p className="text-gray-400">Engage in complex reasoning and coding tasks with the latest Gemini 3 Pro model.</p>
        </div>

        <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700 hover:border-green-500 transition-colors">
          <div className="h-12 w-12 bg-green-900/30 rounded-full flex items-center justify-center text-green-400 mb-4">
             <span className="material-icons">image_search</span>
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">Vision Analysis</h3>
          <p className="text-gray-400">Upload photos (like the pizza above!) and ask Gemini 3 Pro to analyze ingredients, style, or quality.</p>
        </div>

        <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700 hover:border-purple-500 transition-colors">
           <div className="h-12 w-12 bg-purple-900/30 rounded-full flex items-center justify-center text-purple-400 mb-4">
             <span className="material-icons">record_voice_over</span>
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">Text to Speech</h3>
          <p className="text-gray-400">Generate lifelike speech using the specialized Gemini 2.5 Flash TTS model.</p>
        </div>
      </div>
    </div>
  );
};