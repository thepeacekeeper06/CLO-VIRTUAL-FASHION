import React, { useRef, useLayoutEffect, useState } from 'react';
import { Stage } from '../types';

interface OverviewMapProps {
  stages: Stage[];
  onSelectStage: (id: number) => void;
}

const OverviewMap: React.FC<OverviewMapProps> = ({ stages, onSelectStage }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [lines, setLines] = useState<string[]>([]);

  const desktopPositions = stages.map((_, index) => {
    const totalWidth = 84; // Use 84% of the container width to leave side margins
    const startOffset = 8; // Start at 8% from the left
    const spacing = stages.length > 1 ? totalWidth / (stages.length - 1) : 0;
    const left = startOffset + (index * spacing);
    const topClass = index % 2 === 0 ? '-translate-y-[8rem]' : 'translate-y-[8rem]';
    return { left: `${left}%`, top: topClass };
  });

  useLayoutEffect(() => {
    const calculateLines = () => {
      if (window.innerWidth < 1024) {
        if (lines.length > 0) setLines([]);
        return;
      }
      
      const newLines: string[] = [];
      const container = containerRef.current;
      if (!container) return;
      const containerRect = container.getBoundingClientRect();

      for (let i = 0; i < itemRefs.current.length - 1; i++) {
        const startNode = itemRefs.current[i];
        const endNode = itemRefs.current[i + 1];

        if (startNode && endNode) {
          const startRect = startNode.getBoundingClientRect();
          const endRect = endNode.getBoundingClientRect();

          const startX = startRect.left + startRect.width / 2 - containerRect.left;
          const startY = startRect.top + startRect.height / 2 - containerRect.top;
          const endX = endRect.left + endRect.width / 2 - containerRect.left;
          const endY = endRect.top + endRect.height / 2 - containerRect.top;
          
          const cpx1 = (startX + endX) / 2;
          const cpy1 = startY;
          const cpx2 = (startX + endX) / 2;
          const cpy2 = endY;

          newLines.push(`M ${startX},${startY} C ${cpx1},${cpy1} ${cpx2},${cpy2} ${endX},${endY}`);
        }
      }
      setLines(newLines);
    };

    const timeoutId = setTimeout(calculateLines, 50);
    window.addEventListener('resize', calculateLines);
    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener('resize', calculateLines);
    };
  }, [stages]);

  return (
    <div className="w-full">
      {/* Desktop View: River Flow */}
      <div ref={containerRef} className="hidden lg:block relative h-[24rem]">
        <svg className="absolute inset-0 w-full h-full" aria-hidden="true">
          {lines.map((d, i) => (
            <path key={i} d={d} stroke="#E2E8F0" strokeWidth="3" fill="none" strokeDasharray="6, 6" />
          ))}
        </svg>

        {stages.map((stage, index) => {
          const isBottomRow = [2, 4, 6, 8].includes(stage.id);
          return (
            <div
              key={stage.id}
              className={`absolute top-1/2 -translate-x-1/2 transform ${desktopPositions[index].top}`}
              style={{ left: desktopPositions[index].left }}
            >
              <div className={`flex items-center group text-center transform transition-transform duration-300 ease-out hover:-translate-y-2 ${isBottomRow ? 'flex-col-reverse' : 'flex-col'}`}>
                <button
                  ref={el => { itemRefs.current[index] = el; }}
                  onClick={() => onSelectStage(stage.id)}
                  className="z-10 w-24 h-24 bg-white border-2 border-brand-border rounded-full flex items-center justify-center text-brand-gray shadow-md group-hover:border-brand-blue group-hover:text-brand-blue group-hover:scale-110 group-hover:shadow-xl transition-all duration-300 ease-in-out"
                  aria-label={`Go to ${stage.title}`}
                >
                  {React.cloneElement(stage.icon as React.ReactElement<{ className?: string }>, { className: "w-12 h-12" })}
                </button>
                <div className={`relative w-48 ${isBottomRow ? 'mb-4' : 'mt-4'}`}>
                  <h3 className="font-semibold text-lg text-brand-charcoal group-hover:text-brand-blue transition-colors">{stage.title}</h3>
                  <p className={`pointer-events-none absolute left-0 right-0 w-full text-sm text-brand-gray opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${isBottomRow ? 'bottom-full pb-2' : 'top-full pt-2'}`}>
                    {stage.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Mobile & Tablet View: Vertical Flow */}
      <div className="lg:hidden relative flex flex-col items-start space-y-16 sm:space-y-20 py-8">
        <div className="absolute top-0 left-8 sm:left-10 w-1 h-full bg-brand-border rounded-full" />

        {stages.map((stage) => (
            <div key={stage.id} className="w-full flex items-center group relative pl-20 sm:pl-24">
                <button
                    onClick={() => onSelectStage(stage.id)}
                    className="absolute left-8 sm:left-10 -translate-x-1/2 z-10 w-16 h-16 sm:w-20 sm:h-20 bg-white border-2 border-brand-border rounded-full flex items-center justify-center text-brand-gray group-hover:border-brand-blue group-hover:text-brand-blue group-hover:scale-110 transition-all duration-300 shadow-md"
                    aria-label={`Go to ${stage.title}`}
                >
                    {React.cloneElement(stage.icon as React.ReactElement<{ className?: string }>, { className: "w-8 h-8 sm:w-10 sm:h-10" })}
                </button>
                <div className="transition-all duration-300">
                    <h3 className="font-bold text-lg sm:text-xl text-brand-charcoal group-hover:text-brand-blue">{stage.title}</h3>
                    <p className="text-sm sm:text-base text-brand-gray mt-1">{stage.description}</p>
                </div>
            </div>
        ))}
      </div>
    </div>
  );
};

export default OverviewMap;