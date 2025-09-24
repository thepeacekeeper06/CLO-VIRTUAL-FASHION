import React, { useRef, useState, useCallback } from 'react';
import OverviewMap from './components/OverviewMap';
import StoryMode from './components/StoryMode';
import { STAGES } from './constants';

const App: React.FC = () => {
  const [viewMode, setViewMode] = useState<'map' | 'story'>('map');
  const [initialStageId, setInitialStageId] = useState<number | null>(null);
  const mapScrollContainerRef = useRef<HTMLDivElement>(null);

  const handleEnterStory = useCallback((id: number) => {
    setInitialStageId(id);
    setViewMode('story');
  }, []);

  const handleBackToMap = () => {
    const container = mapScrollContainerRef.current;
    if (container) {
      container.scrollTop = 0; // Reset scroll on return
    }
    setViewMode('map');
    setInitialStageId(null);
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-brand-light-gray font-sans text-brand-charcoal">
      {/* Map View */}
      <div
        className={`w-full h-full transition-opacity duration-700 ease-in-out ${
          viewMode === 'map' ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div ref={mapScrollContainerRef} className="h-full overflow-y-auto">
          <div className="checkered-bg min-h-full flex flex-col items-center">
            <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
              <div className="text-center mb-4">
                <h1 className="inline-block text-4xl sm:text-5xl lg:text-6xl font-extrabold text-brand-charcoal tracking-tighter bg-white/70 backdrop-blur-sm px-8 py-4 rounded-full shadow-lg">The Garment Production Journey</h1>
              </div>
              <p className="text-center text-lg sm:text-xl text-brand-gray max-w-3xl mx-auto mb-12 sm:mb-16">From a technical sketch to a production-ready sample. Click any stage to begin the story.</p>
              <OverviewMap stages={STAGES} onSelectStage={handleEnterStory} />
            </div>
          </div>
        </div>
      </div>

      {/* Story View */}
      <div
        className={`absolute top-0 left-0 w-full h-full transition-transform duration-700 ease-in-out ${
          viewMode === 'story' ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        {viewMode === 'story' && (
          <StoryMode
            stages={STAGES}
            onBack={handleBackToMap}
            initialStageId={initialStageId}
          />
        )}
      </div>
    </div>
  );
};

export default App;