export default function StudyInput({
  value,
  onChange,
  title,
  helpText,
  placeholder,
  characterLabel,
  error,
}) {
  return (
    <div className="study-input-block">
      <div className="panel-heading">
        <div>
          <span className="panel-number">01</span>
          <h2>{title}</h2>
        </div>
        <span className="character-count">
          {characterLabel.replace("{count}", value.length)}
        </span>
      </div>
      <p className="panel-help">{helpText}</p>
      <label className="visually-hidden" htmlFor="study-content">
        {title}
      </label>
      <textarea
        id="study-content"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        maxLength={12000}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? "study-input-error" : undefined}
      />
      {error && (
        <p className="form-error study-error" id="study-input-error">
          {error}
        </p>
      )}
    </div>
  );
}
