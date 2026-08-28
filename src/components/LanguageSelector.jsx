import { languages } from "../data/languages";
import { useLanguage } from "../hooks/useLanguage";

export default function LanguageSelector() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div className="language-selector">
      <label className="visually-hidden" htmlFor="language-select">
        {t.language.label}
      </label>
      <select
        id="language-select"
        value={language}
        onChange={(event) => setLanguage(event.target.value)}
        aria-label={t.language.label}
      >
        {languages.map(({ code, label }) => (
          <option key={code} value={code}>
            {label}
          </option>
        ))}
      </select>
    </div>
  );
}
