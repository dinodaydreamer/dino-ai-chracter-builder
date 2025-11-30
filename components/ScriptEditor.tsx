import React, { useCallback, useMemo } from 'react';
import { parseScript } from '../utils';
import { Translations } from '../types';

interface ScriptEditorProps {
  script: string;
  setScript: (s: string) => void;
  onGenerateScenes: () => void;
  disabled: boolean;
  t: Translations;
}

export const ScriptEditor: React.FC<ScriptEditorProps> = ({ script, setScript, onGenerateScenes, disabled, t }) => {
  
  const handleFileUpload = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      setScript(text);
    };
    reader.readAsText(file);
    event.target.value = ''; // Reset
  }, [setScript]);

  // Calculate detected shots using the smart parser
  const detectedShots = useMemo(() => {
    return parseScript(script).length;
  }, [script]);

  return (
    <div className="flex flex-col h-full bg-panel border-r border-border max-w-md w-full relative z-10 cinematic-shadow">
      <div className="p-4 border-b border-border bg-surface flex justify-between items-center">
        <div>
            <h2 className="text-xs font-bold text-accent uppercase tracking-widest font-serif">{t.scriptStoryboard}</h2>
            <div className="flex items-center gap-2 mt-1">
                 <div className={`w-1.5 h-1.5 rounded-full ${detectedShots > 0 ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]' : 'bg-gray-600'}`}></div>
                 <span className="text-[9px] text-gray-400 font-mono tracking-wider">{detectedShots} {t.shotsDetected}</span>
            </div>
        </div>
        <label className="cursor-pointer group flex items-center gap-2 text-[10px] text-gray-500 hover:text-white transition-colors">
            <svg className="w-3 h-3 group-hover:text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
            <span className="uppercase tracking-wider">{t.importTxt}</span>
            <input type="file" accept=".txt" onChange={handleFileUpload} className="hidden" />
        </label>
      </div>
      <div className="flex-1 p-0 bg-[#080808]">
        <textarea
          value={script}
          onChange={(e) => setScript(e.target.value)}
          placeholder={t.scriptPlaceholder}
          className="w-full h-full bg-transparent text-gray-300 p-6 text-sm resize-none focus:outline-none custom-scrollbar font-mono leading-relaxed placeholder-gray-800"
          spellCheck={false}
        />
      </div>
      <div className="p-4 border-t border-border bg-surface">
        <button
          onClick={onGenerateScenes}
          disabled={disabled || !script.trim()}
          className="w-full py-3 bg-accent/90 hover:bg-accent disabled:bg-gray-800 disabled:text-gray-600 text-black font-bold uppercase tracking-widest text-xs transition-all flex items-center justify-center gap-2"
        >
          <span>{t.initializeScenes} ({detectedShots})</span>
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
        </button>
      </div>
    </div>
  );
};