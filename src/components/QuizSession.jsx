import { useMemo, useState } from "react";
import Quiz from "./Quiz";
import QuizQuestion from "./QuizQuestion";

export default function QuizSession({ quiz, labels }) {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const score = useMemo(
    () => quiz.questions.reduce(
      (total, question, index) => total + (answers[index] === question.correctOptionId ? 1 : 0),
      0,
    ),
    [answers, quiz.questions],
  );

  const resetQuiz = () => {
    setAnswers({});
    setSubmitted(false);
  };

  return (
    <Quiz>
      {quiz.questions.map((question, index) => (
        <QuizQuestion
          key={`${index}-${question.question}`}
          index={index}
          question={question.question}
          options={question.options}
          selected={answers[index]}
          correctOptionId={question.correctOptionId}
          explanation={question.explanation}
          submitted={submitted}
          onSelect={(optionId) => {
            if (!submitted) setAnswers((current) => ({ ...current, [index]: optionId }));
          }}
          labels={labels}
        />
      ))}

      {submitted ? (
        <div className="quiz-score" role="status">
          <strong>{labels.score.replace("{score}", score).replace("{total}", quiz.questions.length)}</strong>
          <button className="button button-secondary" type="button" onClick={resetQuiz}>{labels.retry}</button>
        </div>
      ) : (
        <button
          className="button button-primary quiz-submit"
          type="button"
          onClick={() => setSubmitted(true)}
          disabled={Object.keys(answers).length !== quiz.questions.length}
        >
          {labels.submit}
        </button>
      )}
    </Quiz>
  );
}

