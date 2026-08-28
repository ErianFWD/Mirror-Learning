import { useState } from "react";
import ActionButtons from "../components/ActionButtons";
import ResultPanel from "../components/ResultPanel";
import StudyInput from "../components/StudyInput";
import { useLanguage } from "../hooks/useLanguage";
import { isValidStudyContent } from "../utils/validators";

export default function Study() {
  const { t } = useLanguage();
  const [content, setContent] = useState("");
  const [level, setLevel] = useState("intermediate");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleContentChange = (nextContent) => {
    setContent(nextContent);
    if (error && isValidStudyContent(nextContent)) setError("");
  };

  const handleAction = (action) => {
    if (!isValidStudyContent(content)) {
      setError(t.study.validation);
      return;
    }

    setError("");
    setResult({
      actionLabel: t.study.actions[action],
      title: t.study.previewTitle,
      text: t.study.previewText,
      level,
    });
  };

  return (
    <div className="page study-page">
      <header className="page-intro page-container compact-intro">
        <span className="eyebrow">{t.study.eyebrow}</span>
        <h1>{t.study.title}</h1>
        <p>{t.study.intro}</p>
      </header>

      <div className="study-workspace page-container">
        <section className="study-panel material-panel">
          <StudyInput
            value={content}
            onChange={handleContentChange}
            title={t.study.materialTitle}
            helpText={t.study.materialHelp}
            placeholder={t.study.placeholder}
            characterLabel={t.study.characterCount}
            error={error}
          />

          <div className="study-options">
            <label htmlFor="explanation-level">{t.study.level}</label>
            <select
              id="explanation-level"
              value={level}
              onChange={(event) => setLevel(event.target.value)}
            >
              {Object.entries(t.study.levels).map(([value, label]) => (
                <option value={value} key={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <ActionButtons
            labels={t.study.actions}
            ariaLabel={t.study.actionsLabel}
            onAction={handleAction}
            disabled={!content.trim()}
          />
        </section>

        <div className="mirror-divider" aria-hidden="true">
          <span />
          <strong>{t.study.mirrorLabel}</strong>
          <span />
        </div>

        <ResultPanel
          title={t.study.resultTitle}
          emptyTitle={t.study.emptyTitle}
          emptyText={t.study.emptyText}
          result={result}
          copyLabel={t.study.copy}
          copiedLabel={t.study.copied}
          clearLabel={t.study.clear}
          onClear={() => setResult(null)}
        />
      </div>
    </div>
  );
}
