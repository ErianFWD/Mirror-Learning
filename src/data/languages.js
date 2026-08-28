export const DEFAULT_LANGUAGE = "es";

export const languages = [
  { code: "es", label: "Español", shortLabel: "ES" },
  { code: "en", label: "English", shortLabel: "EN" },
  { code: "pt", label: "Português", shortLabel: "PT" },
  { code: "fr", label: "Français", shortLabel: "FR" },
  { code: "de", label: "Deutsch", shortLabel: "DE" },
  { code: "ru", label: "Русский", shortLabel: "RU" },
];

export const isSupportedLanguage = (languageCode) =>
  languages.some(({ code }) => code === languageCode);
