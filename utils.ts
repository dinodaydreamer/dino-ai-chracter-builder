
export const parseScript = (text: string): string[] => {
  if (!text) return [];
  const lines = text.split('\n');
  const scenes: string[] = [];
  let currentBuffer: string[] = [];

  // Regex to identify explicit scene delimiters
  // Matches lines starting with: CẢNH, PHÂN CẢNH, SCENE, SHOT, INT., EXT. followed by a word boundary or space/digit
  // OR numbered lists like "1.", "2."
  const headerRegex = /^(?:(?:CẢNH|PHÂN CẢNH|SCENE|SHOT|INT\.|EXT\.)\b|^\d+[\.\)])/i;
  
  // Heuristic: Check if the script actually uses these standard headers
  const hasHeaders = lines.some(l => headerRegex.test(l.trim()));

  if (!hasHeaders) {
     // Fallback: Split by double newline if no standard headers are found
     return text.split(/\n\s*\n/).map(s => s.trim()).filter(s => s.length > 0);
  }

  lines.forEach(line => {
    const cleanLine = line.trim();
    if (!cleanLine) return;

    if (headerRegex.test(cleanLine)) {
        // Found a header line
        
        // 1. If we have accumulated description for the previous scene, push it
        if (currentBuffer.length > 0) {
            scenes.push(currentBuffer.join('\n'));
            currentBuffer = [];
        }
        
        // 2. Handle the current header line
        // The user requested to "remove leading sentences" (headers) and only keep descriptions.
        // However, if the header line contains the description (e.g., "SHOT 1: A dog runs"), we should keep the "A dog runs" part.
        const colIndex = cleanLine.indexOf(':');
        if (colIndex !== -1) {
            // Extract content after the colon
            const content = cleanLine.substring(colIndex + 1).trim();
            if (content) {
                currentBuffer.push(content);
            }
        }
        // If there is no colon, we treat it as a pure structural header (e.g. "INT. ROOM - NIGHT") and skip adding it to the description buffer.
    } else {
        // This is a description line, add it to the current scene
        currentBuffer.push(cleanLine);
    }
  });

  // Push the final scene buffer
  if (currentBuffer.length > 0) {
    scenes.push(currentBuffer.join('\n'));
  }

  return scenes;
};
