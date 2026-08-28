import { useState } from "react";
import LoadingState from "./LoadingState";
import QuizSession from "./QuizSession";

export default function ResultPanel({
  title,
  emptyTitle,
  emptyText,
  result,
  clearLabel,
  copyLabel,
  copiedLabel,
  isLoading,
  loadingLabel,
  error,
  errorTitle,
  quizLabels,
  onClear,
}) {
  const [copied, setCopied] = useState(false);

  const copyResult = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(`${result.title}\n\n${result.text}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="result-panel" aria-live="polite">
      <div className="panel-heading">
        <div>
          <span className="panel-number">02</span>
          <h2>{title}</h2>
        </div>
      </div>

      {isLoading ? (
        <LoadingState label={loadingLabel} />
      ) : error ? (
        <div className="ai-error-state" role="alert">
          <span className="empty-rule" aria-hidden="true" />
          <h3>{errorTitle}</h3>
          <p>{error}</p>
        </div>
      ) : result ? (
        <div className="result-content">
          <span className="result-action-label">{result.actionLabel}</span>
          <h3>{result.title}</h3>
          {result.quiz ? (
            <QuizSession quiz={result.quiz} labels={quizLabels} />
          ) : (
            <p className="generated-text">{result.text}</p>
          )}
          <div className="result-actions">
            <button className="button button-secondary" type="button" onClick={copyResult}>
              {copied ? copiedLabel : copyLabel}
            </button>
            <button className="button button-quiet" type="button" onClick={onClear}>
              {clearLabel}
            </button>
          </div>
        </div>
      ) : (
        <div className="empty-state result-empty">
          <span className="reflection-mark" aria-hidden="true">M</span>
          <h3>{emptyTitle}</h3>
          <p>{emptyText}</p>
        </div>
      )}
    </section>
  );
}
