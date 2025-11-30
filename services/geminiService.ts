
import { GoogleGenAI } from "@google/genai";
import { Scene, ReferenceImage, GenConfig, ModelTier, StyleCategory } from "../types";

export const validateApiKey = async (apiKey: string): Promise<boolean> => {
  if (!apiKey) return false;
  try {
    const ai = new GoogleGenAI({ apiKey: apiKey });
    // Perform a lightweight check using a flash text model
    await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: { parts: [{ text: 'ping' }] },
    });
    return true;
  } catch (error) {
    console.error("API Key validation failed:", error);
    return false;
  }
};

export const generateSceneImage = async (
  apiKey: string,
  scene: Scene,
  references: ReferenceImage[],
  config: GenConfig
): Promise<string> => {
  if (!apiKey) {
    throw new Error("API Key is required. Please enter it in the top menu.");
  }

  const ai = new GoogleGenAI({ apiKey: apiKey });

  // Use selected model tier from config
  const MODEL_NAME = config.modelTier || ModelTier.PRO;

  // Construct the prompt parts
  const parts: any[] = [];
  let referenceMapString = "";

  // Add reference images first and build the mapping string
  references.forEach((ref, index) => {
    parts.push({
      inlineData: {
        mimeType: ref.mimeType,
        data: ref.base64,
      },
    });
    // Explicitly map the index (1-based for natural language) to the user-provided name
    referenceMapString += `Reference Image #${index + 1}: Name = "${ref.name}"\n`;
  });

  // Determine specific style instructions based on category
  const stylePreset = config.stylePreset === 'Custom' 
    ? (config.customStyle || 'Unique art style') 
    : config.stylePreset;

  let styleInstructions = "";
  
  switch (config.styleCategory) {
    case StyleCategory.REALISTIC:
      styleInstructions = `
      VISUAL STYLE - REALISTIC / LIVE-ACTION:
      Specific Look: ${stylePreset}.
      Render logic: PHOTOREALISTIC, 8k resolution, highly detailed, realistic textures, realistic human proportions, natural or studio lighting.
      NO cartoon or illustration effects.
      `;
      break;

    case StyleCategory.CINEMATIC:
      styleInstructions = `
      VISUAL STYLE - CINEMATIC FILM:
      Specific Look: ${stylePreset}.
      Render logic: HIGH-BUDGET MOVIE PRODUCTION, dramatic lighting, depth of field, film grain, color grading, cinematic composition.
      Masterpiece quality, IMAX resolution feel.
      `;
      break;

    case StyleCategory.ANIMATION_3D:
      styleInstructions = `
      VISUAL STYLE - 3D ANIMATION:
      Specific Look: ${stylePreset}.
      Render logic: 3D Rendered, Volumetric lighting, CGI Characters.
      If 'Lego' is selected: Ensure characters are minifigures with C-hands, plastic texture, brick environments.
      If 'Claymation' is selected: Imperfect surfaces, fingerprints, stop-motion lighting.
      If 'Pixar' or 'Disney': High quality character design, expressive, subsurface scattering.
      `;
      break;

    case StyleCategory.ANIMATION_2D:
      styleInstructions = `
      VISUAL STYLE - 2D ANIMATION / ANIME:
      Specific Look: ${stylePreset}.
      Render logic: 2D drawn aesthetic, flat shading or cel-shading, distinct line art.
      If 'Anime': Japanese animation style, expressive eyes.
      If 'Cartoon': Western animation style.
      `;
      break;

    case StyleCategory.STYLIZED:
      styleInstructions = `
      VISUAL STYLE - ARTISTIC / STYLIZED:
      Specific Look: ${stylePreset}.
      Render logic: Imitate traditional art mediums (paint, ink, charcoal) or highly stylized digital art.
      Focus on texture, brushstrokes, and artistic interpretation over realism.
      `;
      break;

    case StyleCategory.GAME:
      styleInstructions = `
      VISUAL STYLE - GAME / UNREAL ENGINE:
      Specific Look: ${stylePreset}.
      Render logic: Real-time rendering aesthetic, high fidelity game asset quality, or specific retro game styles (pixel art, low poly) if specified in preset.
      `;
      break;

    case StyleCategory.EXPERIMENTAL:
      styleInstructions = `
      VISUAL STYLE - EXPERIMENTAL / CREATIVE:
      Specific Look: ${stylePreset}.
      Render logic: Avant-garde, surreal, unconventional visual structures, dreamlike or abstract elements allowed.
      `;
      break;
      
    default:
      styleInstructions = `Style: ${stylePreset}`;
  }


  // Construct a detailed system-like prompt
  let refContext = "";
  if (references.length > 0) {
    refContext = `
    === VISUAL CONSISTENCY ENGINE ===
    You have been provided with ${references.length} reference image(s) above. 
    
    REFERENCE MAPPING:
    ${referenceMapString}
    
    CRITICAL INSTRUCTIONS:
    1. Analyze the SCENE DESCRIPTION below. Check strictly for the presence of the exact names listed in the REFERENCE MAPPING.
    2. ONLY if a name explicitly matches (e.g., description says "John walks in" and Reference Image #1 is named "John"), you MUST use that specific reference image as the visual source for that character.
    3. IF A NAME IS NOT FOUND in the description (or if you are unsure), DO NOT use the corresponding reference image. Do not force a reference onto an unnamed character.
    4. When a reference IS used: STRICTLY COPY the visual features (hair, face, clothing) but ADAPT them to the target style defined below.
       (e.g. If style is Lego, turn the referenced human into a Lego version of themselves).
    `;
  } else {
    refContext = `
    === CREATIVE ENGINE ===
    Create a high-quality storyboard frame based on the description.
    `;
  }

  const promptText = `
    ${refContext}
    
    ${styleInstructions}
    
    SCENE DESCRIPTION:
    ${scene.description}
  `;

  parts.push({ text: promptText });

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: {
        parts: parts,
      },
      config: {
        imageConfig: {
          aspectRatio: config.aspectRatio,
          // Resolution config is technically only for Pro
          ...(MODEL_NAME === ModelTier.PRO ? { imageSize: config.resolution } : {}),
        },
      },
    });

    // Extract image from response
    if (response.candidates && response.candidates[0].content && response.candidates[0].content.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData && part.inlineData.data) {
          return `data:image/png;base64,${part.inlineData.data}`;
        }
      }
    }
    
    throw new Error("No image data found in response");

  } catch (error: any) {
    console.error("Gemini generation error:", error);
    throw error;
  }
};
