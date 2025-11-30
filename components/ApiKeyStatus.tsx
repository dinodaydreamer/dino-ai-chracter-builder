import React, { useEffect, useState } from 'react';
import { validateApiKey } from '../services/geminiService';
import { Translations } from '../types';

interface ApiKeyStatusProps {
  apiKey: string;
  setApiKey: (key: string) => void;
  t: Translations;
}

export const ApiKeyStatus: React.FC<ApiKeyStatusProps> = ({ apiKey, setApiKey, t }) => {
  const [status, setStatus] = useState<'idle' | 'validating' | 'valid' | 'invalid'>('idle');

  useEffect(() => {
    if (!apiKey) {
      setStatus('idle');
      return;
    }

    const timer = setTimeout(async () => {
      setStatus('validating');
      const isValid = await validateApiKey(apiKey);
      setStatus(isValid ? 'valid' : 'invalid');
    }, 800); // Debounce check

    return () => clearTimeout(timer);
  }, [apiKey]);

  return (
    <div className="flex items-center gap-4">
       {/* Status Indicator */}
       <div className="flex items-center gap-2">
         {status === 'validating' && (
           <span className="text-[9px] text-yellow-500 font-mono animate-pulse uppercase tracking-wider">{t.verifying}</span>
         )}
         {status === 'valid' && (
           <div className="flex items-center gap-1.5 px-2 py-1 bg-green-900/30 border border-green-800 rounded">
             <div className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.8)]"></div>
             <span className="text-[9px] text-green-400 font-mono uppercase tracking-wider">{t.systemOnline}</span>
           </div>
         )}
         {status === 'invalid' && (
           <div className="flex items-center gap-1.5 px-2 py-1 bg-red-900/30 border border-red-800 rounded">
             <div className="w-1.5 h-1.5 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]"></div>
             <span className="text-[9px] text-red-400 font-mono uppercase tracking-wider">{t.authFailed}</span>
           </div>
         )}
       </div>

      <div className="relative group">
        <input
          type="password"
          value={apiKey}
          onChange={(e) => setApiKey(e.target.value)}
          placeholder={t.apiKeyPlaceholder}
          className={`w-32 md:w-48 bg-[#0a0a0a] border text-xs px-3 py-1.5 rounded focus:outline-none focus:w-64 transition-all duration-300 font-mono tracking-widest text-center
            ${status === 'valid' ? 'border-green-800 text-green-500 focus:border-green-600' : 
              status === 'invalid' ? 'border-red-800 text-red-500 focus:border-red-600' : 
              'border-border text-accent focus:border-accent'
            }
          `}
        />
        <div className="absolute inset-0 rounded pointer-events-none border border-transparent group-hover:border-white/10"></div>
      </div>
      
      {!apiKey && (
         <span className="text-[10px] text-gray-500 uppercase tracking-widest hidden md:block animate-pulse">{t.apiKeyRequired}</span>
      )}
    </div>
  );
};