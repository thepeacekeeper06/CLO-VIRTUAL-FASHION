import React, { useEffect, useRef, useState, useMemo } from 'react';
import { Stage, StoryScene } from '../types';
import { ArrowLeft, ClockIcon } from './Icons';

interface StoryModeProps {
  stages: Stage[];
  onBack: () => void;
  initialStageId: number | null;
}

const StoryHeader: React.FC<{ onBack: () => void; progress: number; currentStage: Stage | null; }> = ({ onBack, progress, currentStage }) => (
  <header className="sticky top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-lg border-b border-brand-border">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-3 items-center h-16">
            <div className="flex justify-start">
              <button
                  onClick={onBack}
                  className="flex items-center space-x-2 text-sm font-medium text-brand-gray hover:text-brand-charcoal transition-colors"
                  aria-label="Back to map"
              >
                  <ArrowLeft className="w-5 h-5" />
                  <span className="hidden sm:inline">Back to Map</span>
              </button>
            </div>
            {currentStage && (
              <div className="text-center overflow-hidden">
                <p className="text-xs font-bold text-brand-blue uppercase tracking-wider truncate">Stage {currentStage.id}</p>
                <p className="text-sm font-semibold text-brand-charcoal truncate">{currentStage.title}</p>
              </div>
            )}
            <div />
        </div>
    </div>
    <div className="w-full bg-brand-border h-1.5">
      <div
        className="bg-brand-blue h-1.5 transition-all duration-150 ease-linear"
        style={{ width: `${progress}%` }}
      />
    </div>
  </header>
);

