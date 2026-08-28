const isValidQuestion = (question) => {
  if (!question || typeof question.question !== "string") return false;
  if (!Array.isArray(question.options) || question.options.length !== 4) return false;
  if (!question.options.every((option) => typeof option?.id === "string" && typeof option?.label === "string")) return false;
  return question.options.some((option) => option.id === question.correctOptionId);
};

export const parseQuizResponse = (response) => {
  const cleanResponse = response
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/, "");
  const parsed = JSON.parse(cleanResponse);

  if (!Array.isArray(parsed.questions) || parsed.questions.length < 3) {
    throw new Error("El quiz no contiene suficientes preguntas.");
  }

  const questions = parsed.questions.slice(0, 6).filter(isValidQuestion);
  if (questions.length < 3) {
    throw new Error("El formato del quiz no es válido.");
  }

  return { questions };
};

export const quizToPlainText = (quiz) =>
  quiz.questions
    .map((item, index) => {
      const options = item.options.map((option) => `${option.id}. ${option.label}`).join("\n");
      const answer = item.options.find((option) => option.id === item.correctOptionId)?.label ?? "";
      return `${index + 1}. ${item.question}\n${options}\nRespuesta: ${answer}`;
    })
    .join("\n\n");

