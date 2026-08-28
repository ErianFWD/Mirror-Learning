const STORAGE_KEYS = Object.freeze({
  language: "mirror-learning-language",
  history: "mirror-learning-history",
  session: "mirror-learning-session",
});

const readJSON = (storageArea, key, fallback) => {
  try {
    const value = storageArea.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

const writeJSON = (storageArea, key, value) => {
  try {
    storageArea.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
};

export const appStorage = {
  getLanguage: () => readJSON(localStorage, STORAGE_KEYS.language, null),
  setLanguage: (language) =>
    writeJSON(localStorage, STORAGE_KEYS.language, language),
  getHistory: () => readJSON(localStorage, STORAGE_KEYS.history, []),
  setHistory: (history) =>
    writeJSON(localStorage, STORAGE_KEYS.history, history),
  clearHistory: () => localStorage.removeItem(STORAGE_KEYS.history),
};

export const sessionStorageService = {
  getSession: () => readJSON(sessionStorage, STORAGE_KEYS.session, null),
  setSession: (session) =>
    writeJSON(sessionStorage, STORAGE_KEYS.session, session),
  clearSession: () => sessionStorage.removeItem(STORAGE_KEYS.session),
};
