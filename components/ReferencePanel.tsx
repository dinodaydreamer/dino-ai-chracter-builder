
import React, { useCallback, useEffect } from 'react';
import { ReferenceImage, AspectRatio, Resolution, GenConfig, ModelTier, StyleCategory, Translations } from '../types';

interface ReferencePanelProps {
  images: ReferenceImage[];
  setImages: React.Dispatch<React.SetStateAction<ReferenceImage[]>>;
  config: GenConfig;
  setConfig: React.Dispatch<React.SetStateAction<GenConfig>>;
  t: Translations;
}

const STYLE_PRESETS = {
  [StyleCategory.REALISTIC]: [
    'Standard Broadcast',
    'Documentary / Raw',
    'Sitcom / TV Studio',
    'Commercial / Advertisement',
    'Reality TV Style',
    'News Footage',
    'Custom'
  ],
  [StyleCategory.CINEMATIC]: [
    'Blockbuster Action',
    'Sci-Fi / Futuristic',
    'Horror / Thriller',
    'Period Drama / Vintage',
    'Film Noir',
    'Western',
    'Fantasy Epic',
    'Indie / Arthouse',
    'Custom'
  ],
  [StyleCategory.ANIMATION_3D]: [
    'Pixar / Disney Style',
    'Claymation (Aardman)',
    'Lego / Brickfilm',
    'Stop Motion (General)',
    'Dreamworks / Modern CGI',
    'Plasticine',
    'Custom'
  ],
  [StyleCategory.ANIMATION_2D]: [
    'Modern Anime (Ufotable/Mappa)',
    'Classic 90s Anime',
    'Studio Ghibli Style',
    'American Cartoon (Modern)',
    'Retro Cartoon (Rubberhose)',
    'Comic Book / Graphic Novel',
    'Vector Art',
    'Custom'
  ],
  [StyleCategory.STYLIZED]: [
    'Oil Painting',
    'Watercolor / Ink',
    'Charcoal Sketch',
    'Pop Art',
    'Concept Art (Digital)',
    'Paper Cutout',
    'Custom'
  ],
  [StyleCategory.GAME]: [
    'Unreal Engine 5 (Photoreal)',
    'Cyberpunk / Neon',
    'Dark Fantasy RPG',
    'Low Poly / Retro',
    'Pixel Art (8-bit/16-bit)',
    'Cel-Shaded Game',
    'Custom'
  ],
  [StyleCategory.EXPERIMENTAL]: [
    'Surrealism',
    'Glitch Art',
    'Psychedelic',
    'Mixed Media Collage',
    'Double Exposure',
    'Custom'
  ]
};

