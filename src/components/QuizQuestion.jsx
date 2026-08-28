export default function QuizQuestion({
  question,
  options = [],
  index,
  selected,
  correctOptionId,
  explanation,
  submitted,
  onSelect,
  labels,
}) {
  return (
    <fieldset className="quiz-question">
      <legend>{question}</legend>
      {options.map((option) => {
        const isCorrect = submitted && option.id === correctOptionId;
        const isIncorrect = submitted && selected === option.id && !isCorrect;
        return (
        <label className={`${isCorrect ? "is-correct" : ""} ${isIncorrect ? "is-incorrect" : ""}`} key={option.id}>
          <input
            type="radio"
            name={`quiz-answer-${index}`}
            value={option.id}
            checked={selected === option.id}
            disabled={submitted}
            onChange={() => onSelect?.(option.id)}
          />
          <span>{option.label}</span>
        </label>
      )})}
      {submitted && (
        <p className="quiz-feedback">
          <strong>{selected === correctOptionId ? labels.correct : labels.incorrect}</strong>
          {explanation ? ` ${explanation}` : ""}
        </p>
      )}
    </fieldset>
  );
}