const SceneCard: React.FC<{ scene: StoryScene; isVisible: boolean; layout: 'left' | 'right' }> = ({ scene, isVisible, layout }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  useEffect(() => {
    const videoElement = videoRef.current;
    if (videoElement) {
      if (isVisible) {
        videoElement.play().catch(error => {
          console.warn("Video autoplay was prevented.", error);
        });
      } else {
        videoElement.pause();
      }
    }
  }, [isVisible]);

  const layoutClasses = {
    container: layout === 'left' ? 'lg:flex-row' : 'lg:flex-row-reverse',
    textAlignment: layout === 'left' ? 'lg:text-left' : 'lg:text-right',
    textAlignContainer: layout === 'left' ? 'lg:items-start' : 'lg:items-end',
  };

  return (
    <div className={`transition-all duration-700 ease-in-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
      <div className={`flex flex-col ${layoutClasses.container} gap-8 sm:gap-12 items-center`}>
        <div className="w-full lg:w-1/2 aspect-video bg-brand-border rounded-lg shadow-2xl overflow-hidden flex items-center justify-center relative">
            {!isVideoLoaded && <div className="absolute inset-0 bg-brand-light-gray animate-pulse"></div>}
            <video
              ref={videoRef}
              src={scene.videoSrc}
              loop
              muted
              playsInline
              preload="auto"
              className={`w-full h-full object-cover transition-opacity duration-500 ${isVideoLoaded ? 'opacity-100' : 'opacity-0'}`}
              onCanPlay={() => setIsVideoLoaded(true)}
              aria-label={scene.text}
            />
        </div>
        <div className={`w-full lg:w-1/2 flex flex-col ${layoutClasses.textAlignContainer} text-center`}>
          <p className="text-xl md:text-2xl text-brand-gray leading-relaxed mb-8 max-w-lg">{scene.text}</p>
          <div className={`border-t border-brand-border pt-6 w-full max-w-lg ${layoutClasses.textAlignContainer}`}>
              <h4 className={`text-sm font-semibold text-brand-gray uppercase tracking-wider mb-4 ${layoutClasses.textAlignment} w-full`}>Stakeholders</h4>
              <div className={`flex flex-wrap gap-3 justify-center ${layout === 'left' ? 'lg:justify-start' : 'lg:justify-end'}`}>
              {scene.stakeholders.map((sh, i) => (
                <div key={i} className="flex flex-col items-center space-y-2 text-center w-16 sm:w-20 flex-shrink-0">
                  <div className="w-12 h-12 bg-brand-blue-light rounded-full flex items-center justify-center overflow-hidden">
                    <img src={sh.icon} alt={sh.name} className="w-full h-full object-cover" />
                  </div>
                  <span className="text-xs font-medium text-brand-charcoal">{sh.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};


const StoryMode: React.FC<StoryModeProps> = ({ stages, onBack, initialStageId }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const stageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const sceneRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [visibleScenes, setVisibleScenes] = useState<Set<string>>(new Set());
  const [scrollProgress, setScrollProgress] = useState(0);
  const [currentStage, setCurrentStage] = useState<Stage | null>(stages.find(s => s.id === initialStageId) || stages[0]);


  const allScenes = useMemo(() => stages.flatMap(stage => stage.story), [stages]);

  useEffect(() => {
    if (!initialStageId) return;
    const stageIndex = stages.findIndex(s => s.id === initialStageId);
    if (stageIndex !== -1 && stageRefs.current[stageIndex]) {
      setTimeout(() => {
          stageRefs.current[stageIndex]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 750);
    }
  }, [initialStageId, stages]);
  
  useEffect(() => {
    const rootElement = containerRef.current;
    if (!rootElement) return;

    const sceneObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const sceneId = (entry.target as HTMLDivElement).dataset.sceneId;
          if (sceneId) {
            setVisibleScenes(prev => {
              const newSet = new Set(prev);
              if (entry.isIntersecting) newSet.add(sceneId);
              else newSet.delete(sceneId);
              return newSet;
            });
          }
        });
      },
      { root: rootElement, threshold: 0.6 }
    );
    
    const stageObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const stageId = Number((entry.target as HTMLDivElement).dataset.stageId);
            const stage = stages.find(s => s.id === stageId);
            if(stage) setCurrentStage(stage);
          }
        });
      },
      { root: rootElement, rootMargin: "-40% 0px -60% 0px", threshold: 0 }
    );

    const currentSceneRefs = sceneRefs.current;
    currentSceneRefs.forEach((ref) => { if (ref) sceneObserver.observe(ref); });
    const currentStageRefs = stageRefs.current;
    currentStageRefs.forEach((ref) => { if (ref) stageObserver.observe(ref); });

    return () => {
      currentSceneRefs.forEach((ref) => { if (ref) sceneObserver.unobserve(ref); });
      currentStageRefs.forEach((ref) => { if (ref) stageObserver.unobserve(ref); });
    };
  }, [stages, allScenes]);

  useEffect(() => {
    const container = containerRef.current;
    const handleScroll = () => {
      if (container) {
          const { scrollTop, scrollHeight, clientHeight } = container;
          const scrollableDist = scrollHeight - clientHeight;
          if (scrollableDist <= 0) {
              setScrollProgress(0);
              return;
          }
          const progress = (scrollTop / scrollableDist) * 100;
          setScrollProgress(Math.min(100, progress));
      }
    };
    if (container) {
      container.addEventListener('scroll', handleScroll, { passive: true });
      handleScroll();
    }
    return () => {
      if (container) container.removeEventListener('scroll', handleScroll);
    }
  }, []);
  

  return (
    <div ref={containerRef} className="w-full h-full overflow-y-auto">
      <StoryHeader onBack={onBack} progress={scrollProgress} currentStage={currentStage} />

      <div>
        {stages.map((stage, stageIndex) => (
          <div
            key={stage.id}
            ref={el => { stageRefs.current[stageIndex] = el; }}
            data-stage-id={stage.id}
            className="w-full scroll-mt-16"
          >
            <div className="min-h-screen w-full flex flex-col justify-center items-center text-center bg-brand-light-gray p-4 sm:p-8 checkered-bg">
                <div className="max-w-7xl mx-auto">
                    <p className="text-base font-bold text-brand-blue uppercase tracking-wider">Stage {stage.id}</p>
                    <h2 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-brand-charcoal tracking-tighter mt-2">{stage.title}</h2>
                    <p className="text-lg sm:text-xl md:text-2xl text-brand-gray mt-6 max-w-3xl mx-auto">{stage.description}</p>
                    <div className="mt-8 inline-flex items-center space-x-3 bg-white/50 backdrop-blur-sm px-6 py-3 rounded-full shadow-md border border-brand-border">
                      <ClockIcon className="w-6 h-6 text-brand-gray" />
                      <p className="text-base font-medium text-brand-charcoal">
                        <span className="font-bold">Timeline:</span> {stage.timeline}
                      </p>
                    </div>
                </div>
            </div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 w-full bg-white">
                <div className="space-y-24 sm:space-y-32">
                  {stage.story.map((scene, sceneIndex) => {
                    const sceneGlobalIndex = allScenes.findIndex(s => s.id === scene.id);
                    return (
                        <div 
                        key={scene.id} 
                        ref={el => { if(sceneGlobalIndex !== -1) sceneRefs.current[sceneGlobalIndex] = el; }}
                        data-scene-id={scene.id}
                        >
                        <SceneCard scene={scene} isVisible={visibleScenes.has(scene.id)} layout={sceneIndex % 2 === 0 ? 'left' : 'right'} />
                        </div>
                    )
                  })}
                </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StoryMode;