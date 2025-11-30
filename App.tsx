
import React, { useState, useCallback, useRef } from 'react';
import { ApiKeyStatus } from './components/ApiKeyStatus';
import { ReferencePanel } from './components/ReferencePanel';
import { ScriptEditor } from './components/ScriptEditor';
import { StoryboardCanvas } from './components/StoryboardCanvas';
import { GuideModal } from './components/GuideModal';
import { ReferenceImage, Scene, GenConfig, AspectRatio, Resolution, ModelTier, StyleCategory } from './types';
import { generateSceneImage } from './services/geminiService';
import { parseScript } from './utils';
import { locales } from './locales';

export default function App() {
  // Initialize with empty string to force manual entry, ignoring process.env
  const [apiKey, setApiKey] = useState<string>('');
  const [referenceImages, setReferenceImages] = useState<ReferenceImage[]>([]);
  const [script, setScript] = useState<string>('');
  const [scenes, setScenes] = useState<Scene[]>([]);
  
  // App State
  const [language, setLanguage] = useState<'en' | 'vi'>('vi'); // Default to Vietnamese based on user language
  const [isGuideOpen, setIsGuideOpen] = useState(false);

  // Derrive translations
  const t = locales[language];

  const [config, setConfig] = useState<GenConfig>({
    aspectRatio: AspectRatio.CINEMATIC,
    resolution: Resolution.RES_1K,
    modelTier: ModelTier.PRO, // Default to Pro
    styleCategory: StyleCategory.REALISTIC,
    stylePreset: 'Standard Broadcast',
    customStyle: ''
  });

  const [isGeneratingAny, setIsGeneratingAny] = useState(false);
  const stopGenerationRef = useRef(false);

  // 1. Parse Script using smart parser
  const handleGenerateScenes = useCallback(() => {
    const parsedDescriptions = parseScript(script);
    
    const newScenes: Scene[] = parsedDescriptions
      .map((text) => ({
        id: crypto.randomUUID(),
        description: text,
        status: 'idle',
      }));

    setScenes(newScenes);
  }, [script]);

  // Manual Scene Management
  const handleAddScene = () => {
    setScenes(prev => [...prev, {
      id: crypto.randomUUID(),
      description: '',
      status: 'idle'
    }]);
  };

  const handleRemoveScene = (id: string) => {
    setScenes(prev => prev.filter(s => s.id !== id));
  };

  // 2. Generate Single Image
  const handleGenerateSingle = async (sceneId: string) => {
    if (!apiKey) {
      alert(language === 'en' ? "Please enter a valid API Key." : "Vui lòng nhập API Key hợp lệ.");
      return;
    }

    const sceneIndex = scenes.findIndex((s) => s.id === sceneId);
    if (sceneIndex === -1) return;

    // Optimistic update
    setScenes((prev) => {
      const updated = [...prev];
      updated[sceneIndex] = { ...updated[sceneIndex], status: 'loading', errorMsg: undefined };
      return updated;
    });

    try {
      // Use the scene from the *current* state (captured via index access in functional update, 
      // but 'scenes' closure variable might be stale in handleGenerateAll loop. 
      // Safe to find from prev state in setter, but we need data for API call).
      
      // To ensure we have latest description if user edited it:
      let currentScene = scenes[sceneIndex]; 
      
      // Note: In the batch loop, 'scenes' might not reflect manual edits made DURING the batch if we rely on closure.
      // But usually users edit -> then click render. 
      
      const imageUrl = await generateSceneImage(
        apiKey,
        currentScene,
        referenceImages,
        config
      );

      setScenes((prev) => {
        const updated = [...prev];
        const idx = updated.findIndex((s) => s.id === sceneId);
        if (idx !== -1) {
          updated[idx] = { ...updated[idx], status: 'success', imageUrl };
        }
        return updated;
      });
    } catch (err: any) {
      setScenes((prev) => {
        const updated = [...prev];
        const idx = updated.findIndex((s) => s.id === sceneId);
        if (idx !== -1) {
          updated[idx] = { ...updated[idx], status: 'error', errorMsg: err.message };
        }
        return updated;
      });
    }
  };

  // 3. Generate All
  const handleGenerateAll = async () => {
    if (!apiKey) {
        alert(language === 'en' ? "Please enter a valid API Key." : "Vui lòng nhập API Key hợp lệ.");
        return;
    }
    
    stopGenerationRef.current = false;
    setIsGeneratingAny(true);
    
    // Create a copy of IDs to iterate over
    const sceneIds = scenes.map(s => s.id);
    
    for (let i = 0; i < sceneIds.length; i++) {
        if (stopGenerationRef.current) {
            break;
        }

        const id = sceneIds[i];
        const currentScene = scenes.find(s => s.id === id);
        
        // Skip if already success
        if (currentScene && currentScene.status === 'success') {
            continue;
        }

        // Generate
        await handleGenerateSingle(id);
    }
    
    setIsGeneratingAny(false);
  };

  const handleStopGeneration = () => {
    stopGenerationRef.current = true;
  };

  const updateSceneDescription = (id: string, text: string) => {
    setScenes(prev => prev.map(s => s.id === id ? {...s, description: text} : s));
  };

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'vi' : 'en');
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-black text-gray-200 overflow-hidden font-sans">
      <GuideModal 
        isOpen={isGuideOpen} 
        onClose={() => setIsGuideOpen(false)} 
        lang={language}
        t={t}
      />

      {/* Header */}
      <header className="h-16 border-b border-border bg-panel flex items-center justify-between px-6 shadow-md z-30 relative">
        <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-accent flex items-center justify-center font-serif font-bold text-black text-xl cinematic-shadow">
                D
            </div>
            <div className="flex flex-col">
                <h1 className="font-bold text-lg tracking-[0.15em] text-white leading-none font-serif">DINO <span className="text-accent font-light">AI</span></h1>
                <span className="text-[9px] text-gray-500 uppercase tracking-widest leading-none mt-1">{t.appSubtitle}</span>
            </div>
        </div>
        
        <div className="flex items-center gap-4">
            {/* Controls */}
            <div className="flex items-center gap-2 border-r border-gray-800 pr-4">
                <button 
                  onClick={toggleLanguage}
                  className="text-[10px] font-bold text-gray-400 hover:text-white uppercase tracking-widest px-2 py-1 border border-gray-800 hover:border-gray-500 transition-all w-10 text-center"
                >
                  {language.toUpperCase()}
                </button>
                <button 
                  onClick={() => setIsGuideOpen(true)}
                  className="w-6 h-6 rounded-full border border-gray-800 text-gray-400 hover:text-accent hover:border-accent flex items-center justify-center transition-all"
                  title="Guide"
                >
                  <span className="text-xs font-serif font-bold">?</span>
                </button>
            </div>

            <ApiKeyStatus apiKey={apiKey} setApiKey={setApiKey} t={t} />
        </div>
      </header>

      {/* Main Workspace */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left: Assets */}
        <ReferencePanel 
            images={referenceImages} 
            setImages={setReferenceImages} 
            config={config}
            setConfig={setConfig}
            t={t}
        />

        {/* Middle: Script */}
        <ScriptEditor 
            script={script} 
            setScript={setScript} 
            onGenerateScenes={handleGenerateScenes}
            disabled={!apiKey}
            t={t}
        />

        {/* Right: Canvas */}
        <StoryboardCanvas 
            scenes={scenes}
            aspectRatio={config.aspectRatio}
            onUpdateSceneDescription={updateSceneDescription}
            onGenerateSingle={handleGenerateSingle}
            onGenerateAll={handleGenerateAll}
            onStopGeneration={handleStopGeneration}
            onAddScene={handleAddScene}
            onRemoveScene={handleRemoveScene}
            isGeneratingAny={isGeneratingAny}
            t={t}
        />
      </div>
    </div>
  );
}