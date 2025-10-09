const SMARTTHINGS_API_KEY_STORAGE_KEY = 'SMARTTHINGS_API_KEY';
const GEMINI_API_KEY_STORAGE_KEY = 'GEMINI_API_KEY';

// --- SmartThings API Key ---
export const getSmartThingsApiKey = (): string | null => {
  return localStorage.getItem(SMARTTHINGS_API_KEY_STORAGE_KEY);
};

export const setSmartThingsApiKey = (key: string): void => {
  localStorage.setItem(SMARTTHINGS_API_KEY_STORAGE_KEY, key);
};

export const clearSmartThingsApiKey = (): void => {
  localStorage.removeItem(SMARTTHINGS_API_KEY_STORAGE_KEY);
};


// --- Gemini API Key ---
export const getGeminiApiKey = (): string | null => {
  return localStorage.getItem(GEMINI_API_KEY_STORAGE_KEY);
};

export const setGeminiApiKey = (key: string): void => {
  localStorage.setItem(GEMINI_API_KEY_STORAGE_KEY, key);
};

export const clearGeminiApiKey = (): void => {
  localStorage.removeItem(GEMINI_API_KEY_STORAGE_KEY);
};


// --- Combined Actions ---
export const isApiKeyConfigured = (): boolean => {
    const stKey = getSmartThingsApiKey();
    const geminiKey = getGeminiApiKey();
    return !!stKey && !!geminiKey && !geminiKey.includes('REPLACE_WITH');
};

export const clearAllApiKeys = (): void => {
  clearSmartThingsApiKey();
  clearGeminiApiKey();
};
