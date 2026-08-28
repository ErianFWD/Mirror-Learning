const actionKeys = ["summary", "explain", "questions", "quiz"];

export default function ActionButtons({
  labels,
  ariaLabel,
  onAction,
  disabled,
  isLoading,
}) {
  return (
    <div className="study-actions" aria-label={ariaLabel}>
      {actionKeys.map((action, index) => {
        return (
          <button
            key={action}
            className={`study-action ${action === "summary" ? "is-primary" : ""}`}
            type="button"
            onClick={() => onAction(action)}
            disabled={disabled || isLoading}
          >
            <span className="action-index">0{index + 1}</span>
            <span>{labels[action]}</span>
          </button>
        );
      })}
    </div>
  );
}
