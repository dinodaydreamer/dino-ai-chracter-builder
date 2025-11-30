import React from 'react';
import { Scene, AspectRatio, Translations } from '../types';

interface StoryboardCanvasProps {
  scenes: Scene[];
  aspectRatio: AspectRatio;
  onUpdateSceneDescription: (id: string, text: string) => void;
  onGenerateSingle: (id: string) => void;
  onGenerateAll: () => void;
  onStopGeneration: () => void;
  onAddScene: () => void;
  onRemoveScene: (id: string) => void;
  isGeneratingAny: boolean;
  t: Translations;
}

export const StoryboardCanvas: React.FC<StoryboardCanvasProps> = ({
  scenes,
  aspectRatio,
  onUpdateSceneDescription,
  onGenerateSingle,
  onGenerateAll,
  onStopGeneration,
  onAddScene,
  onRemoveScene,
  isGeneratingAny,
  t
}) => {
  
  const getAspectRatioClass = (ratio: AspectRatio) => {
    switch (ratio) {
      case AspectRatio.SQUARE: return 'aspect-square';
      case AspectRatio.PORTRAIT: return 'aspect-[3/4]';
      case AspectRatio.LANDSCAPE: return 'aspect-[4/3]';
      case AspectRatio.MOBILE: return 'aspect-[9/16]';
      case AspectRatio.CINEMATIC: return 'aspect-video';
      default: return 'aspect-video';
    }
  };

  const handleDownload = (dataUrl: string, filename: string) => {
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const completedCount = scenes.filter(s => s.status === 'success').length;
  const loadingCount = scenes.filter(s => s.status === 'loading').length;

  return (
    <div className="flex-1 flex flex-col h-full bg-[#050505] overflow-hidden relative">
      <div className="h-16 border-b border-border flex items-center justify-between px-8 bg-panel z-10 shrink-0">
        <h2 className="text-sm font-bold text-gray-200 uppercase tracking-[0.2em] font-serif flex items-center gap-2">
            {t.boardTimeline} <span className="text-accent text-xs">/// {scenes.length}</span>
        </h2>
        
        <div className="flex items-center gap-4">
             {/* Add Scene Button */}
            <button
                onClick={onAddScene}
                className="px-4 py-2 border border-border bg-[#111] hover:bg-[#222] text-gray-300 font-bold text-xs uppercase tracking-widest transition-all flex items-center gap-2"
            >
                <svg className="w-3 h-3 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
                {t.addShot}
            </button>

            {scenes.length > 0 && (
                <>
                <div className="w-px h-6 bg-border mx-2"></div>
                
                {isGeneratingAny && (
                    <span className="text-[10px] text-accent animate-pulse font-mono tracking-widest mr-2">
                        {t.renderingQueue} ({completedCount}/{scenes.length})
                    </span>
                )}
                
                {isGeneratingAny ? (
                    <button
                        onClick={onStopGeneration}
                        className="px-6 py-2 bg-red-900/80 hover:bg-red-800 text-red-100 border border-red-700 font-bold text-xs uppercase tracking-widest transition-all flex items-center gap-2"
                    >
                        <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" /></svg>
                        {t.stopRender}
                    </button>
                ) : (
                    <button
                        onClick={onGenerateAll}
                        disabled={isGeneratingAny}
                        className="px-6 py-2 bg-accent hover:bg-accent-hover text-black font-bold text-xs uppercase tracking-widest shadow-[0_0_15px_rgba(212,175,55,0.3)] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                        {t.batchRender}
                    </button>
                )}
                </>
            )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-8 custom-scrollbar bg-dots">
        {scenes.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-gray-700">
             <div className="w-32 h-32 border border-gray-800 rounded-full flex items-center justify-center mb-6 opacity-50">
                <svg className="w-12 h-12 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" /></svg>
             </div>
             <div className="text-center">
                <p className="text-sm uppercase tracking-widest text-gray-500 mb-4">{t.timelineEmpty}</p>
                <button
                    onClick={onAddScene}
                    className="px-6 py-2 border border-accent/50 text-accent hover:bg-accent hover:text-black font-bold text-xs uppercase tracking-widest transition-all"
                >
                    {t.createFirstShot}
                </button>
             </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10 pb-20">
            {scenes.map((scene, index) => (
              <div key={scene.id} className={`bg-black border flex flex-col transition-all duration-300 group shadow-lg ${scene.status === 'loading' ? 'border-accent shadow-[0_0_15px_rgba(212,175,55,0.15)]' : 'border-border hover:border-accent/40'}`}>
                <div className="flex items-center justify-between p-3 border-b border-border bg-[#0f0f0f]">
                   <span className="text-[10px] font-mono font-bold text-accent tracking-widest">SHOT {String(index + 1).padStart(2, '0')}</span>
                   <div className="flex gap-2 items-center">
                        {scene.status === 'error' && <span className="text-[10px] text-red-500 uppercase tracking-wider" title={scene.errorMsg}>{t.error}</span>}
                        <button 
                            onClick={() => onGenerateSingle(scene.id)}
                            disabled={scene.status === 'loading'}
                            className="text-[10px] bg-[#222] hover:bg-white hover:text-black text-gray-300 px-3 py-1 uppercase tracking-widest transition-all disabled:opacity-50"
                        >
                            {scene.status === 'loading' ? t.processing : t.action}
                        </button>
                        <button 
                            onClick={() => onRemoveScene(scene.id)}
                            className="text-gray-600 hover:text-red-500 transition-colors p-1"
                            title="Remove Shot"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                        </button>
                   </div>
                </div>

                <div className="relative w-full bg-[#020202]">
                    <div className={`w-full ${getAspectRatioClass(aspectRatio)} relative flex items-center justify-center overflow-hidden`}>
                        {scene.imageUrl ? (
                            <img src={scene.imageUrl} alt={`Shot ${index + 1}`} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                        ) : (
                            <div className="text-gray-800 text-xs text-center px-4 w-full">
                                {scene.status === 'loading' ? (
                                    <div className="flex flex-col items-center gap-3 w-full">
                                        <div className="w-8 h-8 border-2 border-accent border-t-transparent animate-spin rounded-full"></div>
                                        <span className="font-mono text-[10px] text-accent blink">{t.generatingFrame}</span>
                                    </div>
                                ) : (
                                    <span className="font-mono text-[10px] tracking-widest opacity-30">{t.noSignal}</span>
                                )}
                            </div>
                        )}
                        
                        {scene.imageUrl && (
                             <button 
                                onClick={() => handleDownload(scene.imageUrl!, `dino-ai-shot-${String(index + 1).padStart(2, '0')}.png`)}
                                className="absolute bottom-2 right-2 bg-black/80 text-accent p-2 hover:bg-accent hover:text-black transition-colors z-20 border border-transparent hover:border-black"
                                title="Download Shot"
                             >
                                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
                             </button>
                        )}
                    </div>
                </div>

                <div className="p-4 bg-[#0a0a0a] border-t border-border">
                    <textarea 
                        value={scene.description}
                        onChange={(e) => onUpdateSceneDescription(scene.id, e.target.value)}
                        className="w-full h-20 bg-transparent text-xs text-gray-400 resize-none focus:outline-none focus:text-gray-100 custom-scrollbar font-mono leading-relaxed placeholder-gray-800"
                        placeholder={t.enterPrompt}
                    />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};