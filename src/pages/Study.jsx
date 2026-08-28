import { useState } from "react";
import ActionButtons from "../components/ActionButtons";
import ResultPanel from "../components/ResultPanel";
import SourceSearch from "../components/SourceSearch";
import StudyInput from "../components/StudyInput";
import { useAI } from "../hooks/useAI";
import { useLanguage } from "../hooks/useLanguage";
import { isValidStudyContent } from "../utils/validators";
import { quizToPlainText } from "../utils/quiz";

const MAX_STUDY_LENGTH = 12000;

export default function Study() {
  const { language, t } = useLanguage();
  const { error: aiError, isLoading, run, reset } = useAI();
  const [content, setContent] = useState("");
  const [level, setLevel] = useState("intermediate");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleContentChange = (nextContent) => {
    setContent(nextContent);
    if (error && isValidStudyContent(nextContent)) setError("");
  };

  const handleAction = async (action) => {
    if (!isValidStudyContent(content)) {
      setError(t.study.validation);
      return;
    }

    setError("");
    setResult(null);
    const response = await run({ action, content, language, level });

    if (response) {
      setResult({
        actionLabel: t.study.actions[action],
        title: t.study.generatedTitle,
        text: action === "quiz" ? quizToPlainText(response) : response,
        quiz: action === "quiz" ? response : null,
        level,
      });
    }
  };

  const handleUseSource = ({ result: source, text, sourceName }) => {
    if (content.trim().length >= MAX_STUDY_LENGTH - 100) {
      return { blocked: true };
    }

    const attribution = t.sourceSearch.sourceLine
      .replace("{source}", sourceName)
      .replace("{title}", source.title)
      .replace("{url}", source.externalUrl);
    const nextMaterial = [content.trim(), attribution, text.trim()].filter(Boolean).join("\n\n");
    setContent(nextMaterial.slice(0, MAX_STUDY_LENGTH));
    setError("");
    setResult(null);
    reset();
    return { truncated: nextMaterial.length > MAX_STUDY_LENGTH };
  };

  const errorMessage = aiError
    ? t.ai.errors[aiError.code] ?? t.ai.errors.generic
    : "";

  const clearResult = () => {
    setResult(null);
    reset();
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
          <SourceSearch
            language={language}
            labels={t.sourceSearch}
            onUseSource={handleUseSource}
          />

          <div className="material-separator" aria-hidden="true">
            <span />
            <strong>{t.sourceSearch.orWrite}</strong>
            <span />
          </div>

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
            isLoading={isLoading}
          />
          <p className="ai-provider-note">{t.ai.providerNotice}</p>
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
          isLoading={isLoading}
          loadingLabel={t.ai.loading}
          error={errorMessage}
          errorTitle={t.ai.errorTitle}
          quizLabels={t.quiz}
          copyLabel={t.study.copy}
          copiedLabel={t.study.copied}
          clearLabel={t.study.clear}
          onClear={clearResult}
        />
      </div>
    </div>
  );
}