export const ReferencePanel: React.FC<ReferencePanelProps> = ({
  images,
  setImages,
  config,
  setConfig,
  t
}) => {
  
  // Reset preset when category changes
  const handleCategoryChange = (newCategory: StyleCategory) => {
    setConfig(prev => ({
      ...prev,
      styleCategory: newCategory,
      stylePreset: STYLE_PRESETS[newCategory][0], // Default to first option
      customStyle: ''
    }));
  };

  const handleFileUpload = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files) return;

    Array.from(files).forEach((file: File) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        // Extract pure base64
        const base64 = result.split(',')[1];
        // Default name removes extension for cleaner initial look
        const name = file.name.replace(/\.[^/.]+$/, "");
        
        const newImage: ReferenceImage = {
          id: crypto.randomUUID(),
          url: result, // Full data URI for preview
          base64: base64,
          mimeType: file.type,
          name: name,
        };
        setImages((prev) => [...prev, newImage]);
      };
      reader.readAsDataURL(file);
    });
    // Reset input
    event.target.value = '';
  }, [setImages]);

  const removeImage = (id: string) => {
    setImages((prev) => prev.filter((img) => img.id !== id));
  };

  const updateImageName = (id: string, newName: string) => {
    setImages((prev) => prev.map((img) => img.id === id ? { ...img, name: newName } : img));
  };

  return (
    <div className="w-72 bg-panel border-r border-border flex flex-col h-full overflow-hidden z-20 cinematic-shadow">
      <div className="p-4 border-b border-border bg-surface overflow-y-auto max-h-[50%] custom-scrollbar">
        <h2 className="text-xs font-bold text-accent uppercase tracking-widest font-serif mb-4">{t.productionConfig}</h2>
        
        {/* Config Controls */}
        <div className="space-y-4">
          <div>
             <label className="block text-[10px] text-gray-500 uppercase tracking-wider mb-1">{t.modelEngine}</label>
             <select
               value={config.modelTier}
               onChange={(e) => setConfig({ ...config, modelTier: e.target.value as ModelTier })}
               className="w-full bg-[#050505] border border-border rounded-none text-xs text-gray-300 p-2 focus:border-accent outline-none appearance-none font-mono"
             >
               <option value={ModelTier.BANANA}>BANANA (Flash 2.5)</option>
               <option value={ModelTier.PRO}>PRO (Gemini 3.0)</option>
             </select>
          </div>

          <div>
            <label className="block text-[10px] text-gray-500 uppercase tracking-wider mb-1">{t.productionType}</label>
            <select
              value={config.styleCategory}
              onChange={(e) => handleCategoryChange(e.target.value as StyleCategory)}
              className="w-full bg-[#050505] border border-border rounded-none text-xs text-gray-300 p-2 focus:border-accent outline-none appearance-none"
            >
              {Object.values(StyleCategory).map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div>
             <label className="block text-[10px] text-gray-500 uppercase tracking-wider mb-1">{t.visualStyle}</label>
             <select
               value={config.stylePreset}
               onChange={(e) => setConfig({ ...config, stylePreset: e.target.value })}
               className="w-full bg-[#050505] border border-border rounded-none text-xs text-gray-300 p-2 focus:border-accent outline-none appearance-none"
             >
               {STYLE_PRESETS[config.styleCategory].map((preset) => (
                 <option key={preset} value={preset}>{preset}</option>
               ))}
             </select>
          </div>

          {config.stylePreset === 'Custom' && (
             <div className="animate-fade-in">
               <label className="block text-[10px] text-accent uppercase tracking-wider mb-1">{t.customStyleLabel}</label>
               <input
                 type="text"
                 value={config.customStyle || ''}
                 onChange={(e) => setConfig({ ...config, customStyle: e.target.value })}
                 placeholder={t.customStylePlaceholder}
                 className="w-full bg-[#050505] border border-accent/50 rounded-none text-xs text-white p-2 focus:border-accent outline-none font-mono placeholder-gray-700"
               />
             </div>
          )}

          <div>
            <label className="block text-[10px] text-gray-500 uppercase tracking-wider mb-1">{t.frameRatio}</label>
            <select
              value={config.aspectRatio}
              onChange={(e) => setConfig({ ...config, aspectRatio: e.target.value as AspectRatio })}
              className="w-full bg-[#050505] border border-border rounded-none text-xs text-gray-300 p-2 focus:border-accent outline-none appearance-none"
            >
              {Object.values(AspectRatio).map((ratio) => (
                <option key={ratio} value={ratio}>{ratio}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[10px] text-gray-500 uppercase tracking-wider mb-1">{t.resolution} {config.modelTier === ModelTier.BANANA && '(Pro Only)'}</label>
            <select
              value={config.resolution}
              onChange={(e) => setConfig({ ...config, resolution: e.target.value as Resolution })}
              disabled={config.modelTier === ModelTier.BANANA}
              className="w-full bg-[#050505] border border-border rounded-none text-xs text-gray-300 p-2 focus:border-accent outline-none appearance-none disabled:opacity-30 disabled:cursor-not-allowed"
            >
               {Object.values(Resolution).map((res) => (
                <option key={res} value={res}>{res}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col overflow-hidden bg-[#0a0a0a]">
        <div className="p-4 flex items-center justify-between border-b border-border/50">
          <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest">{t.castAssets}</h2>
          <span className="text-[10px] text-accent">{images.length} {t.active}</span>
        </div>

        <div className="flex-1 overflow-y-auto px-4 pt-4 space-y-3 custom-scrollbar">
            {images.map((img) => (
                <div key={img.id} className="relative group bg-black border border-border overflow-hidden pb-1">
                    <div className="aspect-square relative mb-1">
                        <img src={img.url} alt="Reference" className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500" />
                        
                        <button 
                            onClick={() => removeImage(img.id)}
                            className="absolute top-0 right-0 bg-black/80 text-red-500 p-1.5 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                        </button>
                    </div>
                    
                    <div className="px-2 pb-1">
                        <label className="block text-[8px] text-gray-500 uppercase tracking-wider mb-0.5">{t.characterNameLabel}</label>
                        <input 
                            type="text" 
                            value={img.name}
                            onChange={(e) => updateImageName(img.id, e.target.value)}
                            className="w-full bg-transparent border-b border-gray-800 text-[10px] text-accent font-bold font-mono focus:outline-none focus:border-accent uppercase tracking-widest pb-0.5"
                            placeholder={t.namePlaceholder}
                        />
                    </div>
                    
                    <div className="absolute inset-0 border border-accent/0 group-hover:border-accent/50 transition-colors pointer-events-none"></div>
                </div>
            ))}

            <div className="relative border border-dashed border-gray-700 p-8 flex flex-col items-center justify-center text-gray-600 hover:border-accent hover:text-accent transition-colors cursor-pointer group bg-[#050505]">
                <input 
                    type="file" 
                    multiple 
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                <svg className="w-6 h-6 mb-2 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 4v16m8-8H4" /></svg>
                <span className="text-[10px] uppercase tracking-widest">{t.addReference}</span>
            </div>
        </div>
      </div>
    </div>
  );
};