import React from 'react';
import Navbar from './components/layout/Navbar';
import BossRaid from './components/sections/BossRaid';
import StudyUplink from './components/sections/StudyUplink';

function App() {
  return (
    <div className="relative min-h-screen w-full bg-background text-white scanlines vignette font-sans">
      {/* Dynamic Grid Background overlay */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none" style={{
        backgroundImage: 'linear-gradient(rgba(0, 255, 65, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 255, 65, 0.1) 1px, transparent 1px)',
        backgroundSize: '40px 40px'
      }}></div>

      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar />
        
        <main className="flex-grow container mx-auto px-4 py-8 lg:py-12 mt-20 flex flex-col lg:flex-row gap-8">
          {/* Main Content Area */}
          <div className="flex-1 flex flex-col gap-8">
            <BossRaid />
          </div>

          {/* Sidebar Area */}
          <div className="w-full lg:w-96 shrink-0 h-full relative z-20">
            <StudyUplink />
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
