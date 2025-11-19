import React, { useState } from 'react';
import { Navigation } from './components/Navigation';
import { ChatInterface } from './components/ChatInterface';
import { ImageAnalyzer } from './components/ImageAnalyzer';
import { TextToSpeech } from './components/TextToSpeech';
import { PizzaHero } from './components/PizzaHero';
import { AppMode } from './types';

function App() {
  const [mode, setMode] = useState<AppMode>(AppMode.HOME);

  const renderContent = () => {
    switch (mode) {
      case AppMode.CHAT:
        return <ChatInterface />;
      case AppMode.IMAGE:
        return <ImageAnalyzer />;
      case AppMode.TTS:
        return <TextToSpeech />;
      case AppMode.HOME:
      default:
        return <PizzaHero />;
    }
  };

  return (
    <div className="flex flex-col md:flex-row h-screen bg-gray-900 text-white overflow-hidden">
      <Navigation currentMode={mode} onModeChange={setMode} />
      <main className="flex-1 relative overflow-hidden flex flex-col">
        {renderContent()}
      </main>
    </div>
  );
}

export default App;