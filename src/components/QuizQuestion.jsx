export default function QuizQuestion({ question, options = [], onSelect }) {
  return (
    <fieldset className="quiz-question">
      <legend>{question}</legend>
      {options.map((option) => (
        <label key={option.id}>
          <input
            type="radio"
            name="quiz-answer"
            value={option.id}
            onChange={() => onSelect?.(option.id)}
          />
          <span>{option.label}</span>
        </label>
      ))}
    </fieldset>
  );
}
